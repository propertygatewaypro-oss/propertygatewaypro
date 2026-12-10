/**
 * Seed "TVS Emerald Avalon" property directly into Cloud Firestore with exact data and Cloudinary assets.
 *
 * Usage:
 *   node scripts/seed_tvs_emerald_avalon.cjs <adminEmail> <adminPassword>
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

const IMAGE_URL = 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796895819/lu0k3in1a9eqjtzjieei.jpg';
const BUILDER_LOGO_URL = 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796895822/iztja5k2i0rf480ljbwg.png';

const TVS_EMERALD_AVALON = {
  id: 'tvs-emerald-avalon-pallavaram-chennai',
  title: 'TVS Emerald Avalon',
  slug: 'tvs-emerald-avalon-pallavaram-chennai',
  tagline: '2, 3 & 4 BHK Apartments on 200 Feet Radial Rd, Pallavaram, Chennai',
  overviewTitle: 'TVS Emerald Avalon Pallavaram | 2, 3 & 4 BHK Apartments On 200 Ft Radial Road',
  builder: 'TVS Emerald',
  builderLogo: BUILDER_LOGO_URL,
  builderDescription:
    'TVS Emerald is the real-estate arm of the renowned TVS Group, a business group with a legacy dating back to 1911. Built on a foundation of trust, quality and long-term value, TVS Emerald entered the real-estate sector in 2012 and has developed a growing portfolio of residential communities in Chennai and Bengaluru. In Chennai, the developer’s portfolio includes completed, ongoing and upcoming residential developments across strategically located neighbourhoods. The TVS Group’s long-standing legacy and established presence provide a strong foundation for TVS Emerald’s residential projects. With a focus on creating thoughtfully planned communities, quality residences and lifestyle-oriented developments, TVS Emerald continues to strengthen its position in the Chennai residential real-estate market.',
  location: '200 Feet Radial Rd, Chennai',
  city: 'Chennai',
  projectCategory: 'Residential',
  type: 'Apartments',
  propertyType: 'Apartments',
  projectSize: '12.44 Acres',
  price: 9780000,
  priceDisplay: '97.80 Lacs* Onwards',
  pricePerSqft: '10,000/- Per Sq.ft',
  bhk: '2/3/4 BHK',
  unitSizeDisplay: '971 – 2629 Sq.ft',
  builtUpArea: 971,
  carpetArea: 679,
  status: 'New Launches',
  possessionStatus: 'New Launches',
  possessionDate: '',
  furnishing: 'Unfurnished',
  facing: 'East',
  floor: '2 B + G + 15 Floors',
  totalFloors: '2 B +G +15 floors',
  towers: '10',
  towerName: '',
  reraId: 'TNRERA Verified',
  brochureUrl: '',
  featured: true,
  isFeatured: true,
  active: true,
  isActive: true,
  overview:
    'TVS Emerald’s upcoming residential project on 200 Ft Radial Road, Pallavaram, Chennai, is a premium high-rise residential community spread across 12.44 acres. The project comprises 1,035 thoughtfully designed residences across 10 towers, with a planned structure of 2 Basements + Ground + 15 Floors. Offering spacious 2 BHK, 3 BHK and 4 BHK Duplex apartments, the residences range from approximately 970 sq.ft. to 2,629 sq.ft. The development features a grand 34,061 sq.ft. clubhouse and an extensive collection of 27 lifestyle amenities, creating a well-rounded environment for recreation, fitness, relaxation and community living. Located directly on the strategic 200 Ft Radial Road, the project enjoys excellent connectivity to Pallavaram, Thoraipakkam, OMR, GST Road and major employment hubs across South Chennai. With Chennai International Airport approximately 6.8 km away and the upcoming Echanagadu Metro Station around 2 km away, the project offers a strong combination of connectivity, convenience and premium urban living.',
  description:
    'TVS Emerald Avalon on 200 Ft Radial Road, Pallavaram, Chennai is a premium high-rise residential community spread across 12.44 acres with 1,035 residences across 10 towers.',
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
    'Maintenance Staff',
    'Jogging Track',
    'Tennis Court',
    'Badminton Court',
    'Cafeteria',
    'Indoor Games',
    'Skating Rink',
    'Blacktop Roads',
    'Water Supply Network',
    'Power Supply',
  ],
  quickDistances: [],
  featuresIntro: '',
  features: [
    '12.44-acre premium residential development',
    '1,035 residential apartments',
    '10 high-rise residential towers',
    '2 Basements + Ground + 15 Floors',
    'Spacious 2, 3 & 4 BHK Duplex residences',
    'Apartment sizes ranging from approximately 970 to 2,629 sq.ft.',
    '34,061 sq.ft. Grand Clubhouse',
    '27 lifestyle amenities',
    'Swimming pool and dedicated kids’ pool',
    'Dual pickleball courts',
    'Badminton and squash courts',
    'Multi-purpose sports court',
    'Rooftop tennis court',
    'Gymnasium and fitness facilities',
    'Jogging and cycling tracks',
    'Children’s play area and daycare space',
    'Mini theatre and AV room',
    'Gaming arcade and indoor games room',
    'Billiards/Snooker and table tennis',
    'Library and business centre',
    'Multi-purpose hall',
    'Dedicated spaces for café, salon & spa and convenience store',
    'Provision for essential conveniences including ATM, pharmacy and clinic',
    'Landscaped recreational spaces and community-oriented facilities',
    'Premium specifications designed for contemporary urban living',
  ],
  proximity: [
    {
      category: 'The strategic 200 Ft Radial Road location gives TVS Emerald residents convenient access to major transport corridors, IT parks, educational institutions, healthcare facilities, shopping destinations and entertainment hubs across South Chennai.',
      landmark: '',
      distance: '',
    },
    { category: 'Key Connectivity & Landmarks', landmark: 'Chennai International Airport', distance: 'approximately 6.8 km' },
    { category: 'Key Connectivity & Landmarks', landmark: 'Upcoming Echanagadu Metro Station', distance: 'approximately 2 km' },
    { category: 'Key Connectivity & Landmarks', landmark: 'International Tech Park', distance: 'approximately 230 m' },
    { category: 'Key Connectivity & Landmarks', landmark: 'Embassy TechZone', distance: 'approximately 750 m' },
    { category: 'Key Connectivity & Landmarks', landmark: 'Featherlite The Address', distance: 'approximately 750 m' },
    { category: 'Key Connectivity & Landmarks', landmark: 'Brigade Tech Boulevard', distance: 'approximately 1 km' },
    { category: 'Key Connectivity & Landmarks', landmark: 'Fortune Towers', distance: 'approximately 3.9 km' },
    { category: 'Key Connectivity & Landmarks', landmark: 'SRM Tech Park', distance: 'approximately 4.7 km' },
    { category: 'Key Connectivity & Landmarks', landmark: 'MPL Silicon Towers', distance: 'approximately 6 km' },
    { category: 'Key Connectivity & Landmarks', landmark: 'Shell Centre', distance: 'approximately 6.4 km' },
    { category: 'Key Connectivity & Landmarks', landmark: 'Chennai One IT SEZ', distance: 'approximately 7.1 km' },
    { category: 'Key Connectivity & Landmarks', landmark: 'MEPZ', distance: 'approximately 8.8 km' },
    { category: 'Key Connectivity & Landmarks', landmark: 'Brigade World Trade Centre', distance: 'approximately 9.4 km' },
    { category: 'Key Connectivity & Landmarks', landmark: 'Global Infocity', distance: 'approximately 10.6 km' },
    { category: 'Key Connectivity & Landmarks', landmark: 'TIDEL Park', distance: 'approximately 12.9 km' },
    { category: 'Key Connectivity & Landmarks', landmark: 'DLF IT Park', distance: 'approximately 12 km' },
    { category: 'Key Connectivity & Landmarks', landmark: 'Narayana e-Techno School', distance: 'approximately 250 m' },
    { category: 'Key Connectivity & Landmarks', landmark: 'Sri Chaitanya Techno School', distance: 'approximately 400 m' },
    { category: 'Key Connectivity & Landmarks', landmark: 'Vels Global School', distance: 'approximately 2.2 km' },
    { category: 'Key Connectivity & Landmarks', landmark: 'Vels Vidyashram', distance: 'approximately 2.5 km' },
    { category: 'Key Connectivity & Landmarks', landmark: 'VISTAS', distance: 'approximately 2.9 km' },
    { category: 'Key Connectivity & Landmarks', landmark: 'MIT', distance: 'approximately 6.1 km' },
    { category: 'Key Connectivity & Landmarks', landmark: 'PVR Grand Galada Centre', distance: 'approximately 7.4 km' },
    { category: 'Key Connectivity & Landmarks', landmark: 'Phoenix Market City', distance: 'approximately 10 km' },
  ],
  floorPlans: [
    { unitType: '2 BHK Classic', saleableArea: '970 Sq.ft', carpetArea: '679 Sq.ft', price: '97.80 Lakhs*' },
    { unitType: '2 BHK Premium', saleableArea: '1252 Sq.ft', carpetArea: '876 Sq.ft', price: '1.27 Cr*' },
    { unitType: '3 BHK Classic', saleableArea: '1547 Sq.ft', carpetArea: '1,083 Sq.ft', price: '1.51 Cr*' },
    { unitType: '3 BHK Premium', saleableArea: '1724 Sq.ft', carpetArea: '1,187 Sq.ft', price: '1.69 Cr*' },
    { unitType: '4 BHK Duplex', saleableArea: '2511 Sq.ft', carpetArea: '1,758 Sq.ft', price: '2.58 Cr*' },
  ],
  faqs: [
    {
      question: 'What is the price of TVS Emerald Avalon?',
      answer:
        'TVS Emerald Avalon pricing is currently available on request, with 2, 3, and 4 BHK apartments planned on 200 Feet Radial Road, Chennai.',
    },
    {
      question: 'Where is TVS Emerald Avalon located?',
      answer:
        'TVS Emerald Avalon is located on 200 Feet Radial Road, Pallavaram, Chennai, with easy access to OMR, GST Road, IT hubs, and the airport.',
    },
    {
      question: 'What are the configurations and apartment sizes in TVS Emerald Avalon?',
      answer:
        'The project offers 2, 3, and 4 BHK apartments, with unit sizes ranging approximately from 965 sq. ft. to 2,590 sq. ft.',
    },
    {
      question: 'How many apartments and towers are there in TVS Emerald Avalon?',
      answer:
        'TVS Emerald Avalon is spread across 12.44 acres, featuring 1,035 apartments across 10 towers, with a planned structure of 2 basements + ground + 15 floors.',
    },
    {
      question: 'What are the amenities available at TVS Emerald Pallavaram?',
      answer:
        'TVS Emerald Avalon offers 27 lifestyle amenities, including a clubhouse, swimming pools, gym, sports courts, jogging tracks, kids’ areas, indoor games, and landscaped spaces.',
    },
    {
      question: 'What are the major landmarks near TVS Emerald Avalon?',
      answer:
        'The project is close to Chennai International Airport, IT parks, schools, and major employment hubs, with the airport approximately 6.8 km away and the upcoming Echanagadu Metro Station around 2 km away.',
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
    console.error('Usage: node scripts/seed_tvs_emerald_avalon.cjs <adminEmail> <adminPassword>');
    process.exit(1);
  }

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);

  await signInWithEmailAndPassword(auth, email, password);
  const now = new Date().toISOString();

  await setDoc(doc(db, 'properties', TVS_EMERALD_AVALON.id), {
    ...TVS_EMERALD_AVALON,
    createdAt: now,
    updatedAt: now,
  });

  console.log('Successfully seeded TVS Emerald Avalon to Firestore:', TVS_EMERALD_AVALON.id);
  process.exit(0);
}

main().catch((err) => {
  console.error('Failed to seed property:', err.message);
  process.exit(1);
});
