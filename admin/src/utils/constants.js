export const BRAND = {
  name: "Property Gateway Admin",
  siteName: "Property Gateway",
  firmName: "PROPERTY GATEWAY",
  phone: "+91 7598954635",
  phoneDisplay: "+91 75989 54635",
  phoneRaw: "917598954635",
  email: "propertygatewaypro@gmail.com",
  address: "25, Alandur Road, Saidapet, Chennai - 600 015",
  addressFull: "25, Alandur Road, Saidapet, Chennai - 600 015",
  area: "Saidapet, Chennai",
  reraId: "TN/Agent/0117/2026",
  reraDisplay: "TN/Agent/0117/2026 dated 09.04.2026",
  reraDate: "09.04.2026",
  reraFileNo: "TNRERA/AF/0035/2026",
  udyamRegNo: "UDYAM-TN-02-0464324",
  websiteUrl: import.meta.env.VITE_WEBSITE_URL || "https://www.propertygatewaypro.com",
};

export const CHENNAI_LOCATIONS = [
  "Anna Nagar",
  "Chembarambakkam",
  "East Coast Road (ECR)",
  "Guindy",
  "Kelambakkam",
  "Korattur",
  "Kovilambakkam",
  "Madhavaram",
  "Mahindra World City",
  "Manapakkam",
  "Medavakkam",
  "Mogappair",
  "Navalur",
  "Noolambal",
  "Old Mahabalipuram Road (OMR)",
  "Padur",
  "Pallavaram",
  "Perumbakkam",
  "Perungalathur",
  "Perungudi",
  "Porur",
  "Sholinganallur",
  "Singaperumal Koil",
  "Siruseri",
  "Tambaram",
  "Thirumazhisai",
  "Thiruporur",
  "Valasaravakkam",
  "Vanagaram",
  "Velachery"
];

export const PROJECT_CATEGORIES = [
  "Residential",
  "Commercial",
];

export const PROPERTY_TYPES = [
  "Apartments",
  "Apartment",
  "Villa",
  "Luxury Villa",
  "Plot / Land",
  "Commercial Office",
  "Commercial Showroom",
];

export const POSSESSION_STATUSES = [
  "Ready to Move",
  "Under Construction",
  "New Launches",
  "New Launch",
];

export const FURNISHING_OPTIONS = [
  "Unfurnished",
  "Semi-Furnished",
  "Fully Furnished",
];

export const FACING_OPTIONS = [
  "North",
  "East",
  "South",
  "West",
  "North-East",
  "South-East",
];

export const AMENITIES_CATALOG = [
  "Garden",
  "Reserve Parking",
  "Visitor Parking",
  "Swimming Pool",
  "Power Backup",
  "Lift",
  "Security",
  "Gym",
  "Waste Disposal",
  "Parks",
  "24x7 Water",
  "Kids Area",
  "Water Treatment Plant",
  "Sewage Plant",
  "Water Drainage",
  "Water Supply Network",
  "Jogging Track",
  "Basketball Court",
  "Cycling Track",
  "Diary",
  "Blacktop Roads",
  "Concealed Sewer Line",
  "Tennis Court",
  "Party Lawn",
  "Wifi",
  "Health Facilities",
  "Community Room",
  "AV Room",
  "Massage Suits",
  "Indoor Games",
  "Skating Rink",
  "Power Supply",
  "Club",
  "Maintenance Staff",
  "Street Lights",
  "Clubhouse",
  "24/7 Security",
  "Covered Car Parking",
  "EV Charging Station",
  "Children's Play Area",
  "Landscaped Gardens",
  "Jogging Track",
  "CCTV Surveillance",
  "Rooftop Infinity Lounge",
  "Intercom Facility",
  "Rainwater Harvesting",
  "Solar Water Heating",
];

export function formatIndianCurrency(amount) {
  if (!amount || isNaN(amount)) return "Price on Request";
  if (amount >= 10000000) {
    const cr = (amount / 10000000).toFixed(2);
    return `₹${cr.replace(/\.00$/, '')} Cr`;
  }
  if (amount >= 100000) {
    const l = (amount / 100000).toFixed(1);
    return `₹${l.replace(/\.0$/, '')} Lakhs`;
  }
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}
