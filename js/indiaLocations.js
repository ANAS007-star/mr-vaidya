// MR. VAIDYA — Indian States, Cities, Hospitals & Offline Nearest-City GPS Mapper
// Zero-API offline dataset covering 16 Indian States/UTs and 40+ cities.

window.INDIA_LOCATIONS = {
  "Delhi NCR": {
    cities: ["New Delhi", "Gurugram", "Noida", "Ghaziabad", "Faridabad"],
    lat: 28.6139, lng: 77.2090,
    hospitals: [
      { name: "AIIMS New Delhi (Govt)", type: "govt", fee: "₹10–₹50", dist: 2.1, emer: true },
      { name: "Indraprastha Apollo Hospitals", type: "private", fee: "₹1,200", dist: 3.4, emer: true },
      { name: "Max Super Speciality Hospital, Saket", type: "private", fee: "₹1,100", dist: 4.2, emer: true },
      { name: "Fortis Escorts Heart Institute", type: "private", fee: "₹1,300", dist: 4.8, emer: true },
      { name: "Medanta The Medicity, Gurugram", type: "private", fee: "₹1,400", dist: 6.5, emer: true },
      { name: "Safdarjung / City Clinic OPD", type: "govt", fee: "₹20–₹200", dist: 2.7, emer: false }
    ]
  },
  "Maharashtra": {
    cities: ["Mumbai", "Pune", "Nagpur", "Thane", "Nashik"],
    lat: 19.0760, lng: 72.8777,
    hospitals: [
      { name: "KEM Hospital / Govt Medical College", type: "govt", fee: "₹20–₹100", dist: 1.9, emer: true },
      { name: "Kokilaben Dhirubhai Ambani Hospital", type: "private", fee: "₹1,500", dist: 2.8, emer: true },
      { name: "Lilavati Hospital & Research Centre", type: "private", fee: "₹1,400", dist: 3.5, emer: true },
      { name: "Sahyadri / Ruby Hall Clinic, Pune", type: "private", fee: "₹900", dist: 4.6, emer: true },
      { name: "Nanavati Max Super Speciality", type: "private", fee: "₹1,200", dist: 5.1, emer: true },
      { name: "Hinduja Healthcare Surgical", type: "private", fee: "₹1,100", dist: 6.0, emer: false }
    ]
  },
  "Karnataka": {
    cities: ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi"],
    lat: 12.9716, lng: 77.5946,
    hospitals: [
      { name: "Victoria Hospital / BMCRI (Govt)", type: "govt", fee: "₹20–₹100", dist: 2.0, emer: true },
      { name: "Manipal Hospital, Old Airport Rd", type: "private", fee: "₹1,000", dist: 2.9, emer: true },
      { name: "Apollo Hospitals, Bannerghatta", type: "private", fee: "₹950", dist: 3.8, emer: true },
      { name: "Narayana Health City", type: "private", fee: "₹800", dist: 5.2, emer: true },
      { name: "Aster CMI Hospital", type: "private", fee: "₹900", dist: 4.4, emer: true },
      { name: "St. John's Medical College Hospital", type: "govt", fee: "₹150–₹400", dist: 3.1, emer: false }
    ]
  },
  "Tamil Nadu": {
    cities: ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli"],
    lat: 13.0827, lng: 80.2707,
    hospitals: [
      { name: "Rajiv Gandhi Govt General Hospital", type: "govt", fee: "₹10–₹50", dist: 1.7, emer: true },
      { name: "Apollo Hospitals, Greams Road", type: "private", fee: "₹1,000", dist: 2.6, emer: true },
      { name: "MIOT International", type: "private", fee: "₹900", dist: 4.1, emer: true },
      { name: "CMC Vellore / Regional Clinic", type: "govt", fee: "₹150–₹450", dist: 3.3, emer: true },
      { name: "Kauvery Hospital", type: "private", fee: "₹850", dist: 3.9, emer: true },
      { name: "MGM Healthcare", type: "private", fee: "₹950", dist: 5.0, emer: false }
    ]
  },
  "Uttar Pradesh": {
    cities: ["Lucknow", "Kanpur", "Varanasi", "Agra", "Prayagraj"],
    lat: 26.8467, lng: 80.9462,
    hospitals: [
      { name: "SGPGIMS / KGMU Hospital (Govt)", type: "govt", fee: "₹20–₹100", dist: 2.2, emer: true },
      { name: "Medanta Hospital, Lucknow", type: "private", fee: "₹900", dist: 3.4, emer: true },
      { name: "ApolloMedics Super Speciality", type: "private", fee: "₹850", dist: 4.0, emer: true },
      { name: "Max / Regency Hospital", type: "private", fee: "₹750", dist: 4.9, emer: true },
      { name: "BHU Sir Sunderlal Hospital", type: "govt", fee: "₹20–₹120", dist: 2.8, emer: true },
      { name: "Sahara Care Specialist Clinic", type: "private", fee: "₹600", dist: 5.5, emer: false }
    ]
  },
  "West Bengal": {
    cities: ["Kolkata", "Siliguri", "Durgapur", "Howrah"],
    lat: 22.5726, lng: 88.3639,
    hospitals: [
      { name: "SSKM / IPGMER Hospital (Govt)", type: "govt", fee: "₹10–₹50", dist: 1.8, emer: true },
      { name: "Apollo Multispeciality, Kolkata", type: "private", fee: "₹1,000", dist: 3.2, emer: true },
      { name: "AMRI / Manipal Hospitals Dhakuria", type: "private", fee: "₹900", dist: 3.7, emer: true },
      { name: "Fortis Hospital Anandapur", type: "private", fee: "₹950", dist: 4.8, emer: true },
      { name: "RN Tagore International Institute", type: "private", fee: "₹800", dist: 5.4, emer: true },
      { name: "CMRI Healthcare Centre", type: "private", fee: "₹750", dist: 4.1, emer: false }
    ]
  },
  "Telangana": {
    cities: ["Hyderabad", "Warangal", "Secunderabad", "Nizamabad"],
    lat: 17.3850, lng: 78.4867,
    hospitals: [
      { name: "NIMS / Osmania General Hospital", type: "govt", fee: "₹20–₹100", dist: 2.0, emer: true },
      { name: "Yashoda Hospitals, Somajiguda", type: "private", fee: "₹850", dist: 2.9, emer: true },
      { name: "Apollo Hospitals, Jubilee Hills", type: "private", fee: "₹1,000", dist: 3.8, emer: true },
      { name: "AIG Hospitals, Gachibowli", type: "private", fee: "₹950", dist: 5.1, emer: true },
      { name: "KIMS Hospitals, Secunderabad", type: "private", fee: "₹800", dist: 4.3, emer: true },
      { name: "Care Hospitals Banjara Hills", type: "private", fee: "₹750", dist: 3.5, emer: false }
    ]
  },
  "Gujarat": {
    cities: ["Ahmedabad", "Surat", "Vadodara", "Rajkot"],
    lat: 23.0225, lng: 72.5714,
    hospitals: [
      { name: "Civil Hospital / BJ Medical (Govt)", type: "govt", fee: "₹10–₹50", dist: 1.9, emer: true },
      { name: "Zydus Hospitals, Ahmedabad", type: "private", fee: "₹800", dist: 3.0, emer: true },
      { name: "Apollo Hospitals International", type: "private", fee: "₹900", dist: 4.2, emer: true },
      { name: "CIMS / Marengo Care Hospital", type: "private", fee: "₹850", dist: 3.7, emer: true },
      { name: "Sterling Hospital", type: "private", fee: "₹700", dist: 4.9, emer: true },
      { name: "Shalby Multi-Specialty", type: "private", fee: "₹750", dist: 5.3, emer: false }
    ]
  },
  "Rajasthan": {
    cities: ["Jaipur", "Jodhpur", "Udaipur", "Kota"],
    lat: 26.9124, lng: 75.7873,
    hospitals: [
      { name: "SMS Medical College Hospital (Govt)", type: "govt", fee: "₹10–₹50", dist: 1.6, emer: true },
      { name: "Fortis Escorts Hospital, Jaipur", type: "private", fee: "₹850", dist: 3.3, emer: true },
      { name: "Eternal Heart & Multispeciality", type: "private", fee: "₹900", dist: 4.1, emer: true },
      { name: "Manipal Hospital, Jaipur", type: "private", fee: "₹750", dist: 4.7, emer: true },
      { name: "Santokba Durlabhji Memorial", type: "govt", fee: "₹250–₹450", dist: 2.8, emer: true },
      { name: "Narayana Multispeciality", type: "private", fee: "₹700", dist: 5.6, emer: false }
    ]
  },
  "Kerala": {
    cities: ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur"],
    lat: 9.9312, lng: 76.2673,
    hospitals: [
      { name: "Medical College Hospital (Govt)", type: "govt", fee: "₹10–₹50", dist: 2.1, emer: true },
      { name: "Aster Medcity, Kochi", type: "private", fee: "₹800", dist: 3.2, emer: true },
      { name: "Amrita Hospital (AIMS)", type: "private", fee: "₹700", dist: 4.0, emer: true },
      { name: "KIMS Health, Trivandrum", type: "private", fee: "₹750", dist: 4.6, emer: true },
      { name: "Rajagiri Hospital", type: "private", fee: "₹650", dist: 3.7, emer: true },
      { name: "Lisie Hospital", type: "govt", fee: "₹200–₹400", dist: 2.9, emer: false }
    ]
  },
  "Punjab & Chandigarh": {
    cities: ["Chandigarh", "Ludhiana", "Amritsar", "Jalandhar"],
    lat: 30.7333, lng: 76.7794,
    hospitals: [
      { name: "PGIMER Chandigarh (Govt)", type: "govt", fee: "₹10–₹50", dist: 2.2, emer: true },
      { name: "Fortis Hospital, Mohali", type: "private", fee: "₹900", dist: 3.6, emer: true },
      { name: "Max Super Speciality, Mohali", type: "private", fee: "₹850", dist: 4.4, emer: true },
      { name: "DMC & Hero DMC Heart Institute", type: "private", fee: "₹700", dist: 5.0, emer: true },
      { name: "GMCH Sector 32 (Govt)", type: "govt", fee: "₹20–₹100", dist: 2.9, emer: true },
      { name: "Ivy Hospital Specialist Care", type: "private", fee: "₹650", dist: 4.1, emer: false }
    ]
  },
  "Bihar": {
    cities: ["Patna", "Gaya", "Muzaffarpur", "Bhagalpur"],
    lat: 25.5941, lng: 85.1376,
    hospitals: [
      { name: "AIIMS Patna (Govt)", type: "govt", fee: "₹10–₹50", dist: 2.4, emer: true },
      { name: "PMCH Medical College Hospital", type: "govt", fee: "₹10–₹50", dist: 1.9, emer: true },
      { name: "Paras HMRI Hospital", type: "private", fee: "₹750", dist: 3.3, emer: true },
      { name: "Jay Prabha Medanta, Patna", type: "private", fee: "₹850", dist: 4.0, emer: true },
      { name: "Ruban Memorial Hospital", type: "private", fee: "₹700", dist: 4.8, emer: true },
      { name: "Ford Hospital & Clinic", type: "private", fee: "₹600", dist: 5.2, emer: false }
    ]
  },
  "Madhya Pradesh": {
    cities: ["Indore", "Bhopal", "Gwalior", "Jabalpur"],
    lat: 22.7196, lng: 75.8577,
    hospitals: [
      { name: "AIIMS Bhopal / MY Hospital (Govt)", type: "govt", fee: "₹10–₹50", dist: 2.1, emer: true },
      { name: "Bombay Hospital, Indore", type: "private", fee: "₹800", dist: 3.2, emer: true },
      { name: "CHL / Care Hospitals", type: "private", fee: "₹750", dist: 3.8, emer: true },
      { name: "Apollo Hospitals, Indore", type: "private", fee: "₹850", dist: 4.5, emer: true },
      { name: "Bansal Hospital, Bhopal", type: "private", fee: "₹700", dist: 4.9, emer: true },
      { name: "Choithram Hospital", type: "govt", fee: "₹200–₹400", dist: 2.9, emer: false }
    ]
  },
  "Odisha": {
    cities: ["Bhubaneswar", "Cuttack", "Rourkela", "Puri"],
    lat: 20.2961, lng: 85.8245,
    hospitals: [
      { name: "AIIMS Bhubaneswar (Govt)", type: "govt", fee: "₹10–₹50", dist: 2.3, emer: true },
      { name: "KIMS Medical College Hospital", type: "private", fee: "₹650", dist: 3.1, emer: true },
      { name: "Apollo Hospitals, Bhubaneswar", type: "private", fee: "₹850", dist: 3.9, emer: true },
      { name: "AMRI / Manipal Bhubaneswar", type: "private", fee: "₹800", dist: 4.6, emer: true },
      { name: "SCB Medical College, Cuttack", type: "govt", fee: "₹10–₹50", dist: 3.4, emer: true },
      { name: "SUM Ultimate Medicare", type: "private", fee: "₹700", dist: 5.1, emer: false }
    ]
  },
  "Assam & North East": {
    cities: ["Guwahati", "Silchar", "Dibrugarh", "Shillong"],
    lat: 26.1445, lng: 91.7362,
    hospitals: [
      { name: "AIIMS Guwahati / GMCH (Govt)", type: "govt", fee: "₹10–₹50", dist: 2.2, emer: true },
      { name: "Apollo Hospitals, Guwahati", type: "private", fee: "₹800", dist: 3.3, emer: true },
      { name: "GNRC Hospitals", type: "private", fee: "₹650", dist: 3.9, emer: true },
      { name: "Nemcare Super Speciality", type: "private", fee: "₹700", dist: 4.4, emer: true },
      { name: "Narayana Superspeciality Hospital", type: "private", fee: "₹750", dist: 5.1, emer: true },
      { name: "Excelcare Clinic", type: "private", fee: "₹600", dist: 4.7, emer: false }
    ]
  },
  "Haryana": {
    cities: ["Panipat", "Karnal", "Panchkula", "Rohtak", "Hisar"],
    lat: 29.0588, lng: 76.0856,
    hospitals: [
      { name: "PGIMS Rohtak / Civil Hospital (Govt)", type: "govt", fee: "₹10–₹50", dist: 2.0, emer: true },
      { name: "Park Hospital / Super Speciality", type: "private", fee: "₹650", dist: 3.2, emer: true },
      { name: "Amrita Hospital, Faridabad", type: "private", fee: "₹900", dist: 4.3, emer: true },
      { name: "Alchemist / Paras Hospital", type: "private", fee: "₹800", dist: 4.8, emer: true },
      { name: "Marengo Asia Hospitals", type: "private", fee: "₹850", dist: 5.2, emer: true },
      { name: "Regional Specialty OPD", type: "govt", fee: "₹100–₹300", dist: 2.8, emer: false }
    ]
  }
};

