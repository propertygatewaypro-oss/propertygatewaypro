/**
 * Seed "Brigade Morgan Heights" property directly into Cloud Firestore with exact data and Cloudinary assets.
 *
 * Usage:
 *   node scripts/seed_brigade_morgan_heights.cjs <adminEmail> <adminPassword>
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

const IMAGE_URL = 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796893473/tdamcehk9zhbx1c6wpdc.jpg';
const BUILDER_LOGO_URL = 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796890841/kuw7egccsnyc5q6w9qrj.png';

const BRIGADE_MORGAN_HEIGHTS = {
  id: 'brigade-morgan-heights-perumbakkam-chennai',
  title: 'Brigade Morgan Heights',
  slug: 'brigade-morgan-heights-perumbakkam-chennai',
  tagline: '2-4 BHK Luxury Residences in Perumbakkam, Chennai',
  overviewTitle: 'Brigade Morgan Heights, Perumbakkam Chennai | 2-4 BHK Luxury Residences',
  builder: 'Brigade',
  builderLogo: BUILDER_LOGO_URL,
  builderDescription:
    'Brigade Group, established in 1986 and headquartered in Bangalore, is one of India’s leading and most trusted real estate developers with a legacy of excellence spanning over three decades. Renowned for its consistent innovation, world-class design, and impeccable execution, Brigade has successfully transformed the skylines of South India through landmark projects across residential, commercial, retail, hospitality, and education sectors. With over 250 completed buildings and millions of square feet developed, the group has played a pivotal role in redefining urban living. Its residential portfolio spans luxury apartments, integrated enclaves, villaments, and smart townships, while its commercial arm includes some of South India’s most prestigious office spaces and tech parks. The company also operates several award-winning hotels and is a pioneer in the development of SEZs and mixed-use developments. Brigade’s unwavering commitment to quality construction, on-time delivery, and customer-centric design has earned it a loyal customer base and numerous industry accolades. With a strong presence in Bangalore, Chennai, Hyderabad, Kochi, Mysore, and Mangalore, Brigade continues to expand its footprint while upholding its core values of trust, transparency, and excellence. The group’s dedication to sustainable development and innovative practices has cemented its position as a forerunner in shaping the future of urban India.',
  location: 'Perumbakkam, Chennai',
  city: 'Chennai',
  projectCategory: 'Residential',
  type: 'Apartments',
  propertyType: 'Apartments',
  projectSize: '1.14 Cr Onwards',
  price: 10700000,
  priceDisplay: '1.07 Cr Onwards',
  pricePerSqft: '9,100 - 10,400 Per Sq.ft',
  bhk: '2/3 BHK',
  unitSizeDisplay: '1,251 - 1,715 Sq.ft',
  builtUpArea: 1251,
  carpetArea: 900,
  status: 'Under Construction',
  possessionStatus: 'Under Construction',
  possessionDate: '',
  furnishing: 'Unfurnished',
  facing: 'East',
  floor: 'S+13 & S+18 Floors',
  totalFloors: 'S+13 & S+18 Floors',
  towers: '3',
  towerName: '',
  reraId: 'TNRERA Verified',
  brochureUrl: '',
  featured: true,
  isFeatured: true,
  active: true,
  isActive: true,
  overview:
    'Brigade Morgan Heights is a premium residential development by the renowned Brigade Group, strategically located on the rapidly developing Sholinganallur-Medavakkam Road in Chennai. Spread across 6.54 acres, the project offers a sophisticated blend of modern architecture and serene living with over 1,250 thoughtfully designed 2, 3, and 4 BHK apartments. Each unit is crafted to maximize space, natural light, and ventilation, catering to the lifestyle needs of urban families. With a massive 40,000 sq. ft. clubhouse, landscaped gardens, indoor and outdoor sports facilities, children’s play areas, and a wide array of luxury amenities, Brigade Morgan Heights delivers a vibrant, community-focused lifestyle. The project enjoys excellent connectivity to Chennai’s IT corridors, ELCOT SEZ, top schools, hospitals, entertainment hubs, and the upcoming metro network, making it an ideal choice for professionals, families, and investors seeking quality homes in a future-ready location. Developed by Brigade Group—one of India’s most trusted real estate brands known for innovation, timely delivery, and customer satisfaction—this under-construction project combines luxury, convenience, and long-term value in one of Chennai’s most promising neighborhoods.',
  description:
    'Brigade Morgan Heights is a premium residential development by the renowned Brigade Group on Sholinganallur-Medavakkam Road, Perumbakkam, Chennai.',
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
    'Diary',
    '24X7 Water',
    'Kids Area',
    'Maintenance Staff',
    'Basketball Court',
    'Street Lights',
    'Blacktop Roads',
    'Water Drainage',
    'Concealed Sewer Line',
    'Power Supply',
  ],
  quickDistances: [],
  featuresIntro: '',
  features: [
    'Spacious 2, 3 & 4 BHK Apartments with optimal ventilation, natural light, and modern layouts',
    'Premium Quality Construction with high-end fittings and fixtures',
    '40,000 sq. ft. Clubhouse with multipurpose halls, indoor games, and guest rooms',
    'Swimming Pool for adults and children',
    'Fully Equipped Gymnasium with latest fitness equipment',
    'Children’s Play Area designed for safety and fun',
    'Landscaped Gardens and green open spaces for relaxation',
    'Outdoor Gymnasium offering a refreshing workout environment',
    'Squash Court and Cricket Practice Pitch for sports enthusiasts',
    'Table Tennis & Pool Table for indoor recreation',
    'Senior Citizens Court for peaceful socialization',
    'Convenience Store and Salon within the complex for daily needs',
    '24/7 Security with CCTV surveillance and trained personnel ensuring safety',
    'Fire Pit area for community gatherings and cozy evenings',
    'Electric Vehicle Charging Stations promoting eco-friendly transportation',
    'Rainwater Harvesting and Waste Management Systems supporting sustainable living',
    'Jogging and Cycling Tracks amidst lush greenery',
    'Ample Parking Space for residents and visitors',
    'Power Backup for common areas and lifts',
    'Well-Planned Internal Roads and Pathways for easy movement within the complex',
    'Multipurpose Hall for events, meetings, and celebrations',
    'High-Speed Elevators in each tower',
    'Efficient Water Supply and Sewage Systems',
    'Proximity to Schools, Hospitals, IT Parks, and Shopping Centers enhancing convenience',
  ],
  proximity: [
    { category: 'Adjacent to ELCOT SEZ', landmark: '', distance: '' },
    { category: 'Close to IT Hubs: Proximity to major IT parks and business centers', landmark: '', distance: '' },
    { category: 'Educational Institutions:', landmark: 'SRI Chaitanya Techno School', distance: '850 m' },
    { category: 'Educational Institutions:', landmark: 'NPS International', distance: '1.1 km' },
    { category: 'Educational Institutions:', landmark: 'Casagrand International School', distance: '1.6 km' },
    { category: 'Educational Institutions:', landmark: 'ORCHIDS The International School', distance: '5.4 km' },
    { category: 'Healthcare Facilities:', landmark: 'Renowned hospitals within a short drive', distance: '' },
    { category: 'Entertainment & Shopping:', landmark: 'Sholinganallur Mall', distance: 'approximately 20 minutes away' },
    { category: 'Transportation:', landmark: 'Upcoming Sholinganallur Metro Station', distance: '15 minutes away' },
    { category: 'Transportation:', landmark: 'Velachery Railway Station', distance: 'within a 15-minute drive' },
    { category: 'Transportation:', landmark: 'Chennai International Airport', distance: '30 to 40 minutes away' },
  ],
  faqs: [
    {
      question: 'Where is Brigade Morgan Heights located?',
      answer:
        'It is strategically positioned on Sholinganallur–Medavakkam Road in Perumbakkam, adjacent to the ELCOT SEZ and IT corridor, offering seamless access to educational institutions, healthcare facilities, malls, and transit nodes within minutes.',
    },
    {
      question: 'What types of apartments are offered and what are the sizes?',
      answer:
        'The project includes 2 BHK, 3 BHK, and 4 BHK homes, with unit sizes approximately ranging from 1,251 sq ft up to 2,599 sq ft.',
    },
    {
      question: 'What is the pricing like?',
      answer:
        'Prices begin from around ₹1.07 Cr for 2 BHK apartments and extend up to ₹2.38 Cr for larger 4 BHK + maid-room units.',
    },
    {
      question: 'What is the current status and when is possession expected?',
      answer:
        'Brigade Morgan Heights has been launched in June 2025, spanning roughly 14.7 acres, and is slated as a new premium community. Possession timelines are likely forthcoming.',
    },
    {
      question: 'How large is the development and how many homes are there?',
      answer:
        'The gated community covers 14.7 acres, with 1,250 residential units across three towers (varying floor counts, e.g. S+13 and S+18). It offers only eight apartments per floor for privacy.',
    },
    {
      question: 'What amenities and features are included?',
      answer:
        'Residents enjoy over 30 curated lifestyle amenities, including: A 40,000 sq ft clubhouse with co-working space, AV room, salon, and banquet areas; Swimming pool, gym, yoga terrace, indoor/outdoor sports (badminton, squash, cricket pitch); Children’s play zones, senior-citizen courts, pet park, jogging and cycling tracks; Convenience shop, EV charging, landscaped gardens, rainwater harvesting, and sustainable infrastructure.',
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
    console.error('Usage: node scripts/seed_brigade_morgan_heights.cjs <adminEmail> <adminPassword>');
    process.exit(1);
  }

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);

  await signInWithEmailAndPassword(auth, email, password);
  const now = new Date().toISOString();

  await setDoc(doc(db, 'properties', BRIGADE_MORGAN_HEIGHTS.id), {
    ...BRIGADE_MORGAN_HEIGHTS,
    createdAt: now,
    updatedAt: now,
  });

  console.log('Successfully seeded Brigade Morgan Heights to Firestore:', BRIGADE_MORGAN_HEIGHTS.id);
  process.exit(0);
}

main().catch((err) => {
  console.error('Failed to seed property:', err.message);
  process.exit(1);
});
