const { initializeApp } = require('../admin/node_modules/firebase/app');
const { getFirestore, doc, setDoc, serverTimestamp } = require('../admin/node_modules/firebase/firestore');
const { getAuth, signInWithEmailAndPassword } = require('../admin/node_modules/firebase/auth');

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
};

if (!firebaseConfig.apiKey) {
  const fs = require('fs');
  const path = require('path');
  const envPath = path.join(__dirname, '..', 'admin', '.env');
  const envContent = fs.readFileSync(envPath, 'utf8');
  for (const line of envContent.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx > 0) {
      const k = trimmed.slice(0, eqIdx).trim();
      const v = trimmed.slice(eqIdx + 1).trim();
      if (k === 'VITE_FIREBASE_API_KEY') firebaseConfig.apiKey = v;
      if (k === 'VITE_FIREBASE_AUTH_DOMAIN') firebaseConfig.authDomain = v;
      if (k === 'VITE_FIREBASE_PROJECT_ID') firebaseConfig.projectId = v;
      if (k === 'VITE_FIREBASE_STORAGE_BUCKET') firebaseConfig.storageBucket = v;
      if (k === 'VITE_FIREBASE_MESSAGING_SENDER_ID') firebaseConfig.messagingSenderId = v;
      if (k === 'VITE_FIREBASE_APP_ID') firebaseConfig.appId = v;
    }
  }
}

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

const MEDIA = {
  banner: 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796898880/properties/godrej-brookstead-estate/i0javicto1rmsaxan9nb.webp',
  img1: 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796898883/properties/godrej-brookstead-estate/gvjgszotytukbn22neaq.webp',
  img2: 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796898885/properties/godrej-brookstead-estate/vxp8kze6bbyadxmvkfup.webp',
  img3: 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796898886/properties/godrej-brookstead-estate/vipthsf6fwnodpanwrud.webp',
  img4: 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796898888/properties/godrej-brookstead-estate/ijvkbh5bcxk73v5g8nvc.webp',
  img5: 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796898890/properties/godrej-brookstead-estate/yr2ncldllcqu7qfuxdtv.webp',
  logo: 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796898892/properties/godrej-brookstead-estate/ruldksd5pd12iyq4rfvj.png',
};

