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
  banner: 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796897381/properties/urbanrise-spring-tide-phase2/wwqbdxwbcjpeakgzjmzc.webp',
  feature: 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796897383/properties/urbanrise-spring-tide-phase2/n2mr1jqvkquig7bgxcbw.webp',
  masterplan: 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796897384/properties/urbanrise-spring-tide-phase2/iwgcvwbx0xenuzibkb2q.webp',
  logo: 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796897385/properties/urbanrise-spring-tide-phase2/kjcixcbilz4j53ovlul2.png',
  fp_3bhk_1349_e: 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796897387/properties/urbanrise-spring-tide-phase2/uuyvnordydeyhcisxhof.webp',
  fp_3bhk_1143_e: 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796897389/properties/urbanrise-spring-tide-phase2/krkbfgr0usfhkba8md8m.webp',
  fp_3bhk_1125_w: 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796897391/properties/urbanrise-spring-tide-phase2/yq6dzxgbxa3bgmxwjiib.webp',
  fp_2bhk_992_e: 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796897394/properties/urbanrise-spring-tide-phase2/bufgcpxhapfcfkvn5jxx.webp',
  fp_2bhk_972_e: 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796897392/properties/urbanrise-spring-tide-phase2/ghwwsryekjbosherbpzp.webp',
  fp_2bhk_969_w: 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796897393/properties/urbanrise-spring-tide-phase2/qye3as330u3tyhsg1pbs.webp',
  fp_2bhk_907_w: 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796897391/properties/urbanrise-spring-tide-phase2/nokzdjvnnnys394m22gb.webp',
  prog_1: 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796897395/properties/urbanrise-spring-tide-phase2/xyzmdfuz7ha3t8jyqqb7.webp',
  prog_2: 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796897396/properties/urbanrise-spring-tide-phase2/cbnhsn88tkv0fu6ijygm.webp',
};

