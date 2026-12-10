/**
 * Seed "Jains Ananta" property directly into Cloud Firestore with exact data and Cloudinary assets.
 *
 * Usage:
 *   node scripts/seed_jains_ananta.cjs <adminEmail> <adminPassword>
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

const HERO_IMAGE = 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796895282/ddmxug6paurwifotxxs8.jpg';

const GALLERY_SOURCES = [
  'https://www.connectionpoint.in/project_folder/gallery/760883287jain%20housing.jpg',
  'https://www.connectionpoint.in/project_folder/gallery/84314579jain-ananta.jpg',
  'https://www.connectionpoint.in/project_folder/gallery/161044473jain-ananta-aerial.jpg',
  'https://www.connectionpoint.in/project_folder/gallery/1173760433jain-ananta-amenities.jpg',
];

const LOGO_SOURCE = 'https://www.connectionpoint.in/bulder_img/1761130006Untitled%20design%20(20).jpg';

async function uploadToCloudinary(sourceUrl) {
  if (!sourceUrl) return null;
  if (sourceUrl.includes('res.cloudinary.com')) return sourceUrl;
  try {
    const imgRes = await fetch(sourceUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
      signal: AbortSignal.timeout(20000),
    });
    if (!imgRes.ok) return sourceUrl;
    const buf = await imgRes.arrayBuffer();
    const fd = new FormData();
    fd.append('file', new Blob([buf], { type: imgRes.headers.get('content-type') || 'image/jpeg' }), 'jains-img');
    fd.append('upload_preset', 'property_gateway');
    const upRes = await fetch('https://api.cloudinary.com/v1_1/py5x0ppi/image/upload', {
      method: 'POST',
      body: fd,
      signal: AbortSignal.timeout(30000),
    });
    if (!upRes.ok) return sourceUrl;
    const data = await upRes.json();
    let url = data.secure_url;
    if (url && url.includes('/image/upload/')) {
      url = url.replace('/image/upload/', '/image/upload/f_auto,q_auto/');
    }
    return url;
  } catch {
    return sourceUrl;
  }
}

async function main() {
  const email = process.argv[2] || process.env.ADMIN_EMAIL;
  const password = process.argv[3] || process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.error('Usage: node scripts/seed_jains_ananta.cjs <adminEmail> <adminPassword>');
    process.exit(1);
  }

  console.log('Uploading gallery images & logo to Cloudinary...');
  const builderLogo = await uploadToCloudinary(LOGO_SOURCE);
  const uploadedGallery = [];
  for (const g of GALLERY_SOURCES) {
    const u = await uploadToCloudinary(g);
    if (u) uploadedGallery.push(u);
  }

  const allImages = [HERO_IMAGE, ...uploadedGallery];

  const JAINS_ANANTA = {
    id: 'jains-ananta-korattur-chennai',
    title: 'Jains Ananta',
    slug: 'jains-ananta-korattur-chennai',
    tagline: '2 & 3 BHK Apartments in Korattur, Chennai',
    overviewTitle: 'Jains Ananta Korattur Chennai | 2 & 3 BHK Flats By Jain Housing',
    builder: 'Jain Housing & Constructions',
    builderLogo,
    builderDescription:
      'Jain Housing & Constructions Ltd. is a prominent real estate developer headquartered in Chennai, Tamil Nadu, with a presence across major cities in South India. Established in 1987, the company has built a portfolio of residential developments with a focus on quality construction, innovative design, affordability and customer satisfaction.\n\nWith over 39 years of experience, Jain Housing reports a portfolio of 220+ projects and more than 15 million sq. ft. of developed space across Chennai, Bengaluru, Hyderabad, Cochin and Coimbatore. The company offers a range of residential properties, catering to different homebuyer requirements and lifestyle preferences.\n\nJain Housing aims to create thoughtfully planned living environments by incorporating contemporary architecture, modern amenities and eco-conscious initiatives. Its commitment to continuous improvement and customer service has helped establish its presence in South India’s residential real estate market.\n\nWith Jains Ananta in Korattur, Chennai, the developer aims to introduce another residential community featuring premium apartment configurations, contemporary specifications and more than 70 lifestyle amenities.',
    location: 'Korattur, Chennai',
    city: 'Chennai',
    projectCategory: 'Residential',
    type: 'Apartments',
    propertyType: 'Apartments',
    projectSize: '3 Acres',
    price: 9742000,
    priceDisplay: '97.42 L – 1.28 CR*',
    pricePerSqft: '9,495 – 9,995 Per Sq.ft',
    bhk: '2 & 3 BHK Apartments',
    unitSizeDisplay: '1026 – 1455 Sq.ft',
    builtUpArea: 1026,
    carpetArea: 710,
    status: 'New Launches',
    possessionStatus: 'New Launches',
    possessionDate: '',
    furnishing: 'Unfurnished',
    facing: 'All Directions',
    doorFacing: 'All Directions',
    floor: 'B+S+21',
    totalFloors: 'B+S+21',
    towers: '4',
    towerName: '',
    reraId: 'TNRERA Verified',
    brochureUrl: '',
    featured: true,
    isFeatured: true,
    active: true,
    isActive: true,
    overview:
      'Jains Ananta by Jain Housing is an upcoming premium residential development strategically located on 200 Feet Road in Korattur, Chennai, approximately 5 minutes from Anna Nagar. Spread across 3 acres, the project features 4 residential blocks with 472 thoughtfully designed apartments, offering 2 BHK, 2.5 BHK, and 3 BHK configurations ranging from 1,026 to 1,455 sq. ft.\n\nDesigned to offer a contemporary lifestyle, Jains Ananta features 70+ world-class amenities, premium specifications, and a well-planned residential environment. The development comprises 2 basement levels, a stilt floor, and 21 upper floors.\n\nWith Expressions of Interest (EOIs) now open, homebuyers can explore exclusive early-bird pricing at ₹9,495 per sq. ft., compared with the announced launch price of ₹9,995 per sq. ft. This presents an early opportunity to consider a premium home in one of Chennai’s established residential locations ahead of the official launch.\n\nEarly-bird pricing is subject to the developer’s terms and validity period.',
    description:
      'Jains Ananta by Jain Housing is an upcoming premium residential development on 200 Feet Road in Korattur, Chennai, 5 minutes from Anna Nagar.',
    amenities: [
      'Garden',
      'Gym',
      'Parks',
      '24X7 Water',
      'Kids Area',
      'Party Lawn',
      'Indoor Games',
      'Power Supply',
    ],
    quickDistances: [
      { label: 'Bus Stand', distance: '3 Mins' },
      { label: 'Hospital', distance: '5 Mins' },
      { label: 'ATM', distance: '2 Mins' },
      { label: 'School', distance: '5 Mins' },
    ],
    featuresIntro: '',
    features: [
      'Premium residential development spread across 3 acres.',
      'Strategically located on 200 Feet Road, Korattur, Chennai.',
      'Approximately 5 minutes from Anna Nagar, as stated in the launch communication.',
      'Comprises 4 residential blocks.',
      'High-rise structure featuring 2 Basements + Stilt + 21 Floors.',
      'Total of 472 premium apartments.',
      'Offers 2 BHK, 2.5 BHK and 3 BHK configurations.',
      'Apartment sizes ranging from 1,026 to 1,455 sq. ft.',
      '70+ contemporary lifestyle amenities.',
      'Premium specifications and thoughtfully planned living spaces.',
      'Early-bird pricing at ₹9,495 per sq. ft., compared with the announced launch price of ₹9,995 per sq. ft.',
      'Expressions of Interest (EOI) now open, subject to the developer’s terms.',
    ],
    proximity: [
      {
        category: 'Jains Ananta is strategically located on 200 Feet Road in Korattur, Chennai, offering access to established residential neighbourhoods, major roads, educational institutions, healthcare facilities and everyday conveniences. Its proximity to Anna Nagar adds to its appeal for homebuyers seeking connectivity across Chennai.',
        landmark: '',
        distance: '',
      },
      { category: 'Key Location Advantages', landmark: 'Prime Road Connectivity: Located on 200 Feet Road, Korattur, with access to key roads connecting nearby Chennai neighbourhoods.', distance: '' },
      { category: 'Key Location Advantages', landmark: 'Anna Nagar Proximity: The developer states that Anna Nagar is approximately 5 minutes away; actual travel time may vary with traffic.', distance: '' },
      { category: 'Key Location Advantages', landmark: 'Railway Connectivity: Korattur Railway Station serves the surrounding residential location', distance: '' },
      { category: 'Key Location Advantages', landmark: 'Metro Connectivity: Thirumangalam Metro Station on Chennai Metro’s Green Line is accessible from the wider Korattur area', distance: '' },
      { category: 'Key Location Advantages', landmark: 'Educational Institutions: Schools and colleges are available in Korattur and nearby localities, supporting families with school-going children', distance: '' },
      { category: 'Key Location Advantages', landmark: 'Healthcare Facilities: Hospitals and healthcare centres serve Korattur and neighbouring areas', distance: '' },
      { category: 'Key Location Advantages', landmark: 'Shopping and Entertainment: Retail stores, supermarkets and shopping destinations are accessible in the wider Korattur, Padi and Anna Nagar areas.', distance: '' },
      { category: 'Key Location Advantages', landmark: 'Employment Access: Connectivity to Ambattur Industrial Estate and nearby commercial hubs may benefit professionals working in the northwestern part of Chennai.', distance: '' },
    ],
    faqs: [
      {
        question: 'Where is Jain Ananta located in Chennai?',
        answer: 'Jain Ananta is located in Korattur, Chennai, offering convenient access to major residential and commercial areas.',
      },
      {
        question: 'What types of apartments are available at Jain Ananta?',
        answer: 'Jain Ananta offers thoughtfully designed residential apartments with modern layouts to suit different family requirements.',
      },
      {
        question: 'Who is the builder of Jain Ananta?',
        answer: 'Jain Ananta is developed by Jain Housing and Constructions, a well-known real estate developer in Chennai.',
      },
      {
        question: 'How many apartments are available in Jain Ananta?',
        answer: 'Jain Ananta comprises 472 residential apartments spread across 4 residential blocks.',
      },
      {
        question: 'What are the key amenities available at Jain Ananta?',
        answer: 'The project offers more than 70 amenities designed to support fitness, recreation, relaxation, and community living.',
      },
      {
        question: 'Is Jain Ananta a good investment option in Korattur',
        answer: 'Jain Ananta can be considered by homebuyers and investors looking for residential property in Korattur, with access to established infrastructure and connectivity.',
      },
    ],
    customSections: [],
    cardImage: HERO_IMAGE,
    images: allImages,
    mainImage: HERO_IMAGE,
  };

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);

  await signInWithEmailAndPassword(auth, email, password);
  const now = new Date().toISOString();

  await setDoc(doc(db, 'properties', JAINS_ANANTA.id), {
    ...JAINS_ANANTA,
    createdAt: now,
    updatedAt: now,
  });

  console.log('Successfully seeded Jains Ananta to Firestore:', JAINS_ANANTA.id, 'with', allImages.length, 'images.');
  process.exit(0);
}

main().catch((err) => {
  console.error('Failed to seed property:', err.message);
  process.exit(1);
});
