import { 
  collection, 
  getDocs, 
  doc, 
  getDoc, 
  addDoc, 
  query, 
  where, 
  limit, 
  serverTimestamp, 
  onSnapshot 
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "./firebase";

// In-memory filter & sort pipeline
export function filterAndSortProperties(rawList, filters = {}) {
  const { search, location, category, budgetMin, budgetMax, status, sortBy = "latest", pageSize = 12 } = filters;
  let results = Array.isArray(rawList) ? [...rawList] : [];

  // Active / Published only
  results = results.filter(p => p.active !== false && p.isActive !== false);

  // Free-text Search (Project Name / Builder / Location / Type / Description)
  if (search && search.trim()) {
    const q = search.trim().toLowerCase();
    results = results.filter(p => {
      const title = (p.title || "").toLowerCase();
      const loc = (p.location || "").toLowerCase();
      const builder = (p.builder || "").toLowerCase();
      const desc = (p.description || p.overview || "").toLowerCase();
      const type = (p.propertyType || p.type || "").toLowerCase();
      return title.includes(q) || loc.includes(q) || builder.includes(q) || desc.includes(q) || type.includes(q);
    });
  }

  if (category && category !== "All Types") {
    const catLower = category.toLowerCase();
    results = results.filter(p => {
      const type = (p.propertyType || p.type || "").toLowerCase();
      if (catLower.includes("villa")) return type.includes("villa");
      if (catLower.includes("plot")) return type.includes("plot") || type.includes("land");
      if (catLower.includes("commercial")) return type.includes("commercial") || type.includes("office") || type.includes("showroom");
      if (catLower.includes("apartment")) return type.includes("apartment");
      return type.includes(catLower);
    });
  }

  if (location && location !== "All Locations") {
    results = results.filter(p => {
      if (!p.location) return false;
      const pLoc = p.location.toLowerCase();
      const targetLoc = location.toLowerCase();
      return pLoc === targetLoc || pLoc.includes(targetLoc) || targetLoc.includes(pLoc);
    });
  }

  if (status && status !== "All Statuses") {
    results = results.filter(p => {
      const s = (p.status || p.possessionStatus || "").toLowerCase();
      return s.includes(status.toLowerCase());
    });
  }

  // Budget
  if (budgetMin !== undefined || budgetMax !== undefined) {
    const min = budgetMin || 0;
    const max = budgetMax || Infinity;
    results = results.filter(p => {
      const price = Number(p.price) || 0;
      return price >= min && price <= max;
    });
  }

  // Sort
  if (sortBy === "price_asc") {
    results.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price_desc") {
    results.sort((a, b) => b.price - a.price);
  } else {
    results.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  }

  return pageSize ? results.slice(0, pageSize) : results;
}

// -------------------------------------------------------------
// REALTIME FIRESTORE CLOUD PROPERTIES SUBSCRIPTION
// -------------------------------------------------------------
export function subscribeProperties(onUpdate, filters = {}) {
  if (isFirebaseConfigured && db) {
    try {
      return onSnapshot(
        query(collection(db, "properties"), where("active", "==", true)),
        (snapshot) => {
          if (!snapshot.empty) {
            const rawDocs = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
            const processed = filterAndSortProperties(rawDocs, filters);
            onUpdate(processed);
          } else {
            // Cloud Firestore is empty -> exactly 0 properties
            onUpdate([]);
          }
        },
        (err) => {
          console.warn("Firestore realtime properties subscription notice:", err.message);
          onUpdate([]);
        }
      );
    } catch (err) {
      console.warn("Could not attach Firestore properties listener:", err);
    }
  }

  onUpdate([]);
  return () => {};
}

// -------------------------------------------------------------
// ONE-SHOT FIRESTORE CLOUD FETCH
// -------------------------------------------------------------
export async function fetchProperties(filters = {}) {
  if (isFirebaseConfigured && db) {
    try {
      const snap = await getDocs(query(collection(db, "properties"), where("active", "==", true)));
      if (!snap.empty) {
        const rawDocs = snap.docs.map(doc => ({ ...doc.data(), id: doc.id }));
        return filterAndSortProperties(rawDocs, filters);
      }
      return [];
    } catch (err) {
      console.warn("Firestore fetch error:", err.message);
    }
  }
  return [];
}

// -------------------------------------------------------------
// SINGLE PROPERTY LOOKUP (REALTIME & ONE-SHOT)
// -------------------------------------------------------------
export function subscribePropertyBySlug(slug, onUpdate, onError) {
  if (isFirebaseConfigured && db) {
    try {
      return onSnapshot(query(collection(db, "properties"), where("slug", "==", slug), where("active", "==", true), limit(1)), (snap) => {
        if (!snap.empty) {
          const list = snap.docs.map(d => ({ ...d.data(), id: d.id }));
          const match = list.find(p => p.slug === slug || p.id === slug);
          if (match) {
            onUpdate(match);
            return;
          }
        }
        onUpdate(null);
      }, (error) => {
        console.warn('Could not load property:', error);
        onError?.(error);
      });
    } catch (err) {
      console.warn("Could not attach slug listener:", err);
    }
  }

  onUpdate(null);
  return () => {};
}

export async function fetchPropertyBySlug(slug) {
  if (isFirebaseConfigured && db) {
    try {
      const q = query(collection(db, "properties"), where("slug", "==", slug), where("active", "==", true), limit(1));
      const snap = await getDocs(q);
      if (!snap.empty) {
        return { ...snap.docs[0].data(), id: snap.docs[0].id };
      }
      const directDoc = await getDoc(doc(db, "properties", slug));
      if (directDoc.exists()) {
        return { ...directDoc.data(), id: directDoc.id };
      }
    } catch (e) {
      console.warn("Firestore slug fetch error:", e);
    }
  }
  return null;
}

// -------------------------------------------------------------
// DYNAMIC MICRO-MARKETS / LOCATIONS EXTRACTION
// -------------------------------------------------------------
export function extractDynamicLocationStats(properties = []) {
  const activeProps = (properties || []).filter(p => p.active !== false && p.isActive !== false);
  const counts = {};

  activeProps.forEach(p => {
    const loc = p.location?.trim();
    if (loc) {
      counts[loc] = (counts[loc] || 0) + 1;
    }
  });

  const sortedLocations = Object.keys(counts).sort((a, b) => a.localeCompare(b));
  
  // Top 5 locations sorted by listing count for Footers and highlights
  const topLocations = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([loc]) => loc);

  return {
    locations: ["All Locations", ...sortedLocations],
    counts,
    topLocations,
    totalProperties: activeProps.length
  };
}

