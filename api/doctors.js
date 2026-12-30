// Vercel Serverless Function — Indian Emergency & Doctor Directory Metadata
// GET /api/doctors?state=Maharashtra

const STATES_SUMMARY = {
  "Delhi NCR": ["AIIMS New Delhi (Govt)", "Indraprastha Apollo Hospitals", "Max Saket", "Fortis Escorts"],
  "Maharashtra": ["KEM Hospital (Govt)", "Kokilaben Ambani Hospital", "Lilavati Hospital", "Sahyadri Pune"],
  "Karnataka": ["Victoria Hospital (Govt)", "Manipal Hospital", "Apollo Bannerghatta", "Narayana Health"],
  "Tamil Nadu": ["Rajiv Gandhi Govt Hospital", "Apollo Greams Rd", "MIOT International", "Kauvery Hospital"],
  "Uttar Pradesh": ["SGPGIMS / KGMU (Govt)", "Medanta Lucknow", "ApolloMedics", "BHU Hospital"],
  "West Bengal": ["SSKM Hospital (Govt)", "Apollo Kolkata", "Manipal Dhakuria", "Fortis Anandapur"],
  "Telangana": ["NIMS Hospital (Govt)", "Yashoda Hospitals", "Apollo Jubilee Hills", "AIG Hospitals"],
  "Gujarat": ["Civil Hospital (Govt)", "Zydus Hospitals", "Apollo Ahmedabad", "CIMS Hospital"],
  "Rajasthan": ["SMS Hospital Jaipur (Govt)", "Fortis Escorts Jaipur", "Eternal Heart", "Manipal Jaipur"],
  "Kerala": ["Medical College (Govt)", "Aster Medcity Kochi", "Amrita Hospital", "KIMS Trivandrum"],
  "Punjab & Chandigarh": ["PGIMER Chandigarh (Govt)", "Fortis Mohali", "Max Mohali", "DMC Ludhiana"],
  "Bihar": ["AIIMS Patna (Govt)", "PMCH Patna", "Paras HMRI", "Jay Prabha Medanta"],
  "Madhya Pradesh": ["AIIMS Bhopal (Govt)", "Bombay Hospital Indore", "Apollo Indore", "Bansal Bhopal"],
  "Odisha": ["AIIMS Bhubaneswar (Govt)", "KIMS Hospital", "Apollo Bhubaneswar", "SCB Cuttack"],
  "Assam & North East": ["AIIMS Guwahati (Govt)", "Apollo Guwahati", "GNRC Hospitals", "Narayana Guwahati"],
  "Haryana": ["PGIMS Rohtak (Govt)", "Park Hospital", "Amrita Faridabad", "Marengo Asia"]
};

export default function handler(req, res) {
  const state = String(req.query?.state || "").trim();
  if (state && STATES_SUMMARY[state]) {
    return res.status(200).json({
      ok: true,
      state,
      emergencyHelpline: "108 / 112",
      hospitals: STATES_SUMMARY[state]
    });
  }
  return res.status(200).json({
    ok: true,
    totalStates: Object.keys(STATES_SUMMARY).length,
    emergencyHelpline: "108 / 112",
    states: Object.keys(STATES_SUMMARY)
  });
}
