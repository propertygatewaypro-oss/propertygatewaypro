/**
 * Seed "Sobha Wisteria" property directly into Cloud Firestore with exact data and Cloudinary assets.
 *
 * Usage:
 *   node scripts/seed_sobha_wisteria.cjs <adminEmail> <adminPassword>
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

const IMAGE_URL = 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796896415/gvigyufhgnfkvrtgrr78.jpg';
const BUILDER_LOGO_URL = 'https://res.cloudinary.com/py5x0ppi/image/upload/f_auto,q_auto/v1796896418/wnkdbsdlsflhp4tfx4hr.png';

const SOBHA_WISTERIA = {
  id: 'sobha-wisteria-navalur-chennai',
  title: 'Sobha Wisteria',
  slug: 'sobha-wisteria-navalur-chennai',
  tagline: 'Luxury 1, 2, 3 & 4 BHK Apartments in Navalur, OMR Chennai',
  overviewTitle: 'Sobha Wisteria Chennai | Luxury 1, 2, 3 & 4 BHK Apartments On OMR',
  builder: 'Sobha',
  builderLogo: BUILDER_LOGO_URL,
  builderDescription:
    'SOBHA Limited is one of India’s most trusted and reputed real estate developers, known for its premium construction quality, engineering excellence, customer-focused approach, and timely delivery. Established in 1995, the company has developed a strong presence across major cities such as Chennai, Bengaluru, Pune, Hyderabad, Kochi, Gurugram, and Mumbai, delivering a wide range of luxury apartments, villas, plotted developments, and integrated townships. Renowned for its backward-integrated business model, SOBHA maintains high quality standards by managing key construction and manufacturing processes in-house. With a strong reputation for transparent business practices, superior design, and refined lifestyle developments, SOBHA continues to be a preferred choice for homebuyers seeking trusted luxury real estate in Chennai and across India.',
  location: 'Navalur, Chennai',
  city: 'Chennai',
  projectCategory: 'Residential',
  type: 'Apartments',
  propertyType: 'Apartments',
  projectSize: '9 Acres',
  price: 8600000,
  priceDisplay: '86 Lakhs* Onwards',
  pricePerSqft: '12999/- Per Sq.ft.',
  bhk: '1/2/3/4 BHK',
  unitSizeDisplay: '665 – 2300 Sq.ft',
  builtUpArea: 665,
  carpetArea: 465,
  status: 'Upcoming',
  possessionStatus: 'Upcoming',
  possessionDate: '2030',
  furnishing: 'Unfurnished',
  facing: 'East',
  floor: '3B + G + 46 Floors',
  totalFloors: '3B + G + 46 Floors',
  towers: '5',
  towerName: '',
  reraId: 'RERA Registration in Progress',
  brochureUrl: '',
  featured: true,
  isFeatured: true,
  active: true,
  isActive: true,
  overview:
    'SOBHA’s upcoming project in Navalur is a luxury residential development in Chennai’s OMR corridor, designed for homebuyers seeking a premium lifestyle with excellent connectivity and scenic coastal appeal. Spread across 9 acres, this high-rise gated community is expected to feature 5 towers with a structure of 3 basement + ground + 46 floors, offering around 600 premium units in 1, 2, 3 & 4 BHK configurations. With its on-road location, sea-facing views, elegant architecture, and modern lifestyle planning, the project is ideal for professionals, families, and investors looking for a prestigious address near Chennai’s thriving IT hub. Priced at an expected ₹14,000 to ₹15,000 per sq. ft., this upcoming SOBHA project in Navalur stands out as a strong choice for those seeking a luxury apartment in Navalur with excellent future value and urban convenience.',
  description:
    'Sobha Wisteria in Navalur is a luxury residential high-rise development on Chennai’s OMR corridor across 9 acres featuring 5 towers (3B + G + 46 Floors).',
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
    'Badminton Court',
    'Sewage Plant',
    'Indoor Games',
    'Skating Rink',
    'Street Lights',
    'Blacktop Roads',
    'Water Drainage',
    'Power Supply',
  ],
  quickDistances: [
    { label: 'Bus Stand', distance: '5 Mins' },
    { label: 'Upcoming Metro Station', distance: '5 Mins' },
    { label: 'Hospital', distance: '10 Mins' },
    { label: 'ATM', distance: '2 Mins' },
    { label: 'School', distance: '10 Mins' },
  ],
  featuresIntro: '',
  features: [
    'Prime On-Road Location offering excellent accessibility and daily convenience',
    'Sea-Facing Premium Residences with scenic views and better ventilation',
    'Luxury High-Rise Development with 3 Basement + Ground + 46 Floors',
    'Landmark Residential Community designed to redefine the Navalur skyline',
    'Spread Across 9 Acres with a spacious and well-planned layout',
    '5 Premium Residential Towers with modern architectural elevation',
    'Approximately 600 Residential Units planned within the development',
    '1, 2, 3 & 4 BHK Apartment Configurations to suit varied homebuyer needs',
    'Strategically Located in Navalur, OMR, close to major IT and business hubs',
    'Designed for Premium Urban Living with a focus on comfort and lifestyle',
    'Ideal for End-Use and Investment due to location and brand value',
    'Expected Premium Pricing of around ₹14,000 – ₹15,000 per sq.ft',
    'Strong Brand Backing by SOBHA Limited, known for quality construction',
    'Excellent Future Appreciation Potential in Chennai’s fast-growing corridor',
    'Suitable for Professionals, Families, NRIs, and Long-Term Investors',
  ],
  proximity: [
    { landmark: 'Strategically located on Old Mahabalipuram Road (OMR), Chennai’s prime IT and residential corridor', distance: '' },
    { landmark: 'Excellent connectivity to major IT hubs like Sholinganallur, Siruseri SIPCOT, Perungudi, Thoraipakkam, and Taramani', distance: '' },
    { landmark: 'Easy access to East Coast Road (ECR) and Chennai’s scenic coastal belt', distance: '' },
    { landmark: 'Well-connected to major business parks and tech campuses, making it ideal for working professionals', distance: '' },
    { landmark: 'Close to reputed schools and educational institutions, suitable for families with children', distance: '' },
    { landmark: 'Good access to colleges and higher education campuses along the OMR stretch', distance: '' },
    { landmark: 'Surrounded by hospitals, clinics, and healthcare centers for everyday medical convenience', distance: '' },
    { landmark: 'Nearby supermarkets, malls, restaurants, and entertainment zones for a comfortable lifestyle', distance: '' },
    { landmark: 'Fast-growing residential and commercial neighborhood with strong infrastructure development', distance: '' },
    { landmark: 'High potential for property appreciation and rental demand due to its prime location and connectivity', distance: '' },
  ],
  floorPlans: [
    { unitType: '1 BHK + 1 Toilet', saleableArea: '665 Sq.ft', carpetArea: '465.5 Sq.ft.', price: '86 Lacs*' },
    { unitType: '2 BHK + 2 Toilet', saleableArea: '1150 sq.ft', carpetArea: '805 sq.ft', price: '1.4 Cr*' },
    { unitType: '3 BHK + 2T + Washbasin', saleableArea: '1550 Sq.ft', carpetArea: '1,085 Sq.ft', price: '2 Cr*' },
    { unitType: '3 BHK + 3T + Powder room', saleableArea: '1850 Sq.ft.', carpetArea: '1,295 Sq.ft', price: '2.40 Cr*' },
    { unitType: '4 BHK + 4 Toilet + Powder room + Pooja room', saleableArea: '2300 Sq.ft', carpetArea: '1,610 Sq.ft', price: '2.98 Cr*' },
  ],
  faqs: [
    {
      question: 'Where is SOBHA Wisteria located?',
      answer:
        'SOBHA WISTERIA is located in the Siruseri–Navalur area along Old Mahabalipuram Road (OMR), Chennai, offering connectivity to major IT hubs, educational institutions, shopping centers, and other essential facilities.',
    },
    {
      question: 'What are the apartment configurations available at SOBHA Wisteria?',
      answer:
        'The project offers reported configurations of 1 BHK, 2 BHK, 3 BHK, and 4 BHK apartments, with approximate sizes ranging from 665 sq. ft. to 2,300 sq. ft.',
    },
    {
      question: 'Has SOBHA Wisteria received RERA approval?',
      answer:
        'Available project information indicates that RERA registration is in progress. Buyers should verify the latest registration status directly through the Tamil Nadu RERA portal before making any booking or payment.',
    },
    {
      question: 'When is the expected possession date of SOBHA Wisteria?',
      answer:
        'The expected possession year is reported as 2030. Buyers should verify the final completion timeline and approved project details with the developer and the applicable RERA records.',
    },
    {
      question: 'What amenities are available at SOBHA Wisteria?',
      answer:
        'The development is planned as a premium residential community. Buyers should refer to the official project brochure for the confirmed list of amenities, recreational facilities, landscaped spaces, and clubhouse provisions.',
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
    console.error('Usage: node scripts/seed_sobha_wisteria.cjs <adminEmail> <adminPassword>');
    process.exit(1);
  }

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);

  await signInWithEmailAndPassword(auth, email, password);
  const now = new Date().toISOString();

  await setDoc(doc(db, 'properties', SOBHA_WISTERIA.id), {
    ...SOBHA_WISTERIA,
    createdAt: now,
    updatedAt: now,
  });

  console.log('Successfully seeded Sobha Wisteria to Firestore:', SOBHA_WISTERIA.id);
  process.exit(0);
}

main().catch((err) => {
  console.error('Failed to seed property:', err.message);
  process.exit(1);
});
