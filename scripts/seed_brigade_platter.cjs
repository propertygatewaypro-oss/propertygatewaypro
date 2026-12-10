/**
 * Seed the 4 Brigade Chennai projects from brigade-projects-chennai.com into Cloud Firestore,
 * uploading each project's official image(s) to Cloudinary.
 *
 * Usage:
 *   node scripts/seed_brigade_platter.cjs <adminEmail> <adminPassword>
 */

const { initializeApp } = require('../admin/node_modules/firebase/app');
const { getFirestore, doc, setDoc } = require('../admin/node_modules/firebase/firestore');
const { getAuth, signInWithEmailAndPassword } = require('../admin/node_modules/firebase/auth');

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY || 'AIzaSyDNd9GAxPVXQ8-X72-NOIzsM-1lplkhV0M',
  authDomain: 'propertygatewaypro-8bc3f.firebaseapp.com',
  projectId: 'propertygatewaypro-8bc3f',
  storageBucket: 'propertygatewaypro-8bc3f.firebasestorage.app',
  messagingSenderId: '876064038126',
  appId: '1:876064038126:web:d46ba7b55ba98c61e867ff',
};

const BUILDER_LOGO_URL = 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796890841/kuw7egccsnyc5q6w9qrj.png';
const BRIGADE_BUILDER_DESC =
  'Brigade is a leading property developer in South India. Our Projects extend across several major cities in South India including Apartments and Villas in Bangalore, Chennai, Chikmagalur, Hyderabad, Kochi, Mangalore and Mysore. Explore Apartments in Bangalore, Apartments in Chennai and Hyderabad.\n\nBrigade Group is headquartered in Bangalore, with branch offices in several cities in South India and a representative office in Dubai. Brigade Group has also established a strong stamp into the commercial space by building some of the biggest malls in Bangalore City. Brigade Group has a uniquely diverse multi-domain portfolio that covers property development, property management services, hospitality and education.';

async function uploadToCloudinary(sourceUrl) {
  if (!sourceUrl) return null;
  if (sourceUrl.includes('res.cloudinary.com')) return sourceUrl;
  try {
    const imgRes = await fetch(sourceUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
      signal: AbortSignal.timeout(20000),
    });
    if (!imgRes.ok) {
      console.warn(`  [warn] Fetch failed (${imgRes.status}) for ${sourceUrl}`);
      return sourceUrl;
    }
    const buf = await imgRes.arrayBuffer();
    const fd = new FormData();
    fd.append('file', new Blob([buf], { type: imgRes.headers.get('content-type') || 'image/jpeg' }), 'brigade-img');
    fd.append('upload_preset', 'property_gateway');
    const upRes = await fetch('https://api.cloudinary.com/v1_1/py5x0ppi/image/upload', {
      method: 'POST',
      body: fd,
      signal: AbortSignal.timeout(30000),
    });
    if (!upRes.ok) {
      console.warn(`  [warn] Cloudinary upload failed (${upRes.status}) for ${sourceUrl}`);
      return sourceUrl;
    }
    const data = await upRes.json();
    let url = data.secure_url;
    if (url && url.includes('/image/upload/')) {
      url = url.replace('/image/upload/', '/image/upload/f_auto,q_auto/');
    }
    return url;
  } catch (err) {
    console.warn(`  [warn] Upload error for ${sourceUrl}: ${err.message}`);
    return sourceUrl;
  }
}