const GODREJ_BROOKSTEAD_ESTATE = {
  slug: 'godrej-brookstead-estate',
  title: 'Godrej Brookstead Estate',
  builder: 'Godrej Properties',
  builderLogo: MEDIA.logo,
  builderDescription:
    "Godrej Group, established in 1897 during India's Swadeshi movement, has evolved into a global powerhouse with a presence in consumer goods, real estate, appliances, and agriculture, among others. Founded by Ardeshir Godrej, the company now serves over 1.1 billion consumers worldwide and generates more than USD 6 billion in revenue.\n\n" +
    "Godrej Properties, the real estate arm established in 1990, combines the group's legacy of innovation, sustainability, and excellence, with a focus on cutting-edge design and technology.",
  projectCategory: 'Residential',
  type: 'Plot / Land',
  subType: 'Residential Plots',
  bhk: '750 - 2,400 Sq.Ft. Villa Plots',
  price: 2999000,
  priceDisplay: '29.99 Lakhs*',
  projectSize: 'Approx. 47 Acres · 978 Plots',
  areaSqft: 750,
  areaMin: 750,
  areaMax: 2400,
  unitSizeDisplay: '750 - 2,400 Sq.Ft.',
  status: 'New Launch',
  possessionStatus: 'New Launch',
  reraId: 'TNRERA/35/LO/4155/2026',
  location: 'Thiruporur',
  address: 'Next to Wonderla, Thiruporur, Chennai',
  lat: 12.7667,
  lng: 80.1833,
  featured: true,
  active: true,
  cardImage: MEDIA.banner,
  mainImage: MEDIA.banner,
  images: [
    MEDIA.banner,
    MEDIA.img1,
    MEDIA.img2,
    MEDIA.img3,
    MEDIA.img4,
    MEDIA.img5,
  ],
  overviewTitle: 'Victorian Charm, Plotted for You',
  description:
    'Godrej Brookstead Estate is a Victorian-inspired plotted community by Godrej Properties, spread across approx. 47 acres next to Wonderla in Thiruporur, Chennai. With 978 residential plots from 750 to 2,400 sq. ft., a 15,000+ sq. ft. clubhouse and 40+ amenities, it gives you the freedom to build the villa you have always imagined.\n\n' +
    'Located at the next growth corridor in Thiruporur, Chennai, the community blends timeless Victorian-inspired architecture and landscaped avenues with modern leisure spaces designed for everyday living.',
  featuresIntro: 'Why Godrej Brookstead Estate — Victorian-inspired villa plots with grand community infrastructure:',
  features: [
    'A Choice of Plots – Five plot types from 750 to 2,400 sq. ft.',
    'Victorian-Inspired – A Victorian-inspired plotted community.',
    'Spread Across 47 Acres – Approx. 47 acres with 978 residential plots.',
    'Next to Wonderla – Located next to Wonderla, Thiruporur.',
    'Grand Clubhouse – A 15,000+ sq. ft. clubhouse for residents.',
    '40+ Amenities – Amenities designed for everyday living.',
  ],
  amenities: [
    'Clubhouse (15,000+ sq. ft.)',
    '40+ Amenities',
    'Victorian-Inspired Design',
    '978 Residential Plots',
    'Approx. 47 Acres',
    'Next to Wonderla',
    'Swimming Pool',
    'Landscaped Gardens',
  ],
  floorPlans: [
    {
      unitType: 'Cottage Plot',
      saleableArea: '750 sq. ft.*',
      carpetArea: 'Residential Plot',
      price: '₹ 29.99 Lakhs* Onwards',
    },
    {
      unitType: 'Villa Plot',
      saleableArea: '1,000 sq. ft.*',
      carpetArea: 'Residential Plot',
      price: '₹ 51.99 Lakhs* Onwards',
    },
    {
      unitType: 'Bungalow Plot',
      saleableArea: '1,200 sq. ft.*',
      carpetArea: 'Residential Plot',
      price: '₹ 62.49 Lakhs* Onwards',
    },
    {
      unitType: 'Mansion Plot',
      saleableArea: '1,500 sq. ft.*',
      carpetArea: 'Residential Plot',
      price: '₹ 77.99 Lakhs* Onwards',
    },
    {
      unitType: 'Estate Plot',
      saleableArea: '1,646 – 2,400 sq. ft.*',
      carpetArea: 'Residential Plot',
      price: '₹ 85.99 Lakhs* Onwards',
    },
  ],
  proximity: [
    { category: 'Key Landmarks & Corridor', landmark: 'Wonderla Chennai', distance: 'Adjacent' },
    { category: 'Key Landmarks & Corridor', landmark: 'Thiruporur Next Growth Corridor, Chennai', distance: 'Prime Location' },
  ],
  customSections: [
    {
      title: 'Plot Sizes & Pricing Notes',
      content:
        'Godrej Brookstead Estate offers five distinct residential plot configurations tailored to build the villa you have always imagined:\n' +
        '• Cottage Plot: 750 sq. ft.* — Starting ₹ 29.99 Lakhs* Onwards\n' +
        '• Villa Plot: 1,000 sq. ft.* — Starting ₹ 51.99 Lakhs* Onwards\n' +
        '• Bungalow Plot: 1,200 sq. ft.* — Starting ₹ 62.49 Lakhs* Onwards\n' +
        '• Mansion Plot: 1,500 sq. ft.* — Starting ₹ 77.99 Lakhs* Onwards\n' +
        '• Estate Plot: 1,646 – 2,400 sq. ft.* — Starting ₹ 85.99 Lakhs* Onwards\n\n' +
        '*Indicative prices and areas as supplied. Prices are subject to availability and change. Confirm the complete cost sheet and availability with Property Gateway before booking.',
    },
  ],
  seoTitle: 'Godrej Brookstead Estate | Victorian-Inspired Villa Plots in Thiruporur, Chennai',
  seoDescription:
    'Godrej Brookstead Estate next to Wonderla in Thiruporur, Chennai — approx. 47 acres with 978 Victorian-inspired villa plots from 750 to 2,400 sq. ft., starting at ₹ 29.99 Lakhs*.',
};

async function run() {
  const email = process.argv[2] || 'propertygatewaypro@gmail.com';
  const password = process.argv[3];
  if (!password) {
    console.error('Usage: node scripts/seed_godrej_brookstead.cjs <email> <password>');
    process.exit(1);
  }
  await signInWithEmailAndPassword(auth, email, password);
  await setDoc(doc(db, 'properties', GODREJ_BROOKSTEAD_ESTATE.slug), {
    ...GODREJ_BROOKSTEAD_ESTATE,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  console.log('Successfully seeded:', GODREJ_BROOKSTEAD_ESTATE.slug);
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
