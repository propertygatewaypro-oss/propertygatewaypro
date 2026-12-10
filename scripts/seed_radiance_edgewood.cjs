/**
 * Seed "Radiance Edgewood" property directly into Cloud Firestore with exact data and Cloudinary assets.
 *
 * Usage:
 *   node scripts/seed_radiance_edgewood.cjs <adminEmail> <adminPassword>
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

const IMAGE_URL = 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796888992/sygdkbibwaupmrydzpon.jpg';
const BUILDER_LOGO_URL = 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796886880/j5hkb7vqghkg0ukymg02.png';

const RADIANCE_EDGEWOOD = {
  id: 'radiance-edgewood-navalur-chennai',
  title: 'Radiance Edgewood',
  slug: 'radiance-edgewood-navalur-chennai',
  tagline: '3 & 4 BHK Luxury Villas in Navalur, OMR Chennai',
  overviewTitle: 'Radiance Edgewood Navalur | 3 & 4 BHK Luxury Villas In OMR',
  builder: 'Radiance',
  builderLogo: BUILDER_LOGO_URL,
  builderDescription:
    'Radiance Realty Developers India Ltd. is a Chennai-headquartered real estate developer with 77+ years of engineering expertise, 7M+ sq.ft. of delivered space and 44+ landmark projects. The company focuses on quality construction, prime locations, in-house execution, safety, timely delivery and environmentally responsible development. With a vertically integrated construction approach and strong engineering capabilities, Radiance Realty maintains greater control over construction quality, execution and project delivery, making it a prominent name in Chennai’s residential real estate market.',
  location: 'Navalur, Chennai',
  city: 'Chennai',
  projectCategory: 'Residential',
  type: 'Villa',
  propertyType: 'Villa',
  projectSize: '5 Acres',
  price: 24900000,
  priceDisplay: '2.49 Cr* Onwards',
  pricePerSqft: '10,300/- Per Sq.ft',
  bhk: '3/4 BHK',
  unitSizeDisplay: '2181 – 3554 Sq.ft.',
  builtUpArea: 2181,
  carpetArea: 1850,
  status: 'Under Construction',
  possessionStatus: 'Under Construction',
  possessionDate: 'January 2029',
  furnishing: 'Unfurnished',
  facing: 'East',
  floor: 'G+1 & G+2',
  totalFloors: 'G+1 & G+2',
  towers: '',
  reraId: 'TNRERA/35/BLG/0239/2026',
  brochureUrl: '',
  featured: true,
  isFeatured: true,
  active: true,
  isActive: true,
  overview:
    'Radiance Edgewood Navalur is a premium gated villa community by Radiance Realty, spread across 5 acres with 83 exclusive 3 & 4 BHK villas in G+1 and G+2 configurations. Located beside a reserved forest, the project offers a peaceful, nature-oriented lifestyle while providing excellent connectivity to OMR, SIPCOT IT Park, schools, hospitals and major IT hubs. Villa sizes range from approximately 2,181 to 3,554 sq.ft., with select 4 BHK villas featuring a home theatre. The project offers premium amenities including a clubhouse, swimming pool, sauna, indoor games, kids’ play area, outdoor gym and multipurpose court. RERA Registered: TNRERA/35/BLG/0239/2026, with prices starting from ₹2.27 Crore* and expected completion in January 2029.',
  description:
    'Radiance Edgewood Navalur is a premium gated villa community by Radiance Realty, spread across 5 acres with 83 exclusive 3 & 4 BHK villas in G+1 and G+2 configurations.',
  amenities: [
    'Garden',
    'Reserve Parking',
    'Swimming Pool',
    'Power Backup',
    'Lift',
    'Club',
    'Security',
    'Gym',
    'Parks',
    '24X7 Water',
    'Kids Area',
    'Jogging Track',
    'Basketball Court',
    'Massage Suits',
    'Indoor Games',
    'Power Supply',
  ],
  features: [
    '3 & 4 BHK Premium Villas – Spacious villa residences designed for privacy and luxury living, with select 4 BHK villas featuring a home theatre.',
    'Exclusive Community – Only 83 villas spread across 5 acres, offering a low-density and peaceful living environment.',
    'Nature-Oriented Location – Located beside a reserved forest, providing a greener and tranquil surroundings.',
    'Premium Clubhouse – Swimming pool, kids’ pool, sauna, banquet hall, billiards, table tennis, library, indoor games and fitness facilities.',
    'Outdoor Amenities – Multipurpose court, party lawn, kids’ play area, outdoor gym, reflexology pathway and senior citizen seating.',
    'Quality Construction – RCC-framed structure, AAC blocks, anti-termite treatment and Seismic Zone III-compliant structural design.',
    'Modern Villa Specifications – Premium flooring, uPVC windows with mosquito mesh, digital lock provision and branded sanitaryware.',
    'EV-Ready Infrastructure – Dedicated 15-amp EV charging point provided at each villa’s car park.',
    'Sustainable Infrastructure – Sewage Treatment Plant, water softening plant, rainwater harvesting and hydro-pneumatic water supply.',
    'Advanced Security – CCTV surveillance, security cabin, boom barriers, boundary wall and additional fencing along the forest side.',
  ],
  proximity: [
    { category: 'Proximity to Schools', landmark: 'Vels Vidyashram', distance: '1.2 km' },
    { category: 'Proximity to Schools', landmark: 'The School KFI', distance: '1.4 km' },
    { category: 'Proximity to Schools', landmark: 'PSBB Millennium School', distance: '3.1 km' },
    { category: 'Proximity to Schools', landmark: 'HLC International School', distance: '3.2 km' },
    { category: 'Proximity to Schools', landmark: 'SVS Vidya Mandir', distance: '3.3 km' },
    { category: 'Proximity to Schools', landmark: 'St. John’s Public School', distance: '3.9 km' },
    { category: 'Nearby Colleges & Universities', landmark: 'Vels University – School of Maritime Studies', distance: '1.1 km' },
    { category: 'Nearby Colleges & Universities', landmark: 'Agni College of Technology', distance: '1.2 km' },
    { category: 'Nearby Colleges & Universities', landmark: 'Jeppiaar Engineering College', distance: '6.8 km' },
    { category: 'Nearby Colleges & Universities', landmark: 'Sathyabama University', distance: '7.1 km' },
    { category: 'Nearby Colleges & Universities', landmark: 'St. Joseph’s Institute of Technology', distance: '7.7 km' },
    { category: 'Nearby Hospitals', landmark: 'Good Life Hospital', distance: '2.5 km' },
    { category: 'Nearby Hospitals', landmark: 'Annai Hospital', distance: '4.7 km' },
    { category: 'Nearby Hospitals', landmark: 'JS Global Hospital', distance: '5.5 km' },
    { category: 'Nearby Hospitals', landmark: 'Dr. Kamakshi Memorial Hospitals', distance: '5.6 km' },
  ],
  faqs: [
    {
      question: 'What is the price of Radiance Edgewood villas in Navalur?',
      answer:
        'Radiance Edgewood villas in Navalur start from around ₹2.49 Crore, with 3 BHK and 4 BHK options available. Prices vary based on villa size, configuration and availability.',
    },
    {
      question: 'What are the configurations and sizes available at Radiance Edgewood Navalur?',
      answer:
        'Radiance Edgewood offers premium 3 BHK and 4 BHK villas ranging from approximately 2,181 to 3,554 sq.ft., including select 4 BHK villas with a home theatre.',
    },
    {
      question: 'Where is Radiance Edgewood located?',
      answer:
        'Radiance Edgewood is located in Navalur along the OMR corridor, Chennai, with convenient access to SIPCOT IT Park, educational institutions, hospitals and major IT employment hubs.',
    },
    {
      question: 'What amenities are available at Radiance Edgewood?',
      answer:
        'Radiance Edgewood offers premium amenities including a clubhouse, swimming pool, kids’ pool, sauna, billiards, table tennis, library, fitness facilities, outdoor gym, multipurpose court and children’s play areas.',
    },
    {
      question: 'Is Radiance Edgewood RERA approved?',
      answer:
        'Yes. Radiance Edgewood is registered under Tamil Nadu RERA with registration number TNRERA/35/BLG/0239/2026, dated July 22, 2026.',
    },
    {
      question: 'Why should I buy a villa at Radiance Edgewood Navalur?',
      answer:
        'Radiance Edgewood offers an exclusive community of just 83 luxury villas across 5 acres, combining spacious 3 & 4 BHK homes, premium amenities, nature-oriented surroundings and OMR connectivity.',
    },
  ],
  customSections: [],
  cardImage: IMAGE_URL,
  images: [IMAGE_URL],
  mainImage: IMAGE_URL,
};

async function main() {
  const email = process.argv[2] || process.env.ADMIN_EMAIL;
  const password = process.argv[3] || process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.error('Usage: node scripts/seed_radiance_edgewood.cjs <adminEmail> <adminPassword>');
    process.exit(1);
  }

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);

  await signInWithEmailAndPassword(auth, email, password);
  const now = new Date().toISOString();

  await setDoc(doc(db, 'properties', RADIANCE_EDGEWOOD.id), {
    ...RADIANCE_EDGEWOOD,
    createdAt: now,
    updatedAt: now,
  });

  console.log('Successfully seeded Radiance Edgewood to Firestore:', RADIANCE_EDGEWOOD.id);
  process.exit(0);
}

main().catch((err) => {
  console.error('Failed to seed property:', err.message);
  process.exit(1);
});