const BRIGADE_PROJECTS = [
  {
    id: 'brigade-vanagaram-chennai',
    title: 'Brigade Vanagaram',
    slug: 'brigade-vanagaram-chennai',
    tagline: '2 & 3 BHK Apartments across 10 Acres in Vanagaram, Chennai',
    overviewTitle: 'Brigade Vanagaram, Chennai | 2 & 3 BHK Apartments',
    builder: 'Brigade',
    builderLogo: BUILDER_LOGO_URL,
    builderDescription: BRIGADE_BUILDER_DESC,
    location: 'Vanagaram, Chennai',
    city: 'Chennai',
    projectCategory: 'Residential',
    type: 'Apartments',
    propertyType: 'Apartments',
    projectSize: '10 Acres',
    price: 13300000,
    priceDisplay: '1.33 Cr* Onwards',
    bhk: '2 & 3 BHK',
    unitSizeDisplay: '10 Acres Land Parcel',
    builtUpArea: 1250,
    status: 'New Launches',
    possessionStatus: 'New Launches',
    facing: 'East',
    floor: '2B + Stilt + 18 Floors',
    totalFloors: '2B + Stilt + 18 Floors',
    reraId: 'Pre-Launch',
    featured: true,
    active: true,
    overview:
      'Brigade Vanagaram is a landmark 10-acre residential development by Brigade Group in Vanagaram, Chennai, offering thoughtfully designed 2 & 3 BHK apartments with 80% open area, 50+ world-class amenities, and podium-level lifestyle spaces across 2B + Stilt + 18 Floors high-rise towers. Early buyers can save up to ₹12 Lakhs* during pre-launch.',
    amenities: ['Garden', 'Reserve Parking', 'Swimming Pool', 'Power Backup', 'Lift', 'Club', 'Security', 'Gym', 'Parks', '24X7 Water', 'Kids Area', 'Jogging Track'],
    features: [
      'Save Up To ₹12 Lakhs* on pre-launch bookings',
      '80% Open Area with lush landscaped greens',
      '50+ World-Class Amenities including podium-level amenities',
      'Land Parcel: 10 Acres in Vanagaram, Chennai',
      'Structure: 2B + Stilt + 18 Floors',
      'Luxury And Comfort with thoughtfully planned 2 & 3 BHK layouts',
    ],
    proximity: [
      { landmark: 'Poonamallee High Road', distance: '5 mins' },
      { landmark: 'Apollo Hospital, Vanagaram', distance: '5 mins' },
      { landmark: 'Porur & DLF IT Park', distance: '15 mins' },
    ],
    faqs: [],
    sourceImages: [
      'https://brigade-projects-chennai.com/images/project/project-5.jpg',
      'https://brigade-projects-chennai.com/images/banners/banner-1.jpg',
    ],
  },
  {
    id: 'brigade-altius-sholinganallur-chennai',
    title: 'Brigade Altius',
    slug: 'brigade-altius-sholinganallur-chennai',
    tagline: '3 & 4 BHK Luxury High-Rise Apartments in Sholinganallur, Chennai',
    overviewTitle: 'Brigade Altius, Sholinganallur Chennai | 3 & 4 BHK Apartments',
    builder: 'Brigade',
    builderLogo: BUILDER_LOGO_URL,
    builderDescription: BRIGADE_BUILDER_DESC,
    location: 'Sholinganallur, Chennai',
    city: 'Chennai',
    projectCategory: 'Residential',
    type: 'Apartments',
    propertyType: 'Apartments',
    projectSize: '6.5 Acres',
    price: 23900000,
    priceDisplay: '2.39 Cr* Onwards',
    bhk: '3 & 4 BHK',
    unitSizeDisplay: '1,726 – 5,045 Sq.ft',
    builtUpArea: 1726,
    status: 'Under Construction',
    possessionStatus: 'Under Construction',
    facing: 'East',
    floor: '40+ Floors (2B + S + 3 Level Multilevel Parking)',
    totalFloors: '40+ Floors',
    towers: '3 Towers',
    reraId: 'TN/29/Building/0020/2025',
    featured: true,
    active: true,
    overview:
      'Brigade Altius in Sholinganallur, Chennai presents iconic 40+ floor luxury 3 & 4 BHK residences across 3 towers, featuring a 50,000 Sq.Ft. Clubhouse, 2B + S + 3 level Multilevel Parking, 80% open area, and a flexible 50:50 payment plan right on the OMR IT corridor.',
    amenities: ['Garden', 'Reserve Parking', 'Swimming Pool', 'Power Backup', 'Lift', 'Club', 'Security', 'Gym', 'Parks', '24X7 Water', 'Kids Area', 'Indoor Games'],
    features: [
      'Payment Plan: 50:50 flexible milestone plan',
      'Floors: 40+ Floors across 3 iconic Towers',
      '2B + S + 3 level Multilevel Parking',
      '50,000 Sq.Ft. signature Clubhouse',
      'RERA Registered: TN/29/Building/0020/2025',
    ],
    proximity: [
      { landmark: 'ELCOT SEZ & OMR IT Corridor', distance: '5 mins' },
      { landmark: 'Sholinganallur Junction', distance: '5 mins' },
      { landmark: 'ECR Coastal Stretch', distance: '10 mins' },
    ],
    faqs: [],
    sourceImages: [
      'https://brigade-projects-chennai.com/images/project/project-2.jpg',
      'https://brigade-projects-chennai.com/images/banners/banner-2.jpg',
    ],
  },
  {
    id: 'brigade-stellaris-velachery-chennai',
    title: 'Brigade Stellaris',
    slug: 'brigade-stellaris-velachery-chennai',
    tagline: '3, 4 & 5 BHK Luxury Duplex Residences in Velachery, Chennai',
    overviewTitle: 'Brigade Stellaris, Velachery Chennai | 3, 4 & 5 BHK Luxury Duplex Residences',
    builder: 'Brigade',
    builderLogo: BUILDER_LOGO_URL,
    builderDescription: BRIGADE_BUILDER_DESC,
    location: 'Velachery, Chennai',
    city: 'Chennai',
    projectCategory: 'Residential',
    type: 'Apartments',
    propertyType: 'Apartments',
    price: 46000000,
    priceDisplay: '4.6 Cr* Onwards',
    bhk: '3, 4 & 5 BHK Duplex',
    unitSizeDisplay: 'Luxury Duplex Residences',
    builtUpArea: 2800,
    status: 'New Launches',
    possessionStatus: 'New Launches',
    possessionDate: 'December 2030',
    facing: 'East',
    floor: '2B + Stilt + 13 Floors',
    totalFloors: '2B + Stilt + 13 Floors',
    reraId: 'TNRERA/29/BLG/0052/2026',
    featured: true,
    active: true,
    overview:
      'Brigade Stellaris in Velachery, Chennai offers bespoke 3, 4 & 5 BHK Luxury Duplex Residences in a 2B + Stilt + 13 Floors high-rise development with a 25% Every Year payment plan, luxury lifestyle amenities, and possession scheduled for December 2030.',
    amenities: ['Garden', 'Reserve Parking', 'Swimming Pool', 'Power Backup', 'Lift', 'Club', 'Security', 'Gym', 'Parks', '24X7 Water', 'Kids Area', 'Indoor Games'],
    features: [
      '3, 4 & 5 BHK Luxury Duplex Residences in Velachery, Chennai',
      'Payment Plan: 25% Every Year',
      'Structure: 2B + Stilt + 13 Floors',
      'Possession: December 2030',
      'RERA Registered: TNRERA/29/BLG/0052/2026',
    ],
    proximity: [
      { landmark: 'Phoenix MarketCity, Velachery', distance: '5 mins' },
      { landmark: 'Velachery MRTS & Guindy', distance: '10 mins' },
      { landmark: 'OMR Tidel Park', distance: '15 mins' },
    ],
    faqs: [],
    sourceImages: [
      'https://brigade-projects-chennai.com/images/project/project-3.jpg',
      'https://brigade-projects-chennai.com/images/banners/banner-3.jpg',
    ],
  },
  {
    id: 'brigade-icon-mount-road-chennai',
    title: 'Brigade Icon',
    slug: 'brigade-icon-mount-road-chennai',
    tagline: '3, 4 & 5 BHK Ultra-Luxury Apartments on Mount Road, Chennai',
    overviewTitle: 'Brigade Icon, Mount Road Chennai | 3, 4 & 5 BHK Apartments',
    builder: 'Brigade',
    builderLogo: BUILDER_LOGO_URL,
    builderDescription: BRIGADE_BUILDER_DESC,
    location: 'Mount Road, Chennai',
    city: 'Chennai',
    projectCategory: 'Residential',
    type: 'Apartments',
    propertyType: 'Apartments',
    projectSize: '5 Acres',
    price: 85000000,
    priceDisplay: '8.5 Cr* Onwards',
    bhk: '3, 4 & 5 BHK',
    unitSizeDisplay: '5 Acres Prime Development',
    builtUpArea: 3500,
    status: 'Under Construction',
    possessionStatus: 'Under Construction',
    possessionDate: '30 Jun 2030',
    facing: 'East',
    floor: 'High-Rise Luxury Towers',
    totalFloors: 'High-Rise Luxury Towers',
    reraId: 'TN/29/Building/0392/2024',
    featured: true,
    active: true,
    overview:
      'Brigade Icon on Mount Road (Anna Salai), Chennai is a 5-acre ultra-luxury mixed-use landmark offering exclusive 3, 4 & 5 BHK residences in the heart of Central Chennai with world-class amenities and possession scheduled for 30 Jun 2030.',
    amenities: ['Garden', 'Reserve Parking', 'Swimming Pool', 'Power Backup', 'Lift', 'Club', 'Security', 'Gym', 'Parks', '24X7 Water', 'Kids Area', 'Indoor Games'],
    features: [
      '5 Acres of Prime Development on Mount Road, Chennai',
      '3, 4 & 5 BHK Ultra-Luxury Apartments',
      'World-Class Amenities & bespoke concierge lifestyle',
      'Possession: 30 Jun 2030',
      'RERA Registered: TN/29/Building/0392/2024',
    ],
    proximity: [
      { landmark: 'Anna Salai Metro Station', distance: '5 mins' },
      { landmark: 'Express Avenue Mall', distance: '5 mins' },
      { landmark: 'Marina Beach & Central Chennai Hubs', distance: '10 mins' },
    ],
    faqs: [],
    sourceImages: [
      'https://brigade-projects-chennai.com/images/project/project-4.jpg',
      'https://brigade-projects-chennai.com/images/banners/banner-1.jpg',
    ],
  },
];

