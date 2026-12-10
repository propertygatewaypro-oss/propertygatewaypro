/**
 * Seed "DRA First World" property directly into Cloud Firestore with exact data and Cloudinary assets.
 *
 * Usage:
 *   node scripts/seed_dra_first_world.cjs <adminEmail> <adminPassword>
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

const IMAGE_URL = 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796894781/xorr5otss3pg7rr4ploq.jpg';
const BUILDER_LOGO_URL = 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796894780/xfkgydflv9o0zvcjetpe.png';

const DRA_FIRST_WORLD = {
  id: 'dra-first-world-chembarambakkam-chennai',
  title: 'DRA First World',
  slug: 'dra-first-world-chembarambakkam-chennai',
  tagline: '2 & 3 BHK Apartments in Chembarambakkam, Chennai',
  overviewTitle: 'DRA First World Chembarambakkam | 2 & 3 BHK Apartments',
  builder: 'DRA Homes',
  builderLogo: BUILDER_LOGO_URL,
  builderDescription:
    'DRA is the developer brand associated with this residential development in West Chennai, focusing on thoughtfully planned homes, practical apartment configurations and a well-organised residential community. DRA West Chennai is spread across 4.94 acres and comprises four residential blocks with a total of 430 apartments, offering 2 & 3 BHK configurations with multiple apartment size options to accommodate different family requirements. The development reflects an approach to residential planning that brings together spacious living options and an organised community environment. Strategically positioned in Chennai’s western corridor, the project benefits from access to major transportation networks, educational institutions, established industrial hubs and upcoming infrastructure developments, making it a residential option for homebuyers exploring properties in West Chennai.',
  location: 'Chembarambakkam, Chennai',
  city: 'Chennai',
  projectCategory: 'Residential',
  type: 'Apartments',
  propertyType: 'Apartments',
  projectSize: '4.94 Acres',
  price: 7000000,
  priceDisplay: '70 Lacs* Onwards',
  pricePerSqft: '',
  bhk: '2/3 BHK',
  unitSizeDisplay: '1200–1,600 sq.ft.',
  builtUpArea: 1200,
  carpetArea: 880,
  status: 'Upcoming',
  possessionStatus: 'Upcoming',
  possessionDate: '',
  furnishing: 'Unfurnished',
  facing: 'East',
  floor: '20 Floors',
  totalFloors: '20 Floors',
  towers: '4',
  towerName: '',
  reraId: 'TNRERA Verified',
  brochureUrl: '',
  featured: true,
  isFeatured: true,
  active: true,
  isActive: true,
  overview:
    'Discover thoughtfully designed homes in the rapidly developing western corridor of Chennai with DRA West Chennai, a premium residential development spread across 4.94 acres featuring 430 apartments across four residential blocks. Offering well-planned 2 & 3 BHK apartments with sizes ranging from 1,200 sq.ft. to 1,600 sq.ft., the project provides spacious living options to suit the needs of modern families. Each residential block comprises 114 apartments, creating a well-organised residential community with multiple home configurations. Strategically located in the Poonamallee–Chembarambakkam growth corridor, the project offers access to NH 48, Poonamallee Metro, Sriperumbudur and Oragadam, connecting residents to important transportation networks and employment hubs. The surrounding region is witnessing significant infrastructure development, including Chennai Metro Phase II, major road expansion projects and industrial growth. Additionally, the location provides access to reputed educational institutions, colleges, entertainment destinations and essential urban infrastructure. Combining spacious apartment configurations, a strategic location and proximity to Chennai’s emerging industrial and infrastructure corridors, DRA West Chennai is an attractive residential option for homebuyers exploring 2 & 3 BHK apartments in West Chennai.',
  description:
    'Discover thoughtfully designed homes in the rapidly developing western corridor of Chennai with DRA First World, spread across 4.94 acres featuring 430 apartments across 4 blocks.',
  amenities: [
    'Garden',
    'Reserve Parking',
    'Swimming Pool',
    'Power Backup',
    'Lift',
    'Club',
    'Security',
    'Gym',
    'Waste Disposal',
    'Parks',
    '24X7 Water',
    'Kids Area',
    'Maintenance Staff',
    'Jogging Track',
    'Cycling Track',
    'Tennis Court',
    'Water Treatment Plant',
    'Indoor Games',
    'Skating Rink',
    'Street Lights',
    'Power Supply',
  ],
  quickDistances: [],
  featuresIntro:
    'Explore thoughtfully planned residences with multiple configurations and convenient access to the developing infrastructure of West Chennai.',
  features: [
    '4.94 Acres of Residential Development: A well-planned residential community spread across a sizeable land parcel in West Chennai.',
    '430 Residential Apartments: A total of 430 homes distributed across four residential blocks.',
    '4 Residential Blocks: Four blocks, each comprising 114 apartments.',
    '2 & 3 BHK Apartments: Multiple configurations designed to accommodate different family sizes and lifestyle requirements.',
    'Spacious Apartment Sizes: Homes ranging from 1,200 sq.ft. to 1,600 sq.ft., offering different space options.',
    '2 BHK + 2 Toilets: Available in 1,200 sq.ft. and 1,350 sq.ft. configurations.',
    '3 BHK + 2 Toilets: Spacious 1,400 sq.ft. apartments designed for family living.',
    '3 BHK + 3 Toilets: Larger 3 BHK options available in 1,500 sq.ft. and 1,600 sq.ft.',
    'Strategic West Chennai Location: Positioned within the Poonamallee–Chembarambakkam growth corridor, with access to major road networks.',
    'Growing Infrastructure Connectivity: Benefits from the developing Chennai Metro network, NH 48 and Outer Ring Road connectivity.',
  ],
  proximity: [
    { landmark: 'Poonamallee Metro', distance: 'Access to Chennai Metro Yellow Line connectivity.' },
    { landmark: 'NH 48', distance: 'Convenient connectivity towards Poonamallee and Sriperumbudur.' },
    { landmark: 'Chembarambakkam Lake', distance: 'Close to a prominent natural landmark.' },
    { landmark: 'Nazarethpet', distance: 'Access to the developing western Chennai corridor.' },
    { landmark: 'Kuthambakkam Bus Terminus', distance: 'Major regional public transportation hub.' },
    { landmark: 'Sriperumbudur', distance: 'Proximity to a major industrial and employment hub.' },
    { landmark: 'Oragadam', distance: 'Access to a prominent automotive and manufacturing corridor.' },
    { landmark: 'SIPCOT Industrial Parks', distance: 'Connectivity to established industrial zones.' },
    { landmark: 'Panimalar Engineering College', distance: 'Access to a reputed educational institution.' },
    { landmark: 'Saveetha University', distance: 'Proximity to a higher education destination.' },
    { landmark: 'Sri Ramachandra Medical College', distance: 'Access to a prominent medical education institution.' },
    { landmark: 'Chennai Public School', distance: 'Nearby schooling option.' },
    { landmark: 'VELS Film City', distance: 'Entertainment destination at Chembarambakkam.' },
    { landmark: 'Queens Land Theme Park', distance: 'Access to a 70-acre recreational destination.' },
    { landmark: 'Forum Vijaya Mall', distance: 'Shopping and entertainment destination.' },
  ],
  faqs: [
    {
      question: 'What is the starting price of DRA First World apartments in Chembarambakkam?',
      answer:
        'DRA First World apartments in Chembarambakkam, Chennai, are listed at a starting price of ₹70 Lakhs onwards, with pricing varying based on apartment configuration, size and availability.',
    },
    {
      question: 'Where is DRA First World located in Chennai?',
      answer:
        'DRA First World is located in Chembarambakkam, West Chennai, near the Poonamallee–Sriperumbudur corridor, with access to Chennai–Bengaluru Highway (NH 48).',
    },
    {
      question: 'What are the apartment configurations available at DRA First World?',
      answer:
        'DRA First World offers 2 BHK and 3 BHK apartments, with home sizes listed from approximately 1,200 sq.ft. to 1,600 sq.ft. on the project page.',
    },
    {
      question: 'What amenities are available at DRA First World Chembarambakkam?',
      answer:
        'DRA First World features lifestyle amenities including a clubhouse, swimming pool, gym, landscaped gardens, children’s play area, jogging track, indoor games, tennis court and cycling track.',
    },
    {
      question: 'Is DRA First World well-connected to Poonamallee, Sriperumbudur and Chennai?',
      answer:
        'The project offers connectivity via NH 48 towards Poonamallee, Sriperumbudur and major industrial corridors, with access to developing metro and road infrastructure in West Chennai.',
    },
    {
      question: 'Is DRA First World Chembarambakkam a good investment for homebuyers?',
      answer:
        'DRA First World is worth considering for homebuyers looking for apartments in West Chennai, with highway connectivity, access to employment hubs, educational institutions and the developing infrastructure around Poonamallee and Chembarambakkam.',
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
    console.error('Usage: node scripts/seed_dra_first_world.cjs <adminEmail> <adminPassword>');
    process.exit(1);
  }

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);

  await signInWithEmailAndPassword(auth, email, password);
  const now = new Date().toISOString();

  await setDoc(doc(db, 'properties', DRA_FIRST_WORLD.id), {
    ...DRA_FIRST_WORLD,
    createdAt: now,
    updatedAt: now,
  });

  console.log('Successfully seeded DRA First World to Firestore:', DRA_FIRST_WORLD.id);
  process.exit(0);
}

main().catch((err) => {
  console.error('Failed to seed property:', err.message);
  process.exit(1);
});