const URBANRISE_SPRING_TIDE = {
  slug: 'urbanrise-spring-tide-phase2',
  title: 'Urbanrise Spring Tide Phase 2',
  builder: 'Urbanrise',
  builderLogo: MEDIA.logo,
  projectCategory: 'Residential',
  type: 'Apartments',
  subType: 'Apartments',
  bhk: '2 & 3 BHK Apartments',
  price: 6500000,
  priceDisplay: '65 Lacs*',
  projectSize: '100+ Amenities',
  areaSqft: 907,
  areaMin: 907,
  areaMax: 1349,
  unitSizeDisplay: '907 - 1349 Sq.Ft.',
  status: 'Ongoing',
  possessionStatus: 'Ongoing',
  doorFacing: 'East & West Facing',
  reraId: 'TN/35/Building/0057/2025, TN/35/Building/0158/2025, TN/35/Building/0216/2025',
  location: 'Mahindra World City',
  address: 'Mahindra World City, Chengalpattu, Chennai',
  lat: 12.727904,
  lng: 79.984117,
  featured: true,
  active: true,
  cardImage: MEDIA.banner,
  mainImage: MEDIA.banner,
  images: [
    MEDIA.banner,
    MEDIA.feature,
    MEDIA.masterplan,
    MEDIA.fp_3bhk_1349_e,
    MEDIA.fp_3bhk_1143_e,
    MEDIA.fp_3bhk_1125_w,
    MEDIA.fp_2bhk_992_e,
    MEDIA.fp_2bhk_972_e,
    MEDIA.fp_2bhk_969_w,
    MEDIA.fp_2bhk_907_w,
    MEDIA.prog_1,
    MEDIA.prog_2,
  ],
  overviewTitle: 'Furnished & Air-Conditioned 2 & 3 BHK Apartments in Mahindra World City',
  description:
    'Discover Urbanrise Spring Tide, a premium residential community offering thoughtfully designed, furnished and air-conditioned 3 BHK apartments in Mahindra World City, Chennai. Located in the growing residential hub of Chengalpattu, the project combines modern living, natural surroundings and excellent connectivity.\n\n' +
    'Situated just 2 km from GST Road and close to Paranur Railway Station, Spring Tide offers convenient access to major employment hubs, schools, hospitals and entertainment destinations. Surrounded by scenic lakes and abundant greenery, these premium apartments in Mahindra World City provide an ideal setting for families seeking comfort, convenience and a peaceful lifestyle.\n\n' +
    'With contemporary homes, quality construction and lifestyle amenities, Urbanrise Spring Tide is an attractive choice for homebuyers exploring flats for sale in Chengalpattu and apartments for sale in Mahindra World City, Chennai.',
  featuresIntro:
    'Thoughtfully furnished homes surrounded by scenic lakes, reserve forests, and 100+ lifestyle amenities in Mahindra World City.',
  features: [
    'Furnished Homes – Spacious 2 & 3 BHK apartments with essential fittings for move-in readiness',
    'Air Conditioners – In the living room and all bedrooms',
    'Wardrobes – In all bedrooms',
    'Modular Kitchen – Designed for everyday convenience',
    'Lush Greenery – Approximately 3.5 lakh trees across 150 acres of greenery',
    'Scenic Lakes – Surrounded by Kolavai, Senganeri and Paranur Lakes',
    'Forest Reserve – Proximity to the 600-acre Thirutheri Forest and Anjur Reserve Forest',
    '100+ Lifestyle Amenities – Clubhouse, sports courts, co-working spaces, rooftop & leisure zones',
    '2 BHK Configurations – 907 Sq.Ft. (West), 969 Sq.Ft. (West), 972 Sq.Ft. (East), 992 Sq.Ft. (East)',
    '3 BHK Configurations – 1125 Sq.Ft. (West), 1143 Sq.Ft. (East), 1349 Sq.Ft. (East)',
  ],
  amenities: [
    'Amphitheater',
    'ATM Machine',
    'Badminton Court',
    'Basketball',
    "Children's Play Area",
    'Clubhouse Lounge',
    'Co-working Spaces',
    'Coffee Shop',
    'Cricket Practice Nets',
    'EV Charging Points',
    'Game Zone',
    'Green Dining with Nature',
    'Hangout Area',
    'Infinity Walk',
    'Kids Play Room',
    'Ladies Kitty Corner',
    'Library',
    'Maze',
    'Meeting Room',
    'Mini Soccer Field',
    'Mini Theatre',
    'Multi-purpose Lawn',
    'Multipurpose Hall',
    'Outdoor Gym',
    'Party & Barbeque Area',
    'Party Rooms',
    'Pharmacy',
    'Power Backup',
    'Rainwater Harvesting',
    'Reading Area',
    'Reception',
    'Rooftop Mini Theatre',
    'Rooftop',
    'Seating Plaza',
    'Senior Bench',
    'Seniors Club Lounge',
    'Shops',
    'Shuttle Court',
    'Skateboard',
    'Snooker',
    'Solar Panels',
    'Supermarket',
    'Swimming Pool',
    'Table Tennis',
    'Tennis Court',
    'Urbanrise Genius',
    'Volleyball',
    'Yoga',
    'Zen Garden',
  ],
  proximity: [
    { category: 'Transport Connectivity', landmark: 'GST Road', distance: '2 km' },
    { category: 'Transport Connectivity', landmark: 'Paranur Railway Station & key road networks', distance: 'Close proximity' },
    { category: 'World-Class MNCs', landmark: 'Major IT and industrial employment hubs within Mahindra World City', distance: 'On-campus access' },
    { category: 'Educational Institutions', landmark: 'Reputed schools and colleges', distance: 'Nearby' },
    { category: 'Healthcare Facilities', landmark: 'Hospitals and medical centres', distance: 'Nearby' },
    { category: 'Shopping & Entertainment', landmark: 'Retail destinations and leisure facilities', distance: 'Nearby' },
  ],
  customSections: [
    {
      title: 'FURNISHED APARTMENTS – COMFORT FROM DAY ONE',
      content:
        'Experience the convenience of moving into a thoughtfully furnished home at Urbanrise Spring Tide. Designed to simplify everyday living, these spacious 3 BHK apartments feature essential home fittings that eliminate the time and effort of setting up a new home.\n\n' +
        'Every home comes with:\n' +
        '• Air Conditioners – In the living room and all bedrooms\n' +
        '• Wardrobes – In all bedrooms\n' +
        '• Modular Kitchen – Designed for everyday convenience\n\n' +
        'These inclusions help reduce additional furnishing expenses and make your transition into your new home easier. For buyers searching for new apartments in Mahindra World City, Spring Tide offers a comfortable, convenient and move-in-ready lifestyle.',
    },
    {
      title: "NATURE'S ADVANTAGE – A GREENER WAY OF LIVING",
      content:
        'Experience the refreshing beauty of nature at Urbanrise Spring Tide, surrounded by scenic lakes, lush greenery and expansive natural landscapes.\n\n' +
        'Mahindra World City is known for its thoughtfully planned green spaces and natural surroundings, including:\n' +
        '• Approximately 3.5 lakh trees across 150 acres of greenery.\n' +
        '• Scenic surroundings enhanced by Kolavai, Senganeri and Paranur Lakes.\n' +
        '• Proximity to the 600-acre Thirutheri Forest and Anjur Reserve Forest.\n' +
        '• Extensive green cover that contributes to a pleasant local microclimate.\n' +
        '• A nature-rich environment designed to support a balanced lifestyle.\n\n' +
        'These natural advantages make Spring Tide an appealing choice for families looking for luxury apartments in Mahindra World City with a refreshing and peaceful atmosphere.',
    },
    {
      title: 'THE PERFECT BLEND OF CONVENIENCE & CONNECTIVITY',
      content:
        'Strategically located in Mahindra World City, Chengalpattu, Urbanrise Spring Tide offers seamless connectivity to key destinations across Chennai. Its proximity to GST Road and Paranur Railway Station makes everyday commuting convenient for working professionals and families.\n\n' +
        'Residents enjoy easy access to:\n' +
        '• Educational Institutions – Reputed schools and colleges.\n' +
        '• Healthcare Facilities – Hospitals and medical centres.\n' +
        '• Shopping & Entertainment – Retail destinations and leisure facilities.\n' +
        '• World-Class MNCs – Major IT and industrial employment hubs within Mahindra World City.\n' +
        '• Transport Connectivity – GST Road, Paranur Railway Station and key road networks.\n\n' +
        'For homebuyers exploring flats in Mahindra World City, Chennai, Spring Tide offers the advantage of a well-connected address within an established integrated business and residential destination.',
    },
    {
      title: 'PREMIUM AMENITIES THAT BRING JOY TO EVERY DAY',
      content:
        'At Urbanrise Spring Tide, every day is designed around comfort, recreation and community living. The development brings together thoughtfully planned lifestyle amenities and welcoming spaces for relaxation, fitness and family activities.\n\n' +
        'Whether spending quality time with loved ones, enjoying leisure activities or unwinding after a busy day, residents can experience a fulfilling lifestyle within a secure residential community.\n\n' +
        'Discover an elevated way of living with Urbanrise Spring Tide – where modern comforts, natural beauty and everyday convenience come together in Mahindra World City, Chennai.',
    },
  ],
  seoTitle: 'Urbanrise Spring Tide Phase 2 | 2 & 3 BHK Apartments in Mahindra World City, Chennai',
  seoDescription:
    'Furnished & Air-Conditioned 2 & 3 BHK Apartments in Mahindra World City, Chengalpattu starting at 65 Lacs* with 100+ lifestyle amenities.',
};

async function run() {
  const email = process.argv[2] || 'propertygatewaypro@gmail.com';
  const password = process.argv[3];
  if (!password) {
    console.error('Usage: node scripts/seed_urbanrise_spring_tide.cjs <email> <password>');
    process.exit(1);
  }
  await signInWithEmailAndPassword(auth, email, password);
  await setDoc(doc(db, 'properties', URBANRISE_SPRING_TIDE.slug), {
    ...URBANRISE_SPRING_TIDE,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  console.log('Successfully seeded:', URBANRISE_SPRING_TIDE.slug);
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