export function subscribePropertyLocations(onUpdate) {
  if (isFirebaseConfigured && db) {
    try {
      return onSnapshot(
        query(collection(db, "properties"), where("active", "==", true)),
        (snapshot) => {
          if (!snapshot.empty) {
            const rawDocs = snapshot.docs.map(d => ({ ...d.data(), id: d.id }));
            const stats = extractDynamicLocationStats(rawDocs);
            onUpdate(stats);
          } else {
            onUpdate({ locations: ["All Locations"], counts: {}, topLocations: [], totalProperties: 0 });
          }
        },
        (err) => {
          console.warn("Firestore dynamic locations listener error:", err.message);
          onUpdate({ locations: ["All Locations"], counts: {}, topLocations: [], totalProperties: 0 });
        }
      );
    } catch (err) {
      console.warn("Could not attach locations listener:", err);
    }
  }

  onUpdate({ locations: ["All Locations"], counts: {}, topLocations: [], totalProperties: 0 });
  return () => {};
}

// -------------------------------------------------------------
// LEADS SUBMISSION (DIRECT TO FIRESTORE CLOUD)
// -------------------------------------------------------------
export async function submitLeadInquiry(leadData) {
  // 1. Bot Honeypot Check
  if (leadData.website_trap_field || leadData.website_hp) {
    console.warn("Honeypot triggered. Bot submission discarded.");
    return { success: true, bot: true };
  }

  // 2. Strict Input Validation
  const normalizedPhone = (leadData.phone || '').replace(/[\s()-]/g, '');
  if (!leadData.name?.trim() || leadData.name.trim().length > 120 || !/^\+?[0-9]{10,15}$/.test(normalizedPhone)) {
    throw new Error("Please provide a valid full name and 10-digit mobile number.");
  }
  if (leadData.consent !== true) {
    throw new Error("Please consent to being contacted before submitting your inquiry.");
  }
  if (!isFirebaseConfigured || !db) {
    throw new Error("Inquiry service is unavailable. Please call or message us instead.");
  }

  const newLead = {
    name: leadData.name.trim(),
    phone: normalizedPhone,
    email: (leadData.email || "").trim(),
    propertyId: leadData.propertyId || "general-inquiry",
    propertyTitle: leadData.propertyTitle || "Chennai Real Estate Consultation",
    preferredLocation: leadData.preferredLocation || "",
    preferredDate: leadData.preferredDate || "",
    leadType: leadData.leadType || "Website Inquiry",
    message: (leadData.message || "").trim(),
    source: leadData.source || "Website",
    serviceRequired: leadData.serviceRequired || "",
    targetTimeline: leadData.targetTimeline || "",
    consent: true,
    status: "New",
    submittedAt: new Date().toISOString()
  };

  // 3. Write directly to Firestore Cloud
  const docRef = await addDoc(collection(db, "leads"), {
    ...newLead,
    timestamp: serverTimestamp(),
    consentAt: serverTimestamp()
  });
  newLead.id = docRef.id;

  return { success: true, lead: newLead };
}

// -------------------------------------------------------------
// TESTIMONIALS & CLIENT FEEDBACKS (FIRESTORE CLOUD)
// -------------------------------------------------------------
export function subscribeTestimonials(onUpdate, onError) {
  if (isFirebaseConfigured && db) {
    try {
      return onSnapshot(
        query(collection(db, "testimonials"), where("active", "==", true)),
        (snapshot) => {
          if (!snapshot.empty) {
            const allItems = snapshot.docs.map(d => ({ ...d.data(), id: d.id }));
            const activeOnly = allItems.filter(t => t.active !== false);
            activeOnly.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
            onUpdate(activeOnly);
          } else {
            onUpdate([]);
          }
        },
        (err) => {
          console.warn("Firestore website testimonials subscriber warning:", err.message);
          if (onError) onError(err);
          onUpdate([]);
        }
      );
    } catch (err) {
      console.warn("Could not attach Firestore website testimonials subscriber:", err);
    }
  }

  onUpdate([]);
  return () => {};
}

export async function fetchTestimonials() {
  if (isFirebaseConfigured && db) {
    try {
      const snap = await getDocs(query(collection(db, "testimonials"), where("active", "==", true)));
      if (!snap.empty) {
        const allItems = snap.docs.map(d => ({ ...d.data(), id: d.id }));
        const activeOnly = allItems.filter(t => t.active !== false);
        activeOnly.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
        return activeOnly;
      }
    } catch (err) {
      console.warn("Firestore fetch testimonials warning:", err.message);
    }
  }
  return [];
}
