/**
 * Seed "Radiance Majestic" property directly into Cloud Firestore with exact data and Cloudinary assets.
 *
 * Usage:
 *   node scripts/seed_radiance_majestic.cjs <adminEmail> <adminPassword>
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

const IMAGE_URL = 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796889818/jqbbumhheaceqfnramth.jpg';
const BUILDER_LOGO_URL = 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796886880/j5hkb7vqghkg0ukymg02.png';

const RADIANCE_MAJESTIC = {
  id: 'radiance-majestic-valasaravakkam-chennai',
  title: 'Radiance Majestic',
  slug: 'radiance-majestic-valasaravakkam-chennai',
  tagline: 'Luxury 2, 2.5, 3 & 4 BHK Apartments in Valasaravakkam, Chennai',
  overviewTitle: 'Radiance Majestic Valasaravakkam Chennai | Luxury 2-4 BHK Apartments',
  builder: 'Radiance',
  builderLogo: BUILDER_LOGO_URL,
  builderDescription:
    'Radiance Majestic is developed by Radiance Realty Developers India Ltd., a renowned real estate developer with a legacy of over 70 years in the construction industry. As part of the NAPC Group, Radiance Realty has established itself as a trusted name in the real estate sector, delivering high-quality residential and commercial projects across major cities like Chennai, Bangalore, Coimbatore, and Hyderabad. Known for its commitment to excellence, innovation, and customer satisfaction, the company specializes in crafting modern, vastu-compliant homes with world-class amenities. With a strong focus on sustainability, Radiance Realty integrates eco-friendly construction practices, energy-efficient designs, and green building concepts to create environmentally responsible developments. Their customer-centric approach ensures transparency, timely project delivery, and high construction quality, making them a preferred choice for homebuyers. Continuously adapting to evolving real estate trends, the company incorporates advanced construction techniques, smart home technologies, and premium lifestyle features, offering luxurious, functional, and well-connected living spaces that cater to the aspirations of modern homeowners.',
  location: 'Valasaravakkam, Chennai',
  city: 'Chennai',
  projectCategory: 'Residential',
  type: 'Apartments',
  propertyType: 'Apartments',
  projectSize: '1490 - 2436 sq-ft',
  price: 20000000,
  priceDisplay: '2Cr.',
  pricePerSqft: '10,700',
  bhk: '2/4 BHK',
  unitSizeDisplay: '1490 - 2436 Sq.ft',
  builtUpArea: 1490,
  carpetArea: 1120,
  status: 'Under Construction',
  possessionStatus: 'Under Construction',
  possessionDate: 'January 2026',
  furnishing: 'Unfurnished',
  facing: 'East',
  floor: 'B + S + 15Floor , S + 8 floor',
  totalFloors: 'B + S + 15Floor , S + 8 floor',
  towers: '2Block',
  towerName: 'Radiance Majestic',
  reraId: 'TNRERA Verified',
  brochureUrl: 'https://www.connectionpoint.in/project_folder/brochure/1763916699Radiance-Majestic-Brochure%20(1).pdf',
  featured: true,
  isFeatured: true,
  active: true,
  isActive: true,
  overview:
    'Radiance Majestic is a premium residential project by Radiance Realty, located in Valasaravakkam, Chennai, offering 234 vastu-compliant apartments in 2, 2.5, 3, and 4 BHK configurations. Designed for luxury and comfort, the project features spacious layouts, contemporary architecture, high-quality fittings, vitrified tile flooring, and elegant interiors. Residents can enjoy a range of modern amenities, including a fully equipped gymnasium, swimming pool, mini theatre, landscaped gardens, and an exclusive clubhouse, ensuring a convenient and relaxed lifestyle. Strategically positioned near Vadapalani, the project provides excellent connectivity to key commercial hubs, educational institutions, healthcare centers, shopping malls, and entertainment zones, making daily commuting effortless. Valasaravakkam is a well-developed locality that balances urban convenience with a serene residential atmosphere. Currently under construction, Radiance Majestic is expected to be ready for possession by January 2026, making it an attractive investment opportunity for those seeking a sophisticated and comfortable lifestyle in Chennai’s thriving real estate market.',
  description:
    'Radiance Majestic is a premium residential project by Radiance Realty, located in Valasaravakkam, Chennai, offering 234 vastu-compliant apartments in 2, 2.5, 3, and 4 BHK configurations.',
  amenities: [
    'Garden',
    'Reserve Parking',
    'Visitor Parking',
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
    'Water Treatment Plant',
    'Sewage Plant',
    'Indoor Games',
    'Water Drainage',
    'Water Supply Network',
    'Power Supply',
  ],
  quickDistances: [
    { label: 'Bus Stand', distance: '1 Km' },
    { label: 'Railway Station', distance: '7km' },
    { label: 'Hospital', distance: '1 Km' },
    { label: 'ATM', distance: '1.2km' },
    { label: 'School', distance: '3km' },
  ],
  featuresIntro:
    'Radiance Majestic offers a plethora of amenities designed to enhance the living experience of its residents:',
  features: [
    'Clubhouse: A well-equipped clubhouse for social and recreational activities.',
    'Swimming Pool: A refreshing pool area for relaxation and leisure.',
    'Gymnasium: State-of-the-art fitness center to cater to health enthusiasts.',
    'Children’s Play Area: Safe and fun-filled zones for kids to play and interact.',
    'Landscaped Gardens: Beautifully designed green spaces offering tranquility.',
    'Multipurpose Hall: A versatile space for events and gatherings.',
    'Indoor Games Room: Facilities for various indoor recreational activities.',
    '24/7 Security: Advanced security systems ensuring resident safety.',
  ],
  proximity: [
    {
      category: 'Seamless Connectivity:',
      landmark: 'Proximity to Arcot Road, Chennai Bypass, and other major arterial roads ensures smooth connectivity to the rest of the city.',
      distance: '',
    },
    {
      category: 'Seamless Connectivity:',
      landmark: 'Well-connected to public transport hubs, including bus stations and metro routes, making daily commutes easier.',
      distance: '',
    },
    {
      category: 'Employment Hubs:',
      landmark: 'Close to prominent IT parks and business centers, including DLF IT Park and Olympia Tech Park.',
      distance: '',
    },
    {
      category: 'Employment Hubs:',
      landmark: 'Convenient access to Guindy Industrial Estate and other commercial hubs.',
      distance: '',
    },
    {
      category: 'Educational Institutions:',
      landmark: 'Near reputed schools and colleges, such as:',
      distance: '',
      subItems: [
        'Padma Seshadri Bala Bhavan Senior Secondary School (PSBB)',
        'DAV Matriculation School',
        'Meenakshi College for Women',
      ],
    },
    {
      category: 'Healthcare Facilities:',
      landmark: 'Access to top medical centers like:',
      distance: '',
      subItems: [
        'MIOT International Hospital',
        'Fortis Malar Hospital',
        'Vijaya Hospital',
      ],
    },
    {
      category: 'Retail and Entertainment:',
      landmark: 'Close to shopping malls, supermarkets, and entertainment zones, including Forum Vijaya Mall, Phoenix MarketCity, and VR Mall.',
      distance: '',
    },
    {
      category: 'Retail and Entertainment:',
      landmark: 'Multiplexes, fine dining restaurants, and cafes are within a short distance for leisure activities.',
      distance: '',
    },
    {
      category: 'Green Spaces and Recreation:',
      landmark: 'Nearby parks and recreational spots for residents to unwind and enjoy nature.',
      distance: '',
    },
    {
      category: 'Religious and Cultural Landmarks:',
      landmark: 'Close to temples, churches, and community centers that add to the cultural vibrancy of the locality.',
      distance: '',
    },
  ],
  faqs: [
    {
      question: 'What is Radiance Majestic Valasaravakkam and who is the developer?',
      answer:
        'Radiance Majestic is a premium residential project by Radiance Realty located in Valasaravakkam, Chennai, offering luxury apartments designed for modern living.',
    },
    {
      question: 'What are the floor plans, unit sizes & configurations offered in Radiance Majestic?',
      answer:
        'The project offers spacious 2, 2.5, and 3 BHK apartments with efficient layouts and premium finishes to suit different lifestyle needs.',
    },
    {
      question: 'When is possession expected and what is the current construction status?',
      answer:
        'Radiance Majestic is under active construction with possession expected soon; buyers can check the latest updates directly from the developer.',
    },
    {
      question: 'What amenities and features will Radiance Majestic offer to residents?',
      answer:
        'Residents can enjoy amenities like a swimming pool, gym, clubhouse, landscaped gardens, children’s play area, and 24/7 security.',
    },
    {
      question: 'How far is Radiance Majestic from key locations (schools, hospitals, metro, malls)?',
      answer:
        'Located in Valasaravakkam, it offers excellent connectivity to Porur, Arcot Road, metro stations, reputed schools, hospitals, and shopping malls.',
    },
    {
      question: 'What is the price per sq. ft and total investment required for Radiance Majestic?',
      answer:
        'The price for Radiance Majestic apartments is competitive for its prime location; specific pricing varies by unit size and can be shared on request.',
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
    console.error('Usage: node scripts/seed_radiance_majestic.cjs <adminEmail> <adminPassword>');
    process.exit(1);
  }

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);

  await signInWithEmailAndPassword(auth, email, password);
  const now = new Date().toISOString();

  await setDoc(doc(db, 'properties', RADIANCE_MAJESTIC.id), {
    ...RADIANCE_MAJESTIC,
    createdAt: now,
    updatedAt: now,
  });

  console.log('Successfully seeded Radiance Majestic to Firestore:', RADIANCE_MAJESTIC.id);
  process.exit(0);
}

main().catch((err) => {
  console.error('Failed to seed property:', err.message);
  process.exit(1);
});
