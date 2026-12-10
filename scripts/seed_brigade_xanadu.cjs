/**
 * Seed "Brigade Xanadu" property directly into Cloud Firestore with exact data and Cloudinary assets.
 *
 * Usage:
 *   node scripts/seed_brigade_xanadu.cjs <adminEmail> <adminPassword>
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

const IMAGE_URL = 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796890580/ivajgbz93x0vdhbskuun.jpg';

async function fetchBrigadeLogoToCloudinary() {
  try {
    const html = await fetch('https://www.connectionpoint.in/residential-project-xanadu', {
      headers: { 'User-Agent': 'Mozilla/5.0' },
    }).then((r) => r.text());
    const match = html.match(/https?:\/\/www\.connectionpoint\.in\/bulder_img\/[^"']+/i);
    if (!match) return '';
    const logoSrc = match[0].replace(/ /g, '%20');
    const imgRes = await fetch(logoSrc, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!imgRes.ok) return logoSrc;
    const buf = await imgRes.arrayBuffer();
    const fd = new FormData();
    fd.append('file', new Blob([buf], { type: imgRes.headers.get('content-type') || 'image/png' }), 'brigade-logo');
    fd.append('upload_preset', 'property_gateway');
    const upRes = await fetch('https://api.cloudinary.com/v1_1/py5x0ppi/image/upload', {
      method: 'POST',
      body: fd,
    });
    if (!upRes.ok) return logoSrc;
    const data = await upRes.json();
    return data.secure_url.replace('/image/upload/', '/image/upload/f_auto,q_auto/');
  } catch (err) {
    console.warn('Could not upload Brigade logo:', err.message);
    return '';
  }
}

async function main() {
  const email = process.argv[2] || process.env.ADMIN_EMAIL;
  const password = process.argv[3] || process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.error('Usage: node scripts/seed_brigade_xanadu.cjs <adminEmail> <adminPassword>');
    process.exit(1);
  }

  const builderLogo = await fetchBrigadeLogoToCloudinary();
  console.log('Brigade logo URL:', builderLogo);

  const BRIGADE_XANADU = {
    id: 'brigade-xanadu-mogappair-chennai',
    title: 'Brigade Xanadu',
    slug: 'brigade-xanadu-mogappair-chennai',
    tagline: 'Spanish-Themed 33-Acre Township in Mogappair West, Chennai',
    overviewTitle: 'Xanadu – Premium Apartments For Sale In Mogappair, Chennai',
    builder: 'Brigade',
    builderLogo,
    builderDescription:
      'Brigade Group, founded in 1986, is a top real estate developer in India, headquartered in Bangalore, with a strong presence in Chennai, Hyderabad, Mangalore, Mysore, Kochi, and Ahmedabad. Renowned for its high-quality residential, commercial, retail, hospitality, and educational developments, Brigade has delivered luxury apartments, integrated townships, IT parks, and premium office spaces across South India. The group is behind iconic projects like Brigade Gateway, World Trade Center Bangalore, and Orion Mall, redefining urban infrastructure. It has also partnered with global hospitality brands like Marriott, Sheraton, and Grand Mercure to develop luxury hotels and serviced residences. Brigade Group’s customer-first approach, innovative designs, and sustainable real estate practices have earned it prestigious awards, including ‘India’s Top Builders’ at the CWAB Awards 2024. As one of the most trusted and reputed developers in India, Brigade continues to shape modern urban landscapes with high-value investment properties, eco-friendly developments, and smart living solutions for homebuyers and investors alike.',
    location: 'Mogappair, Chennai',
    city: 'Chennai',
    projectCategory: 'Residential',
    type: 'Apartments',
    propertyType: 'Apartments',
    projectSize: '680 sq-ft',
    price: 6300000,
    priceDisplay: '63 Lakhs',
    pricePerSqft: '8000',
    bhk: '1/2 BHK',
    unitSizeDisplay: '1576 Sq.ft',
    builtUpArea: 1576,
    carpetArea: 1060,
    status: 'Under Construction',
    possessionStatus: 'Under Construction',
    possessionDate: '',
    furnishing: 'Unfurnished',
    facing: 'East',
    floor: '6',
    totalFloors: '6',
    towers: '4 TOWERS',
    towerName: 'Aspiro, Bonito, Celeste, Destino',
    reraId: 'CMDA Approved',
    brochureUrl: '',
    featured: true,
    isFeatured: true,
    active: true,
    isActive: true,
    overview:
      'Brigade Xanadu is a premium Spanish-themed residential township in Mogappair West, Chennai, developed by the renowned Brigade Group, one of South India’s leading real estate developers. Spanning 33 acres, this luxury gated community offers spacious 1, 2, 2.5, and 3 BHK apartments, designed for maximum natural light and ventilation. With low-rise residences, lush green landscapes, and world-class amenities, Brigade Xanadu provides a serene living environment while ensuring excellent connectivity to Anna Nagar, Koyambedu, and other prime locations in Chennai. The township features a grand clubhouse, swimming pool, gym, children’s play area, and multiple sports facilities, making it an ideal choice for families, professionals, and retirees. Located close to top schools, hospitals, shopping malls, and entertainment hubs, Brigade Xanadu offers a perfect blend of urban convenience and peaceful living. Whether you seek a modern luxury home or a high-value real estate investment in Chennai, Brigade Xanadu is a top choice for homebuyers looking for a prestigious address with premium lifestyle benefits.',
    description:
      'Brigade Xanadu is a premium Spanish-themed residential township in Mogappair West, Chennai, developed by Brigade Group across 33 acres.',
    amenities: [
      'Visitor Parking',
      'Power Backup',
      'Lift',
      'Club',
      'Security',
      'Gym',
      '24X7 Water',
      'Kids Area',
      'Maintenance Staff',
      'Wifi',
      'Health Facilities',
      'Community Room',
      'Jogging Track',
      'Basketball Court',
      'Cycling Track',
      'Tennis Court',
      'Party Lawn',
      'Water Treatment Plant',
      'Indoor Games',
      'AV Room',
      'Street Lights',
      'Water Drainage',
      'Water Supply Network',
    ],
    quickDistances: [
      { label: 'Bus Stand', distance: '1 km' },
      { label: 'Hospital', distance: '1 km' },
      { label: 'ATM', distance: '1 KM' },
      { label: 'School', distance: '1 km' },
    ],
    featuresIntro: '',
    features: [
      'Grand Clubhouse – A spacious, fully equipped clubhouse with recreational and socializing spaces.',
      'Swimming Pool – A large, well-maintained swimming pool with a dedicated kids’ pool area.',
      'Gymnasium & Fitness Center – State-of-the-art gym facilities with modern equipment for a healthy lifestyle.',
      'Children’s Play Area – Safe and engaging outdoor spaces for children to enjoy.',
      'Landscaped Gardens & Open Spaces – Lush greenery and beautifully maintained gardens for a tranquil environment.',
      'Multipurpose Hall – Ideal for hosting private events, celebrations, and community gatherings.',
      'Sports Facilities – Including badminton courts, table tennis, basketball courts, and jogging tracks for fitness enthusiasts.',
      'Retail & Convenience Stores – On-site retail outlets to meet daily needs without stepping out of the township.',
      '24/7 Security & CCTV Surveillance – Advanced security systems ensuring a safe and secure environment for residents.',
    ],
    proximity: [
      { category: 'Seamless Connectivity & Accessibility', landmark: 'Anna Nagar', distance: 'Just 4 km (approx. 10 minutes) from Chennai’s prime residential and commercial hub.' },
      { category: 'Seamless Connectivity & Accessibility', landmark: 'Koyambedu Bus Terminus', distance: 'Located 5 km away, ensuring seamless intercity and intracity travel.' },
      { category: 'Seamless Connectivity & Accessibility', landmark: 'Vadapalani Metro Station', distance: '6.5 km for fast metro connectivity across Chennai.' },
      { category: 'Seamless Connectivity & Accessibility', landmark: 'Thirumangalam Metro Station', distance: 'Only 4.5 km, providing easy public transport access.' },
      { category: 'Seamless Connectivity & Accessibility', landmark: 'Ambattur Railway Station', distance: '6 km for suburban rail connectivity.' },
      { category: 'Seamless Connectivity & Accessibility', landmark: 'Poonamallee High Road & Outer Ring Road (ORR)', distance: 'Provides quick access to industrial hubs and key city areas.' },
      { category: 'Seamless Connectivity & Accessibility', landmark: 'Chennai International Airport', distance: '18 km (approx. 40 minutes), ideal for frequent travelers.' },
      { category: 'Top Educational Institutions Nearby', landmark: 'Velammal International School', distance: '5 km' },
      { category: 'Top Educational Institutions Nearby', landmark: 'Spartan International School', distance: '6 km' },
      { category: 'Top Educational Institutions Nearby', landmark: 'DAV Senior Secondary School, Mogappair', distance: '4.5 km' },
      { category: 'Top Educational Institutions Nearby', landmark: 'Chennai Public School', distance: '5 km' },
      { category: 'Top Educational Institutions Nearby', landmark: 'Loyola College', distance: '10 km' },
      { category: 'Top Educational Institutions Nearby', landmark: 'Sri Ramachandra Medical College & Research Institute', distance: '6 km' },
      { category: 'World-Class Healthcare Facilities', landmark: 'Apollo Hospital, Vanagaram', distance: '4 km' },
      { category: 'World-Class Healthcare Facilities', landmark: 'Madras Medical Mission (MMM Hospital)', distance: '6 km' },
      { category: 'World-Class Healthcare Facilities', landmark: 'Sundaram Medical Foundation', distance: '7 km' },
      { category: 'World-Class Healthcare Facilities', landmark: 'Sri Ramachandra Hospital', distance: '6 km' },
      { category: 'World-Class Healthcare Facilities', landmark: 'Frontier Lifeline Hospital', distance: '5.5 km' },
      { category: 'Shopping, Dining & Entertainment Hubs', landmark: 'VR Chennai Mall', distance: '8 km' },
      { category: 'Shopping, Dining & Entertainment Hubs', landmark: 'Ampa Skywalk Mall', distance: '9 km' },
      { category: 'Shopping, Dining & Entertainment Hubs', landmark: 'Chandra Metro Mall', distance: '6 km' },
      { category: 'Shopping, Dining & Entertainment Hubs', landmark: 'Forum Vijaya Mall', distance: '10 km' },
      { category: 'Shopping, Dining & Entertainment Hubs', landmark: 'Anna Nagar 2nd Avenue Shopping District', distance: '4 km' },
      { category: 'Shopping, Dining & Entertainment Hubs', landmark: 'Fine-dining restaurants, cafés, and multiplexes within a short drive.', distance: '' },
      { category: 'IT & Business Hub Connectivity', landmark: 'Ambattur Industrial Estate', distance: '6 km' },
      { category: 'IT & Business Hub Connectivity', landmark: 'DLF IT Park, Porur', distance: '12 km' },
      { category: 'IT & Business Hub Connectivity', landmark: 'Olympia Tech Park, Guindy', distance: '14 km' },
      { category: 'IT & Business Hub Connectivity', landmark: 'Tidel Park & OMR IT Corridor', distance: '20 km' },
      { category: 'IT & Business Hub Connectivity', landmark: 'OneHub IT SEZ, Poonamallee', distance: '10 km' },
      { category: 'Recreational Spaces & Parks', landmark: 'Anna Nagar Tower Park', distance: '5 km' },
      { category: 'Recreational Spaces & Parks', landmark: 'Mogappair Park', distance: '2 km' },
      { category: 'Recreational Spaces & Parks', landmark: 'Thiruvika Park', distance: '6 km' },
    ],
    faqs: [
      {
        question: 'What is the price range of Brigade Xanadu?',
        answer: 'The price range of Brigade Xanadu is 69.0 Lacs.',
      },
      {
        question: 'What is the size or area range of Brigade Xanadu?',
        answer: 'The size range of Brigade Xanadu ranges between 1190 to 2580 Sq.Ft',
      },
      {
        question: 'Where is Brigade Xanadu located?',
        answer: 'The site address of Brigade Xanadu is Brigade Xanadu, Mogappair West, Chennai Bypass, Chennai, Tamil Nadu, India.',
      },
      {
        question: 'What is the construction status of Brigade Xanadu?',
        answer: 'The status of Brigade Xanadu is Under Construction .',
      },
      {
        question: 'Which Govt. body has approved the plans of Brigade Xanadu?',
        answer: 'The Brigade Xanadu project is approved by CMDA.',
      },
    ],
    customSections: [],
    cardImage: IMAGE_URL,
    images: [IMAGE_URL],
    mainImage: IMAGE_URL,
  };

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);

  await signInWithEmailAndPassword(auth, email, password);
  const now = new Date().toISOString();

  await setDoc(doc(db, 'properties', BRIGADE_XANADU.id), {
    ...BRIGADE_XANADU,
    createdAt: now,
    updatedAt: now,
  });

  console.log('Successfully seeded Brigade Xanadu to Firestore:', BRIGADE_XANADU.id);
  process.exit(0);
}

main().catch((err) => {
  console.error('Failed to seed property:', err.message);
  process.exit(1);
});
