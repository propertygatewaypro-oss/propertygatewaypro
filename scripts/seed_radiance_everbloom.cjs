/**
 * Seed "Radiance Everbloom" property directly into Cloud Firestore with exact data and Cloudinary assets.
 *
 * Usage:
 *   node scripts/seed_radiance_everbloom.cjs <adminEmail> <adminPassword>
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

const RADIANCE_EVERBLOOM = {
  id: 'radiance-everbloom-vanagaram-chennai',
  title: 'Radiance Everbloom',
  slug: 'radiance-everbloom-vanagaram-chennai',
  tagline: '2, 2.5, 3 & 4 BHK Apartments in Vanagaram, Chennai',
  overviewTitle: 'Radiance Everbloom, Noombal Chennai | 2, 2.5, 3 & 4 BHK Apartments',
  builder: 'Radiance',
  builderLogo: 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796886880/j5hkb7vqghkg0ukymg02.png',
  builderDescription:
    'Radiance Realty is a leading real estate developer with a strong presence in Chennai and other major South Indian cities, backed by decades of experience in engineering and infrastructure. Known for its focus on quality construction, thoughtful design, timely delivery and customer satisfaction, Radiance Realty has developed several residential communities across Chennai. With a growing portfolio of well-planned projects, the developer focuses on creating modern homes that offer comfort, convenience and long-term value. Upcoming Noolambal Apartments is part of this portfolio, featuring a 6-acre residential development with 460 apartments across 5 blocks, offering 2, 2.5, 3 and 4 BHK homes in a strategically connected location in Noolambal, West Chennai.',
  location: 'Vanagaram, Chennai',
  city: 'Chennai',
  projectCategory: 'Residential',
  type: 'Apartments',
  propertyType: 'Apartments',
  price: 7400000,
  priceDisplay: '74 Lakhs* Onwards',
  pricePerSqft: '8200/- Per Sq.ft',
  bhk: '2, 2.5, 3 & 4 BHK',
  unitSizeDisplay: '954 – 2,127 Sq.ft',
  builtUpArea: 954,
  carpetArea: 760,
  status: 'New Launches',
  possessionStatus: 'New Launches',
  possessionDate: 'October 2031',
  furnishing: 'Unfurnished',
  facing: 'East',
  floor: 'Basement + Partial Stilt + Partial Ground + 5 Floors',
  totalFloors: 'Basement + Partial Stilt + Partial Ground + 5 Floors',
  towers: 'A, B, C, D & E',
  reraId: 'TNRERA/2/BLG/0397/2026',
  brochureUrl: '',
  featured: true,
  isFeatured: true,
  active: true,
  isActive: true,
  overview:
    'Radiance Everbloom is a thoughtfully planned residential apartment project in Noolambal, Chennai, spread across approximately 6 acres and comprising 460 residential apartments across 5 blocks – A, B, C, D and E. The project offers a wide range of 2, 2.5, 3 and 4 BHK apartments, with spacious homes ranging from approximately 954 sq.ft to 2,127 sq.ft, catering to young professionals, growing families and larger households. With a stated base price of ₹8200/- per sq.ft and 36% UDS, the development combines thoughtfully planned residences with excellent access to essential amenities and key destinations. Strategically located in the Noolambal–Mogappair–Poonamallee–Porur corridor, the project enjoys convenient connectivity to reputed schools and colleges, leading hospitals, major IT and business hubs such as DLF Cybercity and RMZ Software Park, entertainment destinations, metro connectivity and important transportation hubs including Chennai International Airport and Chennai Central Railway Station. With its combination of spacious apartments, multiple configurations, a large residential community and strategic connectivity, Radiance Everbloom presents an attractive residential opportunity for homebuyers and property investors looking for a well-connected home in West Chennai.',
  description:
    'Radiance Everbloom is a thoughtfully planned residential apartment project in Noolambal, Chennai, spread across approximately 6 acres and comprising 460 residential apartments across 5 blocks – A, B, C, D and E.',
  amenities: [
    'Garden',
    'Reserve Parking',
    'Swimming Pool',
    'Power Backup',
    'Lift',
    'Security',
    'Gym',
    'Parks',
    '24X7 Water',
    'Kids Area',
    'Maintenance Staff',
    'Street Lights',
  ],
  features: [
    '6-acre premium residential development',
    '460 residential apartments',
    '5 residential blocks – A, B, C, D & E',
    '2, 2.5, 3 & 4 BHK apartments',
    'Apartment sizes from 954 to 2,127 sq.ft',
    'Basement + Partial Stilt + Partial Ground + 5 Floors',
    '36% UDS',
    'Base price starting from ₹7,799/- per sq.ft',
    'Strategically located in Noolambal, Chennai',
    'Convenient access to schools and colleges',
    'Close to major hospitals and healthcare facilities',
    'Proximity to major IT and business hubs',
    'Connectivity to metro and public transportation',
    'Convenient access to Chennai International Airport and Central Railway Station',
  ],
  proximity: [
    { landmark: 'Adithya International Public School', distance: '2.4 km' },
    { landmark: 'Sana Model School', distance: '2.9 km' },
    { landmark: 'Sindhi School & College', distance: '2.8 km' },
    { landmark: 'Sri Ramachandra Medical College', distance: '3.1 km' },
    { landmark: 'ACS Medical College', distance: '3.6 km' },
    { landmark: 'Saveetha Dental College', distance: '3.7 km' },
    { landmark: 'SA Engineering & Arts & Science College', distance: '4.9 km' },
    { landmark: 'Panimalar Engineering College', distance: '9.1 km' },
    { landmark: 'Dr. Mehta’s Hospital', distance: '2.3 km' },
    { landmark: 'Aravind Eye Hospital', distance: '2.6 km' },
    { landmark: 'Mahalakshmi Multispeciality Hospital', distance: '2.7 km' },
    { landmark: 'ACS Hospital', distance: '3.6 km' },
    { landmark: 'Saveetha Dental Hospital', distance: '3.7 km' },
    { landmark: 'MIOT Hospital', distance: '8.1 km' },
    { landmark: 'RMZ Software Park', distance: '5.7 km' },
    { landmark: 'DLF Cybercity', distance: '7 km' },
    { landmark: 'Larsen & Toubro (L&T)', distance: '7.2 km' },
    { landmark: 'Fintech City', distance: '8 km' },
    { landmark: 'Kumananchavadi Metro', distance: '4 km' },
    { landmark: 'Karayanchavadi Metro', distance: '4.2 km' },
    { landmark: 'Poonamallee Bypass Metro', distance: '6 km' },
    { landmark: 'Poonamallee Bus Terminus', distance: '6.4 km' },
    { landmark: 'Kuthambakkam Bus Terminus', distance: '13.5 km' },
    { landmark: 'AGS Cinemas', distance: '3.4 km' },
  ],
  faqs: [
    {
      question: 'What is the starting price of Radiance Everbloom apartments in Noombal, Chennai?',
      answer:
        'Radiance Everbloom apartments are advertised from approximately ₹74 Lakhs onwards, with indicative base pricing of ₹7,799 per sq.ft. Actual prices vary by configuration, floor and availability.',
    },
    {
      question: 'What are the apartment configurations and sizes available at Radiance Everbloom?',
      answer:
        'Radiance Everbloom offers 2, 2.5, 3 and 4 BHK apartments with unit sizes ranging from approximately 954 sq.ft. to 2,127 sq.ft., catering to different family requirements.',
    },
    {
      question: 'Where is Radiance Everbloom located, and what are the nearby landmarks?',
      answer:
        'Radiance Everbloom is located at Noombal, near Vanagaram, Chennai, with connectivity to Poonamallee High Road, Porur, Mogappair, Koyambedu, DLF Cyber City and RMZ Software Park.',
    },
    {
      question: 'Is Radiance Everbloom RERA approved, and what is the possession date?',
      answer:
        'Radiance Everbloom is registered under Tamil Nadu RERA with registration number TNRERA/2/BLG/0397/2026 and a declared project completion date of October 2031.',
    },
    {
      question: 'What amenities are available at Radiance Everbloom apartments in Noombal?',
      answer:
        'Radiance Everbloom features a swimming pool, clubhouse, gymnasium, jogging track, indoor games, outdoor sports facilities, landscaped gardens, children’s play area and recreational spaces.',
    },
    {
      question: 'Is Radiance Everbloom a good investment for buying an apartment near Porur and Vanagaram?',
      answer:
        'Located in the growing West Chennai residential corridor, Radiance Everbloom offers access to Porur, DLF IT Park, Ambattur Industrial Estate, schools and hospitals, making it an option for homebuyers and long-term investors.',
    },
  ],
  customSections: [],
  cardImage: 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796886882/l5cnr5u9robiehxqquw7.jpg',
  images: [
    'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796884001/b71iipjco5zdrmqcms0c.jpg',
  ],
  mainImage: 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796884001/b71iipjco5zdrmqcms0c.jpg',
};

async function main() {
  const email = process.argv[2] || process.env.ADMIN_EMAIL;
  const password = process.argv[3] || process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.error('Usage: node scripts/seed_radiance_everbloom.cjs <adminEmail> <adminPassword>');
    process.exit(1);
  }

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);

  await signInWithEmailAndPassword(auth, email, password);
  const now = new Date().toISOString();

  await setDoc(
    doc(db, 'properties', RADIANCE_EVERBLOOM.id),
    {
      ...RADIANCE_EVERBLOOM,
      createdAt: now,
      updatedAt: now,
    }
  );

  console.log('Successfully seeded Radiance Everbloom to Firestore:', RADIANCE_EVERBLOOM.id);
  process.exit(0);
}

main().catch((err) => {
  console.error('Failed to seed property:', err.message);
  process.exit(1);
});