async function main() {
  const email = process.argv[2] || process.env.ADMIN_EMAIL;
  const password = process.argv[3] || process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.error('Usage: node scripts/seed_brigade_platter.cjs <adminEmail> <adminPassword>');
    process.exit(1);
  }

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);

  await signInWithEmailAndPassword(auth, email, password);
  const now = new Date().toISOString();

  for (const prop of BRIGADE_PROJECTS) {
    console.log(`Uploading images for ${prop.title}...`);
    const uploaded = [];
    for (const src of prop.sourceImages) {
      const cdn = await uploadToCloudinary(src);
      if (cdn) uploaded.push(cdn);
    }

    const { sourceImages, ...rest } = prop;
    const payload = {
      ...rest,
      isFeatured: prop.featured,
      isActive: prop.active,
      description: prop.overview,
      cardImage: uploaded[0] || '',
      images: uploaded,
      mainImage: uploaded[0] || '',
      createdAt: now,
      updatedAt: now,
    };

    await setDoc(doc(db, 'properties', prop.id), payload);
    console.log(`  Seeded -> ${prop.id} (${uploaded.length} images)`);
  }

  console.log('Done! Seeded all 4 Brigade platter projects.');
  process.exit(0);
}

main().catch((err) => {
  console.error('Failed to seed Brigade platter:', err.message);
  process.exit(1);
});