window.INDIAN_DOCTOR_NAMES = [
  { initials: "AM", name: "Dr. Arvind Menon", exp: "16 yrs", rating: "4.9", next: "Today, 5:00 PM", langs: "Hindi, English" },
  { initials: "PS", name: "Dr. Priya Sharma", exp: "12 yrs", rating: "4.9", next: "Today, 6:30 PM", langs: "Hindi, English" },
  { initials: "RK", name: "Dr. Rajesh Kulkarni", exp: "19 yrs", rating: "4.8", next: "Tomorrow, 10:00 AM", langs: "Hindi, English, Marathi" },
  { initials: "SN", name: "Dr. Sneha Nair", exp: "11 yrs", rating: "4.8", next: "Today, 4:00 PM", langs: "English, Hindi, Malayalam" },
  { initials: "VS", name: "Dr. Vikram Singh", exp: "14 yrs", rating: "4.7", next: "Tomorrow, 11:30 AM", langs: "Hindi, English, Punjabi" },
  { initials: "AD", name: "Dr. Ananya Deshmukh", exp: "9 yrs", rating: "4.8", next: "Online · In 20 mins", langs: "Hindi, English" }
];

window.findNearestIndianState = function (lat, lng) {
  let best = "Delhi NCR";
  let bestDist = Infinity;
  for (const [stateName, info] of Object.entries(INDIA_LOCATIONS)) {
    const d = Math.hypot(lat - info.lat, lng - info.lng);
    if (d < bestDist) {
      bestDist = d;
      best = stateName;
    }
  }
  return best;
};
