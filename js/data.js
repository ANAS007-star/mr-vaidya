// MediVision 3D — Structured Clinical Knowledge Base (Educational Prototype)
// Contains 6 comprehensive conditions across Orthopedic, Cardiac, Spine/Nerve,
// Respiratory, Metabolic, and Digestive systems.

const BODY_REGIONS = [
  { id: "snoring", emoji: "😴", name: "Snoring / Throat / Sleep", desc: "Snoring, sleep apnea, blocked nose" },
  { id: "headache", emoji: "🧠", name: "Head / Migraine", desc: "Headache, dizziness, eye strain" },
  { id: "skin", emoji: "🧴", name: "Skin / Hair / Allergy", desc: "Rash, acne, itching, hair fall" },
  { id: "eye", emoji: "👁️", name: "Eyes / Vision", desc: "Redness, dryness, blur, strain" },
  { id: "ear", emoji: "👂", name: "Ear / Hearing", desc: "Earache, wax, ringing, blocked" },
  { id: "tooth", emoji: "🦷", name: "Tooth / Dental", desc: "Toothache, cavity, gum bleed" },
  { id: "kidney", emoji: "💧", name: "Kidney / Urine", desc: "Stones, UTI, burning, side pain" },
  { id: "liver", emoji: "🫀", name: "Liver / Jaundice", desc: "Fatty liver, SGPT, right belly" },
  { id: "thyroid", emoji: "🦋", name: "Thyroid / Neck", desc: "TSH, fatigue, neck swelling" },
  { id: "knee", emoji: "🦵", name: "Knee / Joints", desc: "Pain, swelling, stiffness, clicking" },
  { id: "heart", emoji: "❤️", name: "Heart / Chest", desc: "Tightness, palpitations, cholesterol" },
  { id: "spine", emoji: "🦴", name: "Lower Back / Spine", desc: "Sciatica, slipped disc, numbness" },
  { id: "lungs", emoji: "🫁", name: "Lungs / Breathing", desc: "Cough, fever, wheeze, congestion" },
  { id: "pancreas", emoji: "🩸", name: "Metabolic / Sugar", desc: "Fatigue, thirst, HbA1c, insulin" },
  { id: "stomach", emoji: "🔥", name: "Stomach / Digestion", desc: "Acidity, heartburn, reflux, bloat" }
];

const SAMPLE_CASES = [
  {
    id: "pcos_demo",
    label: "👩‍⚕️ Period / PCOS & Cramps",
    text: "I have irregular missed periods, heavy lower-belly cramps, acne, and tiredness for the past 3 months.",
    duration: "3-6 months",
    severity: 5,
    age: 24,
    sex: "Female"
  },
  {
    id: "snoring",
    label: "😴 Snoring & Blocked Nose",
    text: "I have loud snoring while sleeping, wake up with a dry throat, mild nasal blockage, and feel tired in the morning.",
    duration: "1-3 months",
    severity: 4,
    age: 38,
    sex: "Male"
  },
  {
    id: "headache",
    label: "🧠 Migraine & Head Pain",
    text: "Throbbing pain on one side of my head and temples with sensitivity to bright screens, mild neck stiffness, and fatigue.",
    duration: "1-2 weeks",
    severity: 5,
    age: 29,
    sex: "Female"
  },
  {
    id: "knee",
    label: "🦵 Knee Pain & Grinding",
    text: "I have aching pain and stiffness in my right knee especially when climbing stairs or standing up after sitting. It feels mildly swollen by evening and makes a grinding/clicking sound for the past 3 months.",
    duration: "3-6 months",
    severity: 7,
    age: 48,
    sex: "Female"
  },
  {
    id: "heart",
    label: "🫀 Chest Tightness on Stairs",
    text: "I get pressure and mild tightness in the center of my chest when walking uphill or climbing stairs quickly, along with shortness of breath and fatigue. Rest relieves it in 5 minutes.",
    duration: "1-3 months",
    severity: 7,
    age: 54,
    sex: "Male"
  },
  {
    id: "spine",
    label: "🦴 Slipped Disc & Sciatica",
    text: "Sharp lower back pain shooting down my left buttock and thigh with occasional tingling and numbness in my calf after lifting a heavy box two weeks ago.",
    duration: "1-2 weeks",
    severity: 8,
    age: 39,
    sex: "Male"
  },
  {
    id: "lungs",
    label: "🫁 Fever, Cough & Congestion",
    text: "Persistent wet cough with yellowish phlegm, fever around 101.8°F, chills, chest heaviness, and shortness of breath when talking for the last 4 days.",
    duration: "1-3 days",
    severity: 7,
    age: 34,
    sex: "Female"
  },
  {
    id: "pancreas",
    label: "🩸 Fatigue, Thirst & Sugar",
    text: "Constant tiredness after meals, excessive thirst, waking up 3 times at night to urinate, slow healing of a small foot scratch, and occasional blurred vision.",
    duration: "Over 6 months",
    severity: 6,
    age: 46,
    sex: "Male"
  },
  {
    id: "stomach",
    label: "🔥 Acid Reflux & Heartburn",
    text: "Burning sensation rising from my stomach to my chest and throat after spicy dinners or lying down, sour taste in the mouth, bloating, and frequent burping.",
    duration: "1-3 months",
    severity: 5,
    age: 32,
    sex: "Female"
  }
];

const CONDITIONS = {
  knee: {
    id: "knee",
    title: "Knee Osteoarthritis (Grade II–III Cartilage Wear)",
    shortName: "Knee Osteoarthritis",
    system: "Musculoskeletal / Joint",
    severityLabel: "Moderate — Manageable Early",
    severityClass: "severity-mod",
    urgency: "Schedule orthopedic review within 1–2 weeks",
    specialty: "Orthopedic Specialist & Sports Physiotherapist",
    triageNote: "Your symptoms suggest mechanical joint-space wear (cartilage thinning or meniscus irritation) with low-grade inflammation. Weight-bearing imaging plus inflammatory blood markers help rule out gout or rheumatoid arthritis.",
    keywords: ["knee", "knee pain", "osteoarthritis", "cartilage", "arthritis", "meniscus", "stairs pain", "grinding knee", "clicking knee", "patella", "joint pain", "stiff knee"],
    modelTitle: "3D Right Knee Joint — Articular Cartilage & Meniscus Cutaway",
    summary: "Cross-analysis points to Grade II–III Knee Osteoarthritis where the smooth hyaline cartilage cushioning the femur and tibia has thinned, increasing bone-on-bone friction, mild osteophyte (bone spur) lipping, and reactive synovial fluid swelling.",
    differential: [
      { name: "Knee Osteoarthritis (Grade II–III)", score: 84, note: "Matches joint-space narrowing, morning stiffness <30 min, and crepitus." },
      { name: "Degenerative Meniscus Tear", score: 42, note: "Possible co-existing wear; confirm via Knee MRI soft-tissue view." },
      { name: "Patellofemoral Pain Syndrome", score: 24, note: "Anterior kneecap tracking stress common with stair pain." },
      { name: "Gout / Inflammatory Arthritis", score: 11, note: "Less likely based on normal uric acid & mildly elevated CRP." }
    ],
    tests: [
      {
        id: "knee_xray",
        name: "Knee Weight-Bearing X-Ray (AP & Lateral)",
        category: "Imaging / X-Ray",
        priority: "Essential",
        why: "Measures medial joint-space narrowing, bone spur (osteophyte) formation, and alignment under body weight.",
        sampleFile: "Right_Knee_XRay_AP_Lat.pdf",
        sampleType: "Imaging",
        biomarkers: [
          { name: "Medial Joint Space Width", value: "2.3 mm", num: 2.3, max: 6, pinPct: 82, ref: "> 4.0 mm", status: "abnormal", note: "Moderate narrowing consistent with Grade II–III OA." },
          { name: "Osteophytes (Bone Spurs)", value: "Small Marginal", num: null, pinPct: 70, ref: "None", status: "borderline", note: "Early bony lipping visible on medial tibial plateau." },
          { name: "Subchondral Sclerosis", value: "Mild Present", num: null, pinPct: 68, ref: "Absent", status: "borderline", note: "Bone hardening from higher compressive load." }
        ],
        findingNote: "Standing X-ray clearly shows asymmetric medial compartment narrowing without fracture or dislocation."
      },
      {
        id: "knee_blood",
        name: "Inflammation Blood Panel (CBC, ESR, CRP)",
        category: "Blood Report",
        priority: "Essential",
        why: "Differentiates mechanical wear (mild CRP) from autoimmune rheumatoid arthritis or bacterial joint infection.",
        sampleFile: "CBC_ESR_CRP_LabReport.pdf",
        sampleType: "Blood Panel",
        biomarkers: [
          { name: "C-Reactive Protein (CRP)", value: "8.4 mg/L", pinPct: 67, ref: "< 5.0 mg/L", status: "borderline", note: "Low-grade synovial inflammation." },
          { name: "ESR (Sedimentation Rate)", value: "24 mm/hr", pinPct: 62, ref: "0–20 mm/hr", status: "borderline", note: "Mildly elevated reactive marker." },
          { name: "Serum Uric Acid", value: "5.2 mg/dL", pinPct: 38, ref: "3.5–7.0 mg/dL", status: "normal", note: "Makes gout crystal arthritis unlikely." },
          { name: "WBC Count", value: "6.8 ×10³/µL", pinPct: 40, ref: "4.5–11.0 ×10³/µL", status: "normal", note: "No systemic infection detected." }
        ],
        findingNote: "Mildly raised CRP/ESR with normal uric acid and WBC strongly favors mechanical osteoarthritis over gout or infection."
      },
      {
        id: "knee_vitd",
        name: "Vitamin D (25-OH) & Calcium Profile",
        category: "Blood Report",
        priority: "Recommended",
        why: "Low Vitamin D weakens subchondral bone remodeling and amplifies musculoskeletal pain sensitivity.",
        sampleFile: "VitaminD_Calcium_Panel.pdf",
        sampleType: "Blood Panel",
        biomarkers: [
          { name: "25-OH Vitamin D", value: "18 ng/mL", pinPct: 84, ref: "30–100 ng/mL", status: "high", note: "Deficient — contributes to bone/muscle soreness." },
          { name: "Serum Calcium", value: "9.2 mg/dL", pinPct: 42, ref: "8.6–10.2 mg/dL", status: "normal", note: "Within healthy range." }
        ],
        findingNote: "Correcting Vitamin D deficiency often improves joint comfort and muscle strength within 8–12 weeks."
      },
      {
        id: "knee_mri",
        name: "Knee MRI (T2 Cartilage & Meniscus)",
        category: "Imaging / MRI",
        priority: "Recommended",
        why: "Visualizes soft cartilage thickness, meniscus tears, ligaments (ACL/MCL), and hidden bone marrow edema.",
        sampleFile: "Knee_MRI_SoftTissue_Report.pdf",
        sampleType: "Imaging",
        biomarkers: [
          { name: "Articular Cartilage Grade", value: "Grade II–III Wear", pinPct: 79, ref: "Intact (Grade 0)", status: "abnormal", note: "Partial-thickness fissuring (~55% depth) on medial femoral condyle." },
          { name: "Medial Meniscus", value: "Mild Fraying", pinPct: 63, ref: "Intact", status: "borderline", note: "No full-thickness displaced bucket-handle tear." },
          { name: "Joint Effusion (Fluid)", value: "Mild Swelling", pinPct: 65, ref: "Trace / None", status: "borderline", note: "Reactive synovial fluid buildup explaining evening tightness." }
        ],
        findingNote: "Intact ACL/PCL ligaments are reassuring; conservative rehab & joint offloading remain first-line treatment."
      },
      {
        id: "knee_rf",
        name: "Rheumatoid Factor (RF) & Anti-CCP",
        category: "Blood Report",
        priority: "Optional",
        why: "Rules out autoimmune rheumatoid arthritis if morning stiffness lasts over 30–60 minutes or affects both hands.",
        sampleFile: "Autoimmune_RF_AntiCCP.pdf",
        sampleType: "Blood Panel",
        biomarkers: [
          { name: "Rheumatoid Factor (RF)", value: "7 IU/mL", pinPct: 24, ref: "< 14 IU/mL", status: "normal", note: "Negative." },
          { name: "Anti-CCP Antibody", value: "4 U/mL", pinPct: 20, ref: "< 20 U/mL", status: "normal", note: "Negative." }
        ],
        findingNote: "Negative autoimmune screen supports targeted physical therapy and mechanical care."
      }
    ],
    mechanismSteps: [
      { title: "Micro-Wear of Smooth Cartilage", desc: "Repeated load and weak quadriceps support thin the glassy cyan cartilage layer cushioning the thighbone (femur) and shinbone (tibia)." },
      { title: "Loss of Shock Absorption", desc: "As the meniscus frays and joint space shrinks from 4+ mm to ~2.3 mm, contact stress concentrates sharply on the inner knee." },
      { title: "Inflammatory Fluid & Bone Spurs", desc: "Friction irritates the joint lining (synovium), releasing extra fluid (swelling) while bone edges grow tiny defensive spurs (osteophytes)." },
      { title: "Pain & Clicking Sensation", desc: "Rough surfaces glide unevenly during stairs and squats, triggering stiffness, aching, and audible grinding (crepitus)." }
    ],
    progressionStages: [
      { upto: 25, label: "Stage 0: Healthy Knee Joint", badge: "Healthy Baseline", caption: "Thick, glossy blue-cyan articular cartilage absorbs shock effortlessly with smooth gliding and ample 4.5 mm joint space." },
      { upto: 50, label: "Stage 1: Early Softening & Micro-Cracks", badge: "Early Wear", caption: "Cartilage surface loses smoothness and begins thinning slightly. Mild aching appears only after prolonged walking or deep squats." },
      { upto: 78, label: "Stage 2–3: Current Finding (Narrowing & Inflammation)", badge: "Current Finding", caption: "Medial cartilage thins visibly, joint space narrows, synovial fluid swells the capsule, and tiny bone spurs form along the rim." },
      { upto: 100, label: "Stage 4: Untreated Severe Risk", badge: "Untreated Risk", caption: "Near-complete cartilage loss causes bone-on-bone grinding, pronounced spurs, and chronic swelling — preventable with early rehab & offloading." }
    ],
    hotspots: [
      { id: "femur", label: "Femoral Condyle", text: "Rounded lower end of the thighbone that presses directly onto the cartilage cushion during walking." },
      { id: "cartilage", label: "Articular Cartilage", text: "Normally 3–5 mm slick shock-absorber pad. Currently thinned to ~2.3 mm on the medial side." },
      { id: "meniscus", label: "Medial Meniscus", text: "C-shaped rubbery wedge distributing load; shows mild age/load-related fraying." },
      { id: "synovium", label: "Synovial Swelling", text: "Excess inflammatory fluid trapped inside the joint capsule causes stiffness after sitting." }
    ],
    medicines: [
      {
        name: "Topical Diclofenac Gel 1%–2%",
        category: "OTC / Topical NSAID",
        rx: "OTC",
        purpose: "Targets knee inflammation directly at the skin/joint level with much lower stomach or kidney side effects than oral pills.",
        dosage: "Apply a thin 2–4 g strip gently over front/sides of knee, 3–4× daily for short flares (confirm with doctor).",
        caution: "Avoid applying on broken skin, under tight heating pads, or combining with oral NSAIDs without medical advice."
      },
      {
        name: "Acetaminophen (Paracetamol) 500 mg",
        category: "Pain Relief (Analgesic)",
        rx: "OTC",
        purpose: "First-line mild-to-moderate pain control, especially useful before physiotherapy or bedtime.",
        dosage: "500–650 mg as needed (max strictly within physician-approved daily limit, generally well under 3,000 mg/24h).",
        caution: "Avoid alcohol; check hidden paracetamol in cold/flu remedies to protect the liver."
      },
      {
        name: "Vitamin D3 (Cholecalciferol)",
        category: "Deficiency Correction",
        rx: "OTC / Rx Dose",
        purpose: "Addresses your low 18 ng/mL Vitamin D level to support bone strength and reduce diffuse joint ache.",
        dosage: "Loading dose (e.g., weekly high-dose) only as directed by physician, followed by maintenance 1,000–2,000 IU daily.",
        caution: "Recheck 25-OH Vitamin D blood level after 10–12 weeks to avoid over-supplementation."
      },
      {
        name: "Oral NSAID (e.g., Ibuprofen / Celecoxib)",
        category: "Anti-Inflammatory",
        rx: "Rx Preferred",
        purpose: "Short-term control of acute swelling flares when topical gels aren’t sufficient.",
        dosage: "Lowest effective dose for the shortest duration, always taken after a meal.",
        caution: "Avoid if you have gastric ulcers, chronic kidney disease, heart failure, or uncontrolled hypertension."
      }
    ],
    doctors: [
      { initials: "AM", name: "Dr. Arvind Menon", specialty: "Orthopedic Surgeon (Knee & Joint)", hospital: "Apollo Bone & Joint Institute", exp: "16 yrs", rating: "4.9", fee: "$45 / ₹900", next: "Today, 5:00 PM" },
      { initials: "SR", name: "Dr. Sonia Rao", specialty: "Sports & Spine Physiotherapist", hospital: "FlexCare Mobility Studio", exp: "11 yrs", rating: "4.8", fee: "$30 / ₹700", next: "Tomorrow, 10:00 AM" },
      { initials: "NK", name: "Dr. Nikhil Kapoor", specialty: "Rheumatologist", hospital: "Metro Clinical Center", exp: "14 yrs", rating: "4.8", fee: "$40 / ₹850", next: "Thu, 2:30 PM" }
    ],
    diet: {
      summary: "An anti-inflammatory Mediterranean-style diet reduces synovial cytokines (CRP), strengthens bone matrix, and eases load on the knee via healthy weight balance.",
      hydration: "Target 2.5–3.0 liters of water daily — synovial fluid is mostly water and keeps cartilage lubricated. Pair mornings with warm turmeric-ginger water.",
      meals: [
        { time: "08:00 AM", tag: "Breakfast", title: "Rolled Oats, Walnuts, Chia & Berries", desc: "High in omega-3 ALA, fiber, and anthocyanins that lower joint inflammation markers." },
        { time: "11:00 AM", tag: "Mid-Morning", title: "1 Bowl Papaya or Orange + Green Tea", desc: "Vitamin C fuels collagen synthesis for remaining cartilage and meniscus tissue." },
        { time: "01:30 PM", tag: "Lunch", title: "Grilled Salmon / Paneer + Quinoa + Spinach", desc: "Rich in omega-3 fatty acids, calcium, magnesium, and lean muscle-building protein." },
        { time: "05:00 PM", tag: "Evening Snack", title: "Roasted Almonds & Warm Turmeric Milk (Golden Milk)", desc: "Curcumin paired with a pinch of black pepper naturally supports anti-inflammatory relief." },
        { time: "08:00 PM", tag: "Dinner", title: "Lentil Soup (Dal) + Steamed Broccoli + Millet Roti", desc: "Light anti-inflammatory dinner with sulforaphane (broccoli) and bone-supportive minerals." }
      ],
      eat: [
        "Fatty fish (salmon, sardines, mackerel) or flax/chia/walnuts",
        "Extra-virgin olive oil & cold-pressed avocado oil",
        "Turmeric (with black pepper), ginger & garlic",
        "Broccoli, spinach, kale & colorful berries",
        "Protein-rich legumes, eggs, Greek yogurt / curd"
      ],
      avoid: [
        "Refined sugars, pastries & sweetened soft drinks",
        "Deep-fried snacks & trans fats (increase CRP)",
        "Excessive red/processed meats",
        "Refined white flour & excess sodium (worsens swelling)",
        "Alcohol excess (interferes with pain meds & bone repair)"
      ]
    },
    precautions: {
      dos: [
        "Strengthen quadriceps & glutes daily with low-impact exercises (straight-leg raises, mini wall sits, cycling).",
        "Use a supportive cushioned shoe even indoors on hard tile/marble floors.",
        "Apply ice for 15 min after activity swelling; use gentle warmth before morning mobility.",
        "Maintain healthy body weight — every 1 kg lost removes ~4 kg of force from the knee per step.",
        "Take the handrail and lead with your stronger leg when going upstairs."
      ],
      donts: [
        "Avoid deep squats, kneeling on hard floors, or sitting cross-legged for prolonged periods.",
        "Do not run/jump on concrete during an active swelling flare.",
        "Avoid wearing completely flat hard sandals or high heels over 1.5 inches.",
        "Do not ignore pain that steadily worsens over 48 hours after a workout."
      ],
      redFlags: [
        "Knee becomes hot, bright red, throbbing with fever (possible septic joint)",
        "Sudden locking where the leg cannot straighten or bend",
        "Severe calf swelling, warmth, or redness (possible DVT blood clot)",
        "Inability to bear any weight after a sudden twist or pop"
      ]
    },
    products: [
      {
        category: "Hinged / Compression Knee Support Brace",
        purpose: "Stabilizes the joint during walking/stairs, reduces medial wobble, and gives proprioceptive relief.",
        tip: "Measure thigh circumference 15 cm above the kneecap before picking a size; breathable neoprene-free knits prevent rash.",
        brands: [
          { brand: "Bauerfeind", model: "GenuTrain Active Knee Support", rating: "4.9 ★", price: "₹4,999–₹6,500", top: true, why: "Medical-grade German knit with viscoelastic patella ring — gold standard comfort & compression (available via Amazon India & specialty clinics).", tags: ["Breathable Knit", "Clinic Favorite", "Washable"] },
          { brand: "DonJoy", model: "Reaction Web / Drytex Hinged", rating: "4.7 ★", price: "₹3,800–₹4,900", top: false, why: "Superior shock-absorbing web design ideal for stair pain & meniscus sensitivity.", tags: ["Shock Web", "Adjustable", "Stair Support"] },
          { brand: "Tynor / Vissco", model: "Neoprene Hinged Knee Cap", rating: "4.5 ★", price: "₹750–₹1,450", top: false, why: "Trusted Indian orthopedic staple recommended by doctors across AIIMS, Apollo & local clinics.", tags: ["Budget Pick", "Side Hinges", "Easy Wrap"] }
        ]
      },
      {
        category: "Shock-Absorbing Footwear & Arch Insoles",
        purpose: "Reduces vertical impact force traveling from heel strike straight up into the medial knee.",
        tip: "Look for a rocker-style midsole, firm heel counter, and removable insole.",
        brands: [
          { brand: "ASICS", model: "Gel-Kayano / Gel-Nimbus Series", rating: "4.8 ★", price: "₹11,999–₹15,999", top: true, why: "Exceptional heel gel damping & stability guidance for walking on hard Indian pavements.", tags: ["Heel Gel", "Stability", "Walking"] },
          { brand: "HOKA", model: "Bondi / Clifton Cushioned", rating: "4.8 ★", price: "₹10,500–₹14,999", top: false, why: "Plush stack height + smooth rocker geometry minimizes knee flexion stress.", tags: ["Max Cushion", "Rocker Sole", "Light"] },
          { brand: "Superfeet", model: "All-Purpose Support Insoles", rating: "4.6 ★", price: "₹1,400–₹3,800", top: false, why: "Structured heel cup realigns ankle-knee tracking inside everyday walking shoes.", tags: ["Arch Support", "Durable", "Trim-to-fit"] }
        ]
      },
      {
        category: "Evidence-Backed Joint & Anti-Inflammatory Supplements",
        purpose: "Supports comfort and addresses nutritional gaps (Vitamin D3 + Omega-3 EPA/DHA).",
        tip: "Choose third-party tested brands (USP, NSF, or Informed-Choice) — supplement purity varies widely.",
        brands: [
          { brand: "Thorne / Nordic Naturals", model: "Ultimate Omega (EPA+DHA)", rating: "4.9 ★", price: "₹1,699–₹2,999", top: true, why: "Purified triglyceride-form fish oil with verified potency for inflammation balance.", tags: ["Third-Party Tested", "High EPA", "No Fish Burps"] },
          { brand: "Nature Made", model: "Vitamin D3 2000 IU (USP)", rating: "4.7 ★", price: "₹299–₹599", top: false, why: "Widely trusted affordable Vitamin D3 softgels (or doctor-prescribed weekly sachets) available at Indian pharmacies.", tags: ["USP Verified", "Value Pick", "Softgel"] },
          { brand: "HealthKart / Carbamide Forte", model: "Curcumin + Piperine + Omega", rating: "4.4 ★", price: "₹499–₹899", top: false, why: "Popular Indian standardized turmeric-black pepper blend for daily antioxidant support.", tags: ["Bioavailable", "Vegetarian", "Daily Blend"] }
        ]
      }
    ]
  },

  heart: {
    id: "heart",
    title: "Coronary Artery Narrowing (Suspected Stable Angina / Atherosclerosis)",
    shortName: "Coronary Artery Narrowing",
    system: "Cardiovascular / Heart",
    severityLabel: "High Priority — Prompt Cardiology Review",
    severityClass: "severity-high",
    urgency: "Consult a Cardiologist within 24–72 hours (ER immediately if pain at rest)",
    specialty: "Interventional / Preventive Cardiologist",
    triageNote: "Exertional chest tightness relieved by rest requires urgent evaluation to rule out coronary plaque narrowing. ECG, cardiac troponin, lipid panel, and echo/CT angiogram form the essential safety workup.",
    keywords: ["heart", "chest", "tightness", "angina", "pressure", "cardiac", "palpitation", "cholesterol", "ldl", "bp", "blood pressure", "left arm", "artery", "plaque", "coronary", "breath on stairs", "ecg", "exertion"],
    modelTitle: "3D Heart & Coronary Artery — Lipid Plaque Flow Cutaway",
    summary: "Findings indicate partial narrowing (~55–65%) of a main coronary artery from lipid-rich atherosclerotic plaque, limiting oxygen-rich blood surge to the heart muscle during climbing or brisk exertion.",
    differential: [
      { name: "Stable Angina (Coronary Plaque Narrowing)", score: 78, note: "Classic exertional chest pressure eased by 5 min rest + high LDL." },
      { name: "Uncontrolled Hypertension Strain", score: 45, note: "Increases cardiac oxygen demand during activity." },
      { name: "GERD / Esophageal Spasm", score: 26, note: "Can mimic chest tightness; rule out cardiac cause FIRST." },
      { name: "Anxiety / Microvascular Spasm", score: 18, note: "Possible contributor if coronary angiogram appears clear." }
    ],
    tests: [
      {
        id: "heart_ecg",
        name: "12-Lead Electrocardiogram (ECG / EKG)",
        category: "Cardiac Trace",
        priority: "Essential",
        why: "Checks heart rhythm, electrical strain, ST-segment changes, or prior silent ischemia within minutes.",
        sampleFile: "ECG_12Lead_Resting_Trace.pdf",
        sampleType: "Imaging",
        biomarkers: [
          { name: "Resting Heart Rate", value: "78 bpm", pinPct: 44, ref: "60–100 bpm", status: "normal", note: "Regular sinus rhythm." },
          { name: "ST-Segment / T-Wave", value: "Mild Flattening (V4–V6)", pinPct: 72, ref: "Isoelectric", status: "borderline", note: "Subtle lateral repolarization strain; warrants stress test." },
          { name: "QTc Interval", value: "418 ms", pinPct: 41, ref: "< 450 ms", status: "normal", note: "Safe conduction interval." }
        ],
        findingNote: "No acute heart-attack ST elevation, but subtle lateral T-wave flattening justifies stress echo or CT angiogram."
      },
      {
        id: "heart_lipid",
        name: "Complete Lipid Profile (LDL, HDL, ApoB, Triglycerides)",
        category: "Blood Report",
        priority: "Essential",
        why: "LDL cholesterol particles drive plaque growth inside coronary artery walls.",
        sampleFile: "Fasting_Lipid_Profile_Lab.pdf",
        sampleType: "Blood Panel",
        biomarkers: [
          { name: "LDL ('Bad') Cholesterol", value: "162 mg/dL", pinPct: 86, ref: "< 100 mg/dL", status: "high", note: "Elevated atherogenic particle load." },
          { name: "HDL ('Good') Cholesterol", value: "36 mg/dL", pinPct: 74, ref: "> 40 mg/dL", status: "borderline", note: "Low protective reverse cholesterol transport." },
          { name: "Triglycerides", value: "194 mg/dL", pinPct: 71, ref: "< 150 mg/dL", status: "borderline", note: "Mildly high — responsive to diet & exercise." }
        ],
        findingNote: "High LDL paired with low HDL accelerates plaque accumulation over years."
      },
      {
        id: "heart_trop",
        name: "High-Sensitivity Troponin I (hs-cTnI)",
        category: "Blood Report",
        priority: "Essential",
        why: "Rules out active heart muscle injury (heart attack / ACS) with high accuracy.",
        sampleFile: "Cardiac_Troponin_hsCRP.pdf",
        sampleType: "Blood Panel",
        biomarkers: [
          { name: "hs-Troponin I", value: "6 ng/L", pinPct: 28, ref: "< 19 ng/L", status: "normal", note: "No acute myocardial necrosis detected at rest." },
          { name: "hs-CRP (Vascular Inflam.)", value: "3.4 mg/L", pinPct: 76, ref: "< 1.0 mg/L (Low)", status: "high", note: "Elevated arterial wall inflammatory risk." }
        ],
        findingNote: "Normal Troponin reassures against active acute infarction, while high hs-CRP highlights plaque inflammation."
      },
      {
        id: "heart_ct",
        name: "CT Coronary Angiography / Calcium Score",
        category: "Imaging / CT Scan",
        priority: "Recommended",
        why: "Non-invasively maps coronary arteries in 3D to quantify exact plaque narrowing and calcification.",
        sampleFile: "CT_Coronary_Angio_Summary.pdf",
        sampleType: "Imaging",
        biomarkers: [
          { name: "LAD Artery Stenosis", value: "~55–60% Narrowing", pinPct: 80, ref: "< 20% Patent", status: "abnormal", note: "Moderate focal soft/mixed plaque in proximal LAD." },
          { name: "Agatston Calcium Score", value: "118 AU", pinPct: 74, ref: "0 (Zero)", status: "borderline", note: "Moderate calcified plaque burden for age." }
        ],
        findingNote: "Non-obstructive-to-moderate focal narrowing warrants aggressive medical prevention and cardiology guidance."
      },
      {
        id: "heart_cxr",
        name: "Chest X-Ray (PA View) & HbA1c",
        category: "Imaging & Blood",
        priority: "Optional",
        why: "Checks heart silhouette size, lung fluid, and hidden diabetes risk.",
        sampleFile: "Chest_XRay_HbA1c_Screen.pdf",
        sampleType: "Imaging",
        biomarkers: [
          { name: "Cardiothoracic Ratio", value: "0.48", pinPct: 46, ref: "< 0.50", status: "normal", note: "Normal heart size, clear lung fields." },
          { name: "HbA1c (3-mo Sugar)", value: "5.9%", pinPct: 64, ref: "< 5.7%", status: "borderline", note: "Early pre-diabetic range contributing to vascular risk." }
        ],
        findingNote: "Early prediabetes + LDL elevation amplifies plaque progression — both respond strongly to lifestyle + medical therapy."
      }
    ],
    mechanismSteps: [
      { title: "Inner Lining Stress", desc: "High blood pressure, smoking, sugar spikes, or inflammation gently irritate the smooth endothelial wall of the coronary artery." },
      { title: "LDL Plaque Deposit", desc: "Excess LDL cholesterol slips beneath the lining and oxidizes, triggering immune cells to form a sticky yellow-amber fatty plaque." },
      { title: "Channel Narrowing", desc: "As the plaque grows inward, the artery opening shrinks (~55–60%), squeezing blood cells faster with turbulence." },
      { title: "Exertional Oxygen Gap", desc: "At rest, blood still passes. During stairs or stress, the heart pumps harder and demands more oxygen — causing tight chest pressure until rest restores balance." }
    ],
    progressionStages: [
      { upto: 25, label: "Stage 0: Clear Coronary Flow", badge: "Healthy Artery", caption: "Wide, elastic coronary vessel lets bright oxygen-rich red blood cells glide freely even during vigorous exercise." },
      { upto: 50, label: "Stage 1: Fatty Streak Formation", badge: "Early Plaque", caption: "Subtle yellow lipid droplets begin lining one side of the inner arterial wall without blocking resting flow." },
      { upto: 78, label: "Stage 2: Current Finding (~58% Narrowing)", badge: "Current Finding", caption: "Focal atherosclerotic plaque constricts the vessel lumen, creating turbulent flow and exertional chest tightness." },
      { upto: 100, label: "Stage 3: Untreated High-Risk Occlusion", badge: "Critical Risk", caption: "Severe stenosis or unstable plaque rupture can abruptly block flow (heart attack). Early statin/lifestyle care stabilizes plaque strongly." }
    ],
    hotspots: [
      { id: "myocardium", label: "Left Ventricle Muscle", text: "Main pumping chamber that needs a continuous oxygen supply through the coronary arteries." },
      { id: "plaque", label: "Lipid Plaque Core", text: "Accumulated oxidized LDL cholesterol + fibrous cap narrowing the artery wall inward." },
      { id: "lumen", label: "Narrowed Blood Lumen", text: "Turbulent red blood cell stream squeezed down to ~42% of original cross-section." },
      { id: "aorta", label: "Aortic Root", text: "Delivers pressurized freshly oxygenated blood from the heart to the coronary branches." }
    ],
    medicines: [
      {
        name: "Statins (e.g., Atorvastatin / Rosuvastatin)",
        category: "Lipid Lowering & Plaque Stabilizer",
        rx: "Rx Required",
        purpose: "Dramatically lowers LDL cholesterol and actively stabilizes soft fatty plaque so it is far less likely to rupture.",
        dosage: "Cardiologist-determined nightly dose (e.g., low-to-high intensity based on target LDL <55–70 mg/dL).",
        caution: "Report unexplained severe muscle aches; periodic liver panel check advised."
      },
      {
        name: "Low-Dose Aspirin (75–81 mg)",
        category: "Antiplatelet Therapy",
        rx: "Rx Directed",
        purpose: "Keeps platelets less sticky to reduce clot formation over narrowed plaques when prescribed for established CAD.",
        dosage: "Strictly ONLY if directed by your cardiologist after bleeding-risk review.",
        caution: "Do not self-start daily aspirin due to stomach bleeding risk."
      },
      {
        name: "Beta-Blocker (e.g., Metoprolol / Bisoprolol)",
        category: "Heart Rate & Oxygen Demand Control",
        rx: "Rx Required",
        purpose: "Slows peak heart rate during exertion so the heart needs less oxygen and angina episodes drop sharply.",
        dosage: "Titrated gently by physician to target resting pulse ~55–65 bpm.",
        caution: "Never stop abruptly; monitor for dizziness, low pulse, or wheezing in asthma."
      },
      {
        name: "Sublingual Nitroglycerin (Emergency Relief)",
        category: "Vasodilator (As-Needed)",
        rx: "Rx Required",
        purpose: "Rapidly relaxes coronary arteries within 1–3 minutes during an unexpected angina chest tightness episode.",
        dosage: "Only as instructed by cardiologist; call emergency services if pain lasts >5 min or repeats.",
        caution: "Never combine with PDE-5 inhibitors (e.g., sildenafil/tadalafil) — dangerous blood-pressure drop."
      }
    ],
    doctors: [
      { initials: "VK", name: "Dr. Vikram Kulkarni", specialty: "Senior Interventional Cardiologist", hospital: "HeartVascular Centre of Excellence", exp: "19 yrs", rating: "4.9", fee: "$65 / ₹1,500", next: "Today, 3:00 PM" },
      { initials: "ER", name: "Dr. Elena Rostova", specialty: "Preventive Cardiologist & Lipid Specialist", hospital: "PulseCare Cardiac Clinic", exp: "13 yrs", rating: "4.9", fee: "$55 / ₹1,200", next: "Tomorrow, 11:30 AM" },
      { initials: "PS", name: "Dr. Priya Sundaram", specialty: "Clinical Cardiac Dietitian", hospital: "CardioWell Rehab", exp: "9 yrs", rating: "4.8", fee: "$32 / ₹750", next: "Tomorrow, 4:00 PM" }
    ],
    diet: {
      summary: "DASH + Mediterranean cardioprotective nutrition lowers LDL cholesterol, reduces arterial inflammation, and keeps blood pressure gentle on the heart.",
      hydration: "Aim for 2.0–2.5 L fluids daily (adjust strictly if your cardiologist advises fluid restriction). Keep sodium under 1,500–2,000 mg/day.",
      meals: [
        { time: "07:30 AM", tag: "Breakfast", title: "Steel-Cut Oats + Ground Flaxseed + Apple", desc: "Soluble beta-glucan fiber binds LDL cholesterol in the gut and sweeps it out." },
        { time: "10:30 AM", tag: "Mid-Morning", title: "Handful of Unsalted Walnuts & Pomegranate", desc: "Polyphenols support nitric oxide release to keep arteries relaxed." },
        { time: "01:00 PM", tag: "Lunch", title: "Baked Fish / Chickpea Bowl + Olive Oil Salad", desc: "Plant sterols, lean protein, and omega-3s directly improve triglyceride & HDL ratio." },
        { time: "04:30 PM", tag: "Evening Snack", title: "Green Tea + Roasted Makhana / Carrot Sticks", desc: "Zero trans-fat snack supporting steady afternoon energy without blood sugar spikes." },
        { time: "07:30 PM", tag: "Dinner", title: "Steamed Veggies + Whole Grain Khichdi / Quinoa", desc: "Low-sodium, light early dinner minimizes nocturnal blood pressure spikes." }
      ],
      eat: [
        "Oats, barley, beans, lentils (soluble fiber)",
        "Walnuts, almonds, flaxseed, fatty fish",
        "Extra-virgin olive oil (replacing butter/ghee)",
        "Leafy greens, beets, tomatoes & berries",
        "Garlic, hibiscus tea & unsweetened green tea"
      ],
      avoid: [
        "Trans fats, bakery puff pastries & fried street food",
        "High-sodium pickles, chips, instant noodles & processed sauces",
        "Heavy saturated fats (fatty red meat, excess butter, palm oil)",
        "Sugary beverages & excessive refined carbs",
        "Smoking, vaping & secondhand smoke exposure"
      ]
    },
    precautions: {
      dos: [
        "Track resting blood pressure and pulse twice daily in a home log before your cardiology visit.",
        "Limit exertion temporarily until cleared by a cardiologist; prefer gentle flat-ground strolls only if symptom-free.",
        "Keep sleep consistent (7–8 hours) and practice slow 4-7-8 breathing to reduce stress hormones.",
        "Carry a printed list of medications, ECG copy, and emergency contact details."
      ],
      donts: [
        "Do NOT attempt heavy lifting, sprinting, HIIT, or intense stair climbing before medical clearance.",
        "Never ignore chest tightness as 'just gas' — rule out heart causes promptly.",
        "Avoid heavy late-night meals right before bed or stepping out suddenly into extreme cold air.",
        "Stop smoking/nicotine completely — it rapidly constricts coronary arteries."
      ],
      redFlags: [
        "Crushing chest pain lasting longer than 5 minutes at rest",
        "Pain radiating to left arm, jaw, neck, or upper back",
        "Cold sweats, sudden nausea, dizziness, or fainting",
        "Severe sudden breathlessness even while sitting upright"
      ]
    },
    products: [
      {
        category: "Upper-Arm Automatic Blood Pressure Monitor",
        purpose: "Clinical-grade home BP & irregular heartbeat tracking to share with your cardiologist.",
        tip: "Always pick an upper-arm cuff (more accurate than wrist cuffs) with clinically validated certification (AAMI/ESH).",
        brands: [
          { brand: "Omron", model: "Platinum / HEM-7156T Bluetooth", rating: "4.9 ★", price: "₹2,499–₹4,200", top: true, why: "India's #1 cardiologist-recommended validated upper-arm monitor with 360° cuff & app sync.", tags: ["Clinically Validated", "App Sync", "Dual User"] },
          { brand: "Withings", model: "BPM Connect Wi-Fi Monitor", rating: "4.7 ★", price: "₹8,999–₹10,999", top: false, why: "Sleek portable all-in-one cuff that automatically syncs color-coded charts to doctors.", tags: ["Wi-Fi Sync", "Rechargeable", "Travel Ready"] },
          { brand: "Beurer / Dr. Morepen", model: "BM 28 / BP-02 Automatic", rating: "4.5 ★", price: "₹1,299–₹1,999", top: false, why: "Affordable Indian household monitor with arrhythmia detection and clear LCD digits.", tags: ["Budget Pick", "Memory Log", "Easy Read"] }
        ]
      },
      {
        category: "Smart ECG & SpO2 Health Watch",
        purpose: "Captures on-demand single-lead rhythm strips if you feel palpitations or fluttering.",
        tip: "Note: single-lead watches detect AFib/rate well but do NOT rule out a heart attack — never delay ER care.",
        brands: [
          { brand: "Apple", model: "Apple Watch Series 10 / Ultra", rating: "4.9 ★", price: "₹39,900+", top: true, why: "FDA-cleared ECG strip exportable directly as PDF for cardiologist review + irregular rhythm alerts.", tags: ["FDA-Cleared ECG", "PDF Export", "Fall Detect"] },
          { brand: "AliveCor", model: "KardiaMobile 6L Pocket ECG", rating: "4.8 ★", price: "₹11,999", top: false, why: "Medical-grade 6-lead pocket sensor giving far richer waveforms than wristwatches.", tags: ["6-Lead View", "Ultra Portable", "No Watch Needed"] },
          { brand: "Garmin / Fitbit", model: "Venu 3 / Charge 6", rating: "4.6 ★", price: "₹14,999–₹34,999", top: false, why: "Multi-day battery life with continuous resting HR trend tracking and ECG app.", tags: ["Long Battery", "Sleep + HRV", "Android/iOS"] }
        ]
      },
      {
        category: "Heart-Healthy Cold-Pressed Oils & Soluble Fiber",
        purpose: "Daily pantry upgrades to support healthy LDL cholesterol naturally alongside medical therapy.",
        tip: "Buy Extra-Virgin Olive Oil in dark glass bottles with a recent harvest date.",
        brands: [
          { brand: "California Olive Ranch / Borges", model: "Extra-Virgin Olive Oil", rating: "4.8 ★", price: "₹899–₹1,499", top: true, why: "Rich in monounsaturated oleic acid & polyphenols for salad dressings and light tadka.", tags: ["Cold Pressed", "Dark Bottle", "Low Acidity"] },
          { brand: "Quaker / Bob's Red Mill", model: "Whole Steel-Cut Oats", rating: "4.8 ★", price: "₹240–₹499", top: false, why: "Unprocessed whole oats maximize beta-glucan fiber known to trim LDL cholesterol.", tags: ["Heart Mark", "High Fiber", "Whole Grain"] },
          { brand: "Organic India / Now Foods", model: "Whole Psyllium Husk", rating: "4.6 ★", price: "₹299–₹550", top: false, why: "5–10 g daily Isabgol (psyllium husk) soluble fiber clinically shown to reduce LDL absorption.", tags: ["Pure Husk", "Gut + Heart", "Unflavored"] }
        ]
      }
    ]
  },

  spine: {
    id: "spine",
    title: "Lumbar Disc Herniation (L4–L5 Slipped Disc with Sciatica)",
    shortName: "Lumbar Disc Herniation",
    system: "Spine / Nerve",
    severityLabel: "Moderate-High — Nerve Compression",
    severityClass: "severity-mod",
    urgency: "Spine / Neuro-Orthopedic consult within 3–7 days",
    specialty: "Spine Specialist & Neuro-Physiotherapist",
    triageNote: "Shooting pain from lower back down one leg with tingling indicates sciatic nerve-root irritation, most often at L4–L5 or L5–S1. Lumbar MRI confirms disc bulge depth and exact nerve pinch.",
    keywords: ["back", "lower back", "spine", "sciatica", "slipped disc", "herniated", "lumbar", "numbness", "tingling", "shooting", "buttock", "lifting", "bending", "nerve", "disc", "l4", "l5", "tailbone", "neck pain"],
    modelTitle: "3D Lumbar Spine (L4–L5) — Disc Bulge & Sciatic Nerve Root",
    summary: "Imaging and symptoms indicate a posterolateral L4–L5 intervertebral disc protrusion pressing gently against the left exiting sciatic nerve root, firing radiating pain, tingling, and calf tightness.",
    differential: [
      { name: "L4–L5 Lumbar Disc Herniation (Sciatica)", score: 86, note: "Classic shooting leg pain + dermatomal tingling after heavy lifting." },
      { name: "Lumbar Muscle Strain / Spasm", score: 34, note: "Usually stays localized in lower back without foot tingling." },
      { name: "Piriformis Syndrome", score: 25, note: "Deep glute muscle pinching sciatic nerve outside the spine." },
      { name: "Spinal Canal Stenosis", score: 14, note: "More common in adults over 60 with bilateral leg heaviness." }
    ],
    tests: [
      {
        id: "spine_mri",
        name: "Lumbar Spine MRI (T2-Weighted)",
        category: "Imaging / MRI",
        priority: "Essential",
        why: "Gold-standard scan revealing soft jelly-like discs, nerve root compression, and exact millimeter bulge.",
        sampleFile: "Lumbar_Spine_MRI_T2.pdf",
        sampleType: "Imaging",
        biomarkers: [
          { name: "L4–L5 Disc Protrusion", value: "5.2 mm Left", pinPct: 81, ref: "0 mm (Flush)", status: "abnormal", note: "Posterolateral bulge mildly indenting left L5 nerve root." },
          { name: "L5–S1 Disc Hydration", value: "Mild Desiccation", pinPct: 62, ref: "Bright Hydrated", status: "borderline", note: "Minor age/load-related drying without severe pinch." },
          { name: "Spinal Canal Space", value: "Preserved", pinPct: 38, ref: "Open", status: "normal", note: "No central cauda equina compression." }
        ],
        findingNote: "Single-level left L4–L5 protrusion explains shooting thigh-to-calf symptoms; ~85% improve without surgery."
      },
      {
        id: "spine_xray",
        name: "Lumbar Spine X-Ray (AP & Lateral)",
        category: "Imaging / X-Ray",
        priority: "Recommended",
        why: "Checks vertebra alignment, curve flattening from spasm, disc height loss, and stress fractures.",
        sampleFile: "LS_Spine_XRay_AP_Lat.pdf",
        sampleType: "Imaging",
        biomarkers: [
          { name: "Lumbar Alignment", value: "Mild Straightening", pinPct: 60, ref: "Normal Lordosis", status: "borderline", note: "Protective muscle spasm straightening the lower curve." },
          { name: "Vertebral Body Integrity", value: "Intact", pinPct: 26, ref: "No Fracture", status: "normal", note: "No slippage (spondylolisthesis) or fracture." }
        ],
        findingNote: "Healthy bony stability with spasm-related curve flattening."
      },
      {
        id: "spine_vit",
        name: "Vitamin B12 & Vitamin D3 Panel",
        category: "Blood Report",
        priority: "Recommended",
        why: "B12 nourishes irritated nerve myelin sheaths; low D weakens spinal bones and deep stabilizer muscles.",
        sampleFile: "Neuro_VitB12_VitD_Report.pdf",
        sampleType: "Blood Panel",
        biomarkers: [
          { name: "Vitamin B12", value: "215 pg/mL", pinPct: 69, ref: "300–900 pg/mL", status: "borderline", note: "Low-normal — can amplify nerve tingling recovery time." },
          { name: "25-OH Vitamin D", value: "21 ng/mL", pinPct: 76, ref: "30–100 ng/mL", status: "abnormal", note: "Insufficient level affecting bone & back muscle resilience." }
        ],
        findingNote: "Optimizing B12 and Vitamin D supports faster nerve recovery alongside physical therapy."
      },
      {
        id: "spine_inflam",
        name: "CBC, ESR & CRP",
        category: "Blood Report",
        priority: "Essential",
        why: "Rules out hidden spinal infection or inflammatory spondylitis causing severe back pain.",
        sampleFile: "Spine_CBC_ESR_CRP.pdf",
        sampleType: "Blood Panel",
        biomarkers: [
          { name: "CRP", value: "4.1 mg/L", pinPct: 48, ref: "< 5.0 mg/L", status: "normal", note: "No systemic inflammatory infection." },
          { name: "ESR", value: "14 mm/hr", pinPct: 39, ref: "0–20 mm/hr", status: "normal", note: "Normal." }
        ],
        findingNote: "Clean inflammatory labs confirm a purely mechanical disc irritation."
      }
    ],
    mechanismSteps: [
      { title: "Outer Ring Micro-Tear", desc: "Bending + twisting under load strains the tough layered outer ring (annulus fibrosus) of the soft L4–L5 shock-absorber disc." },
      { title: "Inner Gel Pushes Backward", desc: "The elastic gel center (nucleus pulposus) bulges outward toward the rear corner where the spinal canal narrows." },
      { title: "Sciatic Nerve Root Contact", desc: "The 5.2 mm bulge presses against the delicate golden exiting nerve root, sparking local chemical inflammation." },
      { title: "Electric Shooting Pain Down Leg", desc: "Irritated nerve fibers mis-fire sharp tingling, ache, or numbness signals along the buttock, thigh, and calf path." }
    ],
    progressionStages: [
      { upto: 25, label: "Stage 0: Healthy Cushioned Disc", badge: "Healthy Spine", caption: "Symmetrical plump disc sits cleanly between L4 and L5 vertebrae, leaving wide room around golden sciatic nerve roots." },
      { upto: 50, label: "Stage 1: Mild Posterior Bulge", badge: "Early Bulge", caption: "Inner gel shifts backward slightly from sitting/lifting strain. Lower back feels tight and stiff." },
      { upto: 78, label: "Stage 2: Current Finding (5.2 mm Herniation)", badge: "Current Finding", caption: "Disc herniates outward and touches the left nerve root, firing pulsing amber sciatic pain impulses downward." },
      { upto: 100, label: "Stage 3: Untreated Severe Compression", badge: "Untreated Risk", caption: "Larger extrusion squeezes the nerve flat, risking progressive foot weakness — prevented via decompression rehab & posture." }
    ],
    hotspots: [
      { id: "vertebra", label: "L4–L5 Vertebral Bodies", text: "Load-bearing spinal bone blocks stacked directly above and below the cushion disc." },
      { id: "disc", label: "Herniated Gel Disc", text: "Soft shock absorber protruding 5.2 mm to the left side into the nerve channel." },
      { id: "nerve", label: "Sciatic Nerve Root", text: "Pinched golden nerve transmitting sharp radiating pain signals into the buttock & leg." },
      { id: "inflammation", label: "Local Nerve Irritation", text: "Chemical swelling amplifies nerve sensitivity even when mechanical pressure is modest." }
    ],
    medicines: [
      {
        name: "Short-Course NSAID (e.g., Naproxen / Etoricoxib)",
        category: "Anti-Inflammatory",
        rx: "Rx Preferred",
        purpose: "Calms chemical inflammation around the pinched nerve root so pain drops enough to start gentle walking.",
        dosage: "Prescribed lowest effective dose after food for 5–10 days (doctor-guided).",
        caution: "Avoid in stomach ulcers, kidney issues, or asthma triggered by NSAIDs."
      },
      {
        name: "Muscle Relaxant (e.g., Thiocolchicoside / Cyclobenzaprine)",
        category: "Spasm Relief",
        rx: "Rx Required",
        purpose: "Releases painful protective back spasms clamping the spine tight.",
        dosage: "Often taken at bedtime for short 5–7 day flare periods.",
        caution: "Can cause drowsiness — avoid driving or operating machinery."
      },
      {
        name: "Methylcobalamin (Vitamin B12 1500 mcg)",
        category: "Nerve Recovery Support",
        rx: "OTC / Rx",
        purpose: "Supports repair of irritated nerve myelin insulation when baseline B12 is low-normal (215 pg/mL).",
        dosage: "Once daily or per physician guidance for 4–8 weeks.",
        caution: "Generally very safe; water-soluble vitamin."
      },
      {
        name: "Neuropathic Modulator (e.g., Pregabalin / Gabapentin)",
        category: "Nerve Pain Control",
        rx: "Rx Only",
        purpose: "Reserved for severe burning/tingling sciatica disrupting sleep when basic analgesics fail.",
        dosage: "Strictly physician-titrated starting low at night.",
        caution: "Do not abruptly stop; may cause mild dizziness or sleepiness."
      }
    ],
    doctors: [
      { initials: "RD", name: "Dr. Rohan Deshmukh", specialty: "Orthopedic Spine Surgeon", hospital: "Apex Spine & Neuro Center", exp: "15 yrs", rating: "4.9", fee: "$55 / ₹1,200", next: "Today, 4:30 PM" },
      { initials: "LC", name: "Dr. Laura Chen", specialty: "McKenzie Spine Physiotherapist", hospital: "AlignBack Rehab Studio", exp: "12 yrs", rating: "4.9", fee: "$38 / ₹850", next: "Tomorrow, 9:30 AM" },
      { initials: "MS", name: "Dr. Mahendra Singh", specialty: "Neurologist", hospital: "City Neuro Institute", exp: "17 yrs", rating: "4.8", fee: "$50 / ₹1,000", next: "Thu, 11:00 AM" }
    ],
    diet: {
      summary: "Focus on disc-hydrating water intake, nerve-nourishing B vitamins, collagen-supporting protein, and low-inflammation greens to speed soft-tissue healing.",
      hydration: "Drink 2.8–3.2 L of water steadily all day — spinal discs rehydrate primarily through fluid diffusion while you sleep!",
      meals: [
        { time: "08:00 AM", tag: "Breakfast", title: "2 Boiled Eggs / Tofu Scramble + Multigrain Toast", desc: "High-quality protein + Vitamin B12 supports nerve sheath repair." },
        { time: "11:00 AM", tag: "Mid-Morning", title: "Kiwi / Citrus Fruit + Pumpkin Seeds", desc: "Vitamin C & magnesium relax tight lumbar muscles naturally." },
        { time: "01:30 PM", tag: "Lunch", title: "Brown Rice + Spinach Dal + Curd (Yogurt)", desc: "Balanced calcium, anti-inflammatory folate, and gut-friendly probiotics." },
        { time: "05:00 PM", tag: "Evening Snack", title: "Walnuts + Chamomile or Ginger Tea", desc: "Omega-3 healthy fats reduce inflammatory swelling around the nerve root." },
        { time: "08:00 PM", tag: "Dinner", title: "Grilled Chicken / Paneer + Sweet Potato + Greens", desc: "Potassium + lean protein aid overnight muscle relaxation & recovery." }
      ],
      eat: ["Eggs, fish, dairy & fortified foods (Vitamin B12)", "Magnesium-rich spinach, almonds, banana & pumpkin seeds", "Bone broth / lentils / lean protein for disc repair", "Turmeric, ginger & colorful berries", "Water-rich cucumber, melon & soups"],
      avoid: ["Sugary drinks & ultra-processed junk (fuels nerve inflammation)", "Excess caffeine (dehydrates & tenses muscles)", "Smoking (dramatically reduces blood supply to spinal discs!)", "Heavy alcohol (worsens nerve pain & sleep recovery)"]
    },
    precautions: {
      dos: [
        "Use the 'log-roll' technique when getting out of bed (roll sideways, push up with arms).",
        "Take a gentle 5-minute walk every 45–60 minutes instead of sitting long hours.",
        "Sleep on your side with a firm pillow between your knees (or on your back with a pillow under knees).",
        "Use a contoured lumbar cushion that preserves the natural slight inward lower-back curve."
      ],
      donts: [
        "Avoid bending straight forward to pick items off the floor — squat using your knees!",
        "Do NOT lift anything over 3–5 kg or twist while holding weight.",
        "Avoid deep soft sofas, low bucket car seats, and long 2+ hour uninterrupted drives.",
        "Skip crunches, toe-touches, and heavy overhead barbell presses during recovery."
      ],
      redFlags: [
        "Loss of bowel or bladder control (Cauda Equina emergency!)",
        "Sudden numbness in groin / inner thighs ('saddle anesthesia')",
        "Foot drop — inability to lift toes/ankle upward when walking",
        "Severe fever paired with worsening unremitting back pain"
      ]
    },
    products: [
      {
        category: "Ergonomic Lumbar Support Cushion & Seat",
        purpose: "Unloads lower L4–L5 disc pressure during office work or car commuting.",
        tip: "Choose medium-high density memory foam with breathable mesh cover and adjustable anchor strap.",
        brands: [
          { brand: "Herman Miller / Everlasting Comfort", model: "Pure Memory Foam Lumbar Pillow", rating: "4.8 ★", price: "₹1,499–₹2,800", top: true, why: "Contours seamlessly to the natural lumbar arch without going flat after weeks.", tags: ["High-Density Foam", "Washable Cover", "Desk + Car"] },
          { brand: "Frido / Cushion Lab", model: "Ultimate Ergonomic Back + Seat Kit", rating: "4.7 ★", price: "₹1,799–₹3,499", top: false, why: "Popular Indian ergonomic seat + lumbar wedge tilting pelvis slightly to cut L4–L5 stress.", tags: ["Pelvic Tilt", "Coccyx Cutout", "Office Friendly"] },
          { brand: "Tynor", model: "Contoured Lumbar Sacro Belt", rating: "4.5 ★", price: "₹650–₹1,299", top: false, why: "Use ONLY for short acute flare trips/standing — avoid wearing all day so core stays strong.", tags: ["Short-Term Aid", "Breathable", "Value Pick"] }
        ]
      },
      {
        category: "Medium-Firm Orthopedic Support Mattress",
        purpose: "Prevents hip sinking so spinal discs stay neutrally aligned & rehydrate overnight.",
        tip: "Look for a 6.5–7.5/10 firmness rating — rock-hard floors hurt, sagging foam bends the disc.",
        brands: [
          { brand: "Tempur-Pedic / SleepyCat", model: "Ultima / Pro-Adapt Hybrid", rating: "4.9 ★", price: "₹28,000–₹45,000", top: true, why: "Zoned spine support holds hips level while relieving lower back pressure points.", tags: ["Zoned Support", "Cooling", "10-Yr Warranty"] },
          { brand: "Wakefit / Saatva", model: "Orthopedic Classic / Memory", rating: "4.7 ★", price: "₹10,999–₹18,999", top: false, why: "Top-selling Indian orthopedic medium-firm mattress loved by back-pain sleepers.", tags: ["Medium-Firm", "High Value", "Trial Period"] },
          { brand: "Kurlon / Sealy", model: "Ortho Firm Coir / Posturepedic", rating: "4.5 ★", price: "₹12,999–₹22,000", top: false, why: "Reinforced center-third support prevents mid-back hammocking.", tags: ["Center Support", "Durable", "Breathable"] }
        ]
      },
      {
        category: "Dual Hot/Cold Gel Therapy & Decompression Mat",
        purpose: "Soothes radiating nerve spasm (ice first 48–72h) and melts tight lower back knots (heat afterward).",
        tip: "Always wrap ice or heat packs in a thin cotton towel and limit sessions to 15–20 minutes.",
        brands: [
          { brand: "Chattanooga", model: "ColPac Vinyl Cold Pack (Oversize)", rating: "4.9 ★", price: "₹1,499–₹2,200", top: true, why: "Clinic-standard stay-flexible ice wrap covering the full lumbar & glute area.", tags: ["PT Clinic Brand", "Stays Pliable", "Heavy Duty"] },
          { brand: "Pure Enrichment", model: "PureRelief XL Heating Pad", rating: "4.7 ★", price: "₹1,299–₹2,499", top: false, why: "Fast-heating moist-heat option with safe auto-shutoff.", tags: ["Moist Heat", "Auto Shutoff", "Soft Microplush"] },
          { brand: "TheraBand", model: "Resistance Band Set (Core Rehab)", rating: "4.8 ★", price: "₹499–₹999", top: false, why: "Best physical therapy tool for safe McGill Bird-Dog & gentle hip mobility drills.", tags: ["Color Graded", "Latex-Free Opt", "Safe Rehab"] }
        ]
      }
    ]
  },

  lungs: {
    id: "lungs",
    title: "Community-Acquired Pneumonia (Right Lower Lobe Consolidation)",
    shortName: "Lower Lobe Pneumonia",
    system: "Respiratory / Lungs",
    severityLabel: "High Priority — Active Infection",
    severityClass: "severity-high",
    urgency: "See a doctor / pulmonologist within 24 hours (monitor oxygen SpO2)",
    specialty: "Pulmonologist / Internal Medicine Physician",
    triageNote: "Productive yellow-phlegm cough with fever, chills, and breathlessness strongly indicates lower respiratory bacterial/viral infection. Chest X-ray, CBC, CRP, and pulse oximetry confirm severity.",
    keywords: ["lung", "lungs", "cough", "phlegm", "sputum", "fever", "pneumonia", "breathing", "breathless", "wheeze", "congestion", "chills", "chest heaviness", "oxygen", "spo2", "bronchitis", "cold", "flu", "mucus", "shortness of breath"],
    modelTitle: "3D Dual Lungs & Bronchial Tree — Alveolar Consolidation",
    summary: "Findings match acute Right Lower Lobe Pneumonia: microscopic air sacs (alveoli) fill with inflammatory fluid and immune cells, thickening lung tissue and reducing oxygen exchange efficiency.",
    differential: [
      { name: "Bacterial Pneumonia (Right Lower Lobe)", score: 82, note: "High WBC/neutrophils, elevated CRP/procalcitonin, focal X-ray opacity." },
      { name: "Acute Viral Bronchitis / Influenza", score: 38, note: "Similar cough/fever but typically lacks dense focal consolidation." },
      { name: "Atypical (Mycoplasma) Pneumonia", score: 26, note: "Mild-to-moderate walking pneumonia pattern." },
      { name: "Asthma Exacerbation", score: 12, note: "Wheezing-predominant without high fever or yellow sputum." }
    ],
    tests: [
      {
        id: "lung_cxr",
        name: "Chest X-Ray (PA & Lateral)",
        category: "Imaging / X-Ray",
        priority: "Essential",
        why: "Directly detects patchy white fluid shadows (consolidation) in lung lobes and rules out pleural effusion.",
        sampleFile: "Chest_XRay_PA_Consolidation.pdf",
        sampleType: "Imaging",
        biomarkers: [
          { name: "Right Lower Zone Opacity", value: "Patchy Infiltrate", pinPct: 83, ref: "Clear Radiolucent", status: "abnormal", note: "Consistent with localized lobar pneumonia." },
          { name: "Pleural Space", value: "Clear (No Fluid)", pinPct: 28, ref: "Clear", status: "normal", note: "No large effusion or lung collapse." }
        ],
        findingNote: "Right lower-lobe focal consolidation without fluid buildup around the lung lining."
      },
      {
        id: "lung_cbc",
        name: "CBC with Differential (WBC & Neutrophils)",
        category: "Blood Report",
        priority: "Essential",
        why: "Distinguishes bacterial surge (high neutrophils) from viral infection (normal/low WBC).",
        sampleFile: "CBC_Differential_WBC.pdf",
        sampleType: "Blood Panel",
        biomarkers: [
          { name: "Total WBC Count", value: "14.6 ×10³/µL", pinPct: 82, ref: "4.5–11.0 ×10³/µL", status: "high", note: "Elevated immune response typical of bacterial infection." },
          { name: "Neutrophils", value: "81%", pinPct: 79, ref: "40–70%", status: "high", note: "Left shift favoring bacterial etiology." },
          { name: "Hemoglobin", value: "13.4 g/dL", pinPct: 44, ref: "12.0–16.0 g/dL", status: "normal", note: "Healthy oxygen-carrying RBC count." }
        ],
        findingNote: "Neutrophilic leukocytosis supports prompt physician-prescribed antibiotic evaluation."
      },
      {
        id: "lung_crp",
        name: "CRP & Procalcitonin (Infection Markers)",
        category: "Blood Report",
        priority: "Essential",
        why: "Quantifies infection severity and guides antibiotic response tracking over 48–72 hours.",
        sampleFile: "CRP_Procalcitonin_Panel.pdf",
        sampleType: "Blood Panel",
        biomarkers: [
          { name: "C-Reactive Protein (CRP)", value: "64 mg/L", pinPct: 89, ref: "< 5.0 mg/L", status: "high", note: "Significant acute lower-respiratory inflammation." },
          { name: "Procalcitonin", value: "0.72 ng/mL", pinPct: 76, ref: "< 0.10 ng/mL", status: "high", note: "Suggests likely bacterial component." }
        ],
        findingNote: "Markedly raised CRP + Procalcitonin reinforces timely medical antibiotic review."
      },
      {
        id: "lung_spo2",
        name: "Pulse Oximetry (SpO2) & Sputum Culture",
        category: "Vitals & Micro",
        priority: "Recommended",
        why: "Measures live blood oxygen saturation and identifies exact germ sensitivity for targeted treatment.",
        sampleFile: "SpO2_Sputum_Culture_Note.pdf",
        sampleType: "Lab & Vitals",
        biomarkers: [
          { name: "Resting Oxygen (SpO2)", value: "94%", pinPct: 68, ref: "95–100%", status: "borderline", note: "Mildly reduced; monitor closely every 4–6 hours." },
          { name: "Sputum Culture", value: "Pending (Gram +)", pinPct: 70, ref: "Normal Flora", status: "borderline", note: "Preliminary Gram-positive cocci seen; final sensitivity pending." }
        ],
        findingNote: "Oxygen dipping below 92% is a strict signal to seek urgent emergency medical care."
      }
    ],
    mechanismSteps: [
      { title: "Pathogen Enters Airways", desc: "Inhaled bacteria or virus travel past throat defenses down the trachea and branching bronchial tubes." },
      { title: "Alveolar Air-Sac Inflammation", desc: "Body dispatches white blood cells (WBCs) into the tiny delicate grape-like air sacs of the right lower lobe." },
      { title: "Fluid & Mucus Filling (Consolidation)", desc: "Air spaces fill with thick inflammatory fluid and pus — appearing as bright white patchy opacity on Chest X-ray." },
      { title: "Reduced Oxygen Diffusion", desc: "Less air reaches surrounding blood capillaries, triggering fever, productive yellow cough, chest heaviness, and lower SpO2 (94%)." }
    ],
    progressionStages: [
      { upto: 25, label: "Stage 0: Clear Aerated Lungs", badge: "Healthy Lungs", caption: "Spongy pink alveoli expand smoothly with every breath, maintaining 98–99% oxygen saturation." },
      { upto: 50, label: "Stage 1: Early Bronchial Irritation", badge: "Early Infection", caption: "Mild redness and excess mucus line the right lower bronchus with dry cough and low fever." },
      { upto: 78, label: "Stage 2: Current Finding (Lobar Consolidation)", badge: "Current Finding", caption: "Right lower lobe fills with amber-crimson inflammatory fluid; oxygen drops slightly to 94% with wet productive cough." },
      { upto: 100, label: "Stage 3: Untreated Spread Risk", badge: "Critical Risk", caption: "Consolidation expands upward, stressing breathing & blood oxygen — rapidly reversed with timely antibiotics & hydration." }
    ],
    hotspots: [
      { id: "trachea", label: "Trachea & Bronchi", text: "Airways transporting oxygen down to the lobes; irritated lining stimulates coughing reflex." },
      { id: "lobe", label: "Right Lower Lobe Infiltrate", text: "Air sacs congested with inflammatory fluid showing up on your Chest X-ray." },
      { id: "leftlung", label: "Left Healthy Lung", text: "Clear pink aerated tissue compensating to maintain blood oxygen around 94%." },
      { id: "diaphragm", label: "Breathing Expansion", text: "Deep upright posture helps expand lower air sacs and mobilize trapped mucus." }
    ],
    medicines: [
      {
        name: "Targeted Antibiotic (e.g., Amoxicillin-Clavulanate / Azithromycin)",
        category: "Primary Infection Cure",
        rx: "Rx Mandatory",
        purpose: "Clears bacterial pneumonia at the source. Always selected by a doctor based on local guidelines & allergies.",
        dosage: "Complete the FULL prescribed 5–7 day course even after fever drops on day 2–3.",
        caution: "Disclose penicillin/macrolide allergies. Stopping early risks relapse & resistance."
      },
      {
        name: "Acetaminophen (Paracetamol) 500–650 mg",
        category: "Fever & Body-Ache Relief",
        rx: "OTC",
        purpose: "Reduces fever, chills, and chest muscle soreness while conserving energy.",
        dosage: "Every 6–8 hours as needed within safe daily limits recommended by physician.",
        caution: "Monitor liver limits; avoid combining with multi-symptom cold syrups containing paracetamol."
      },
      {
        name: "Mucolytic / Expectorant (e.g., Ambroxol / Guaifenesin)",
        category: "Mucus Clearance",
        rx: "OTC / Rx",
        purpose: "Thins sticky yellow phlegm so gentle coughing clears airways more effectively.",
        dosage: "Pair every dose with a full glass of warm water for maximum effect.",
        caution: "Avoid strong cough suppressants in wet phlegm cough — trapping mucus slows healing."
      },
      {
        name: "Oral Rehydration Salts (ORS) / Electrolytes",
        category: "Supportive Care",
        rx: "OTC",
        purpose: "Fever + rapid breathing lose fluids quickly; electrolytes thin lung secretions naturally.",
        dosage: "Sip steadily across the day alongside warm broths and water.",
        caution: "Check sodium content if you have heart failure or kidney disease."
      }
    ],
    doctors: [
      { initials: "SK", name: "Dr. Samir Khare", specialty: "Pulmonologist & Critical Care", hospital: "BreatheWell Lung Institute", exp: "18 yrs", rating: "4.9", fee: "$50 / ₹1,100", next: "Today, 2:00 PM" },
      { initials: "MB", name: "Dr. Maya Benitez", specialty: "Internal Medicine Physician", hospital: "Harbor Health Clinic", exp: "12 yrs", rating: "4.8", fee: "$40 / ₹800", next: "Today, 4:00 PM" },
      { initials: "AK", name: "Dr. Ananya Krishnan", specialty: "Respiratory Therapist", hospital: "ClearAir Recovery Lab", exp: "9 yrs", rating: "4.8", fee: "$28 / ₹650", next: "Tomorrow, 10:30 AM" }
    ],
    diet: {
      summary: "Warm, high-fluid, nutrient-dense nutrition fuels white blood cell recovery, loosens mucus, and protects muscle strength during fever.",
      hydration: "Crucial target: 2.5–3.2 L of warm liquids daily (water, ginger-tulsi tea, clear chicken/veg broth, ORS) to keep phlegm thin.",
      meals: [
        { time: "08:00 AM", tag: "Breakfast", title: "Warm Oatmeal Porridge + Honey & Banana", desc: "Easy-to-digest calories + honey naturally soothes airway tickle." },
        { time: "11:00 AM", tag: "Mid-Morning", title: "Warm Citrus / Kiwi + Ginger-Turmeric Tea", desc: "Vitamin C & antioxidants support lung tissue repair." },
        { time: "01:30 PM", tag: "Lunch", title: "Warm Chicken / Moong Dal Soup + Soft Rice", desc: "Warm vapor eases nasal/chest congestion while cysteine protein aids recovery." },
        { time: "05:00 PM", tag: "Evening Snack", title: "Steamed Apple + Warm Water / Herbal Infusion", desc: "Gentle soluble fiber + comforting warmth without heavy mucus load." },
        { time: "07:30 PM", tag: "Dinner", title: "Light Khichdi / Soft Veggie Stew + Garlic", desc: "Light digestion keeps diaphragm comfortable during sleep." }
      ],
      eat: ["Warm soups, broths & herbal ginger/thyme tea", "Vitamin C fruits (orange, guava, kiwi, amla)", "Soft lean proteins (eggs, dal, chicken broth, fish)", "Garlic, turmeric & honey (for cough comfort)", "Probiotic yogurt/curd (especially if taking antibiotics!)"],
      avoid: ["Ice-cold drinks, ice cream & chilled water", "Heavy deep-fried/oily foods (hard to digest during fever)", "Excess sugar & refined snacks", "Alcohol & all smoke/incense/fumes"]
    },
    precautions: {
      dos: [
        "Monitor SpO2 oxygen level every 4–6 hours sitting upright and calm.",
        "Sleep propped slightly upward with an extra pillow to drain airways & ease breathing.",
        "Rest aggressively for 5–7 days — avoid rushing back to workouts prematurely.",
        "Practice gentle incentive spirometry / slow deep belly breaths once fever begins dropping."
      ],
      donts: [
        "Do NOT smoke, vape, or sit near dusty air, strong perfumes, or mosquito coils.",
        "Never skip or cut short prescribed antibiotics once you feel better.",
        "Avoid cold AC drafts blowing directly onto your chest or face."
      ],
      redFlags: [
        "Oxygen saturation (SpO2) drops to 92% or lower!",
        "Rapid labored breathing, bluish lips/nails, or chest retractions",
        "Confusion, severe drowsiness, or persistent fever over 103°F",
        "Coughing up bright red blood or sudden sharp chest pain"
      ]
    },
    products: [
      {
        category: "Medical Fingertip Pulse Oximeter (SpO2)",
        purpose: "Instant 5-second oxygen saturation & pulse tracking at home during recovery.",
        tip: "Warm cold fingers first and rest your hand flat on a table for the most reliable reading.",
        brands: [
          { brand: "Nonin / Masimo", model: "MightySat / Onyx Vantage", rating: "4.9 ★", price: "₹7,500–₹14,000", top: true, why: "Hospital-grade precision with motion-tolerant sensor accuracy even in low perfusion.", tags: ["Hospital Grade", "FDA Cleared", "Ultra Accurate"] },
          { brand: "Zacurate / Beurer", model: "Pro Series 500DL / PO 30", rating: "4.7 ★", price: "₹999–₹1,899", top: false, why: "Crisp OLED screen with plethysmograph waveform to confirm clean pulse lock.", tags: ["OLED Wave", "Value Pick", "Lanyard"] },
          { brand: "Dr. Trust / Rossmax", model: "Signature SpO2 Monitor", rating: "4.6 ★", price: "₹799–₹1,499", top: false, why: "Water-resistant home oximeter trusted by clinics across India.", tags: ["PI Index", "Alarm Alert", "Compact"] }
        ]
      },
      {
        category: "Cool-Mist Humidifier & Steam Vaporizer",
        purpose: "Adds gentle moisture to dry bedroom air so thick lung secretions loosen comfortably.",
        tip: "Clean the tank every 2 days with white vinegar & use distilled water to prevent mold/white dust.",
        brands: [
          { brand: "Levoit", model: "Classic 300S Ultrasonic Smart", rating: "4.8 ★", price: "₹4,999–₹6,500", top: true, why: "Top-fill ultra-quiet ultrasonic mist with auto-humidity target (45–55% ideal).", tags: ["Top-Fill", "Auto Target", "Ultra Quiet"] },
          { brand: "Vicks / Honeywell", model: "Warm Steam / Designer Cool Mist", rating: "4.6 ★", price: "₹1,999–₹3,499", top: false, why: "Easy-to-clean wide tank ideal for soothing nighttime cough relief.", tags: ["Easy Clean", "Trusted", "Night Light"] },
          { brand: "Philips", model: "NanoCloud Series 2000", rating: "4.7 ★", price: "₹7,999–₹10,500", top: false, why: "Hygienic evaporative tech spreads 99% fewer bacteria than ultrasonic misters.", tags: ["NanoCloud", "No Wet Spots", "Hygienic"] }
        ]
      },
      {
        category: "Air Purifier (True HEPA H13) & Incentive Spirometer",
        purpose: "Removes dust/allergens while recovering lungs rebuild full deep-breath capacity.",
        tip: "Avoid 'ionizer/ozone' purifiers — choose true mechanical HEPA H13 filters.",
        brands: [
          { brand: "Coway / Dyson", model: "Airmega Mighty AP-1512HH", rating: "4.9 ★", price: "₹14,999–₹18,500", top: true, why: "Long-lasting True HEPA + carbon filter ideal for Indian dust/AQI conditions.", tags: ["True HEPA", "Low Filter Cost", "Quiet"] },
          { brand: "Philips", model: "AC1215 / AC1715 Series", rating: "4.7 ★", price: "₹9,999–₹14,999", top: false, why: "Real-time PM2.5 numeric display & fast bedroom air turnover.", tags: ["PM2.5 Sensor", "HEPA Nano", "Compact"] },
          { brand: "HUDSON / Romsons", model: "3-Ball Incentive Spirometer", rating: "4.6 ★", price: "₹299–₹599", top: false, why: "Simple visual lung-exercise trainer recommended after pneumonia across Indian hospitals.", tags: ["Post-Fever Rehab", "Visual Balls", "Easy Wash"] }
        ]
      }
    ]
  },

  pancreas: {
    id: "pancreas",
    title: "Type 2 Diabetes (Insulin Resistance & Hyperglycemia)",
    shortName: "Type 2 Diabetes",
    system: "Metabolic / Pancreas",
    severityLabel: "Moderate-High — Chronic Management",
    severityClass: "severity-mod",
    urgency: "Consult Endocrinologist / Diabetologist within 1–2 weeks",
    specialty: "Endocrinologist / Diabetologist & Nutritionist",
    triageNote: "Classic triad of fatigue, thirst, and frequent urination suggests elevated circulating glucose. HbA1c, fasting/post-meal glucose, insulin, and kidney microalbumin establish exact control stage.",
    keywords: ["diabetes", "sugar", "glucose", "insulin", "hba1c", "thirst", "urination", "pee", "tired", "fatigue", "blurred vision", "slow healing", "pancreas", "metabolic", "prediabetes", "foot numbness", "weight gain", "sweet"],
    modelTitle: "3D Pancreas & Bloodstream — Insulin Resistance Cutaway",
    summary: "Analyzed labs confirm Type 2 Diabetes physiology (HbA1c ~7.4%): muscle/liver cells resist insulin's signal, leaving bright glucose molecules elevated in the bloodstream while pancreatic beta cells overwork.",
    differential: [
      { name: "Type 2 Diabetes Mellitus", score: 89, note: "HbA1c ≥6.5%, fasting glucose >126 mg/dL, classic symptoms." },
      { name: "Prediabetes / Insulin Resistance", score: 22, note: "Earlier stage (HbA1c 5.7–6.4%); strongly reversible." },
      { name: "Thyroid Hypofunction", score: 15, note: "Can cause overlapping fatigue; check TSH separately." },
      { name: "Dehydration / UTI", score: 9, note: "Frequent urination warrants simple urine routine." }
    ],
    tests: [
      {
        id: "dm_hba1c",
        name: "HbA1c (3-Month Average Blood Sugar)",
        category: "Blood Report",
        priority: "Essential",
        why: "Measures average sugar bound to red blood cells over ~90 days ( unaffected by a single meal).",
        sampleFile: "HbA1c_Diabetes_CorePanel.pdf",
        sampleType: "Blood Panel",
        biomarkers: [
          { name: "HbA1c", value: "7.4%", pinPct: 82, ref: "< 5.7% (Normal)", status: "high", note: "Above 6.5% diagnostic threshold — early-stage T2DM range." },
          { name: "Est. Average Glucose", value: "166 mg/dL", pinPct: 79, ref: "< 117 mg/dL", status: "high", note: "Consistent daily elevated sugar exposure." }
        ],
        findingNote: "Very responsive level! Early lifestyle + medical intervention often brings HbA1c back toward 6.0–6.5% within 3–6 months."
      },
      {
        id: "dm_fbg",
        name: "Fasting & Post-Meal Glucose (FBG / PPBG)",
        category: "Blood Report",
        priority: "Essential",
        why: "Shows baseline liver overnight glucose output and meal-spike insulin response.",
        sampleFile: "Fasting_PP_Glucose_Lab.pdf",
        sampleType: "Blood Panel",
        biomarkers: [
          { name: "Fasting Blood Glucose", value: "148 mg/dL", pinPct: 81, ref: "70–99 mg/dL", status: "high", note: "Indicates elevated overnight fasting glucose." },
          { name: "2-Hr Post-Meal (PPBG)", value: "224 mg/dL", pinPct: 86, ref: "< 140 mg/dL", status: "high", note: "Marked carb-spike after meals." }
        ],
        findingNote: "Both fasting and post-meal peaks exceed target, confirming cellular insulin resistance."
      },
      {
        id: "dm_insulin",
        name: "Fasting Insulin & HOMA-IR Score",
        category: "Blood Report",
        priority: "Recommended",
        why: "Distinguishes insulin resistance (high insulin) from low beta-cell output (Type 1/late stage).",
        sampleFile: "Fasting_Insulin_HOMAIR.pdf",
        sampleType: "Blood Panel",
        biomarkers: [
          { name: "Fasting Insulin", value: "19.2 µIU/mL", pinPct: 78, ref: "2.6–12.0 µIU/mL", status: "high", note: "Pancreas is working extra hard to clear sugar." },
          { name: "HOMA-IR Index", value: "7.0", pinPct: 88, ref: "< 2.0", status: "high", note: "Significant insulin resistance — strongly improved by muscle exercise." }
        ],
        findingNote: "High insulin confirms your pancreas is still producing plenty of hormone — great potential for reversal/remission support."
      },
      {
        id: "dm_kidney",
        name: "Kidney Panel (eGFR, Creatinine, Urine Microalbumin)",
        category: "Blood & Urine",
        priority: "Essential",
        why: "Protects kidney tiny filters early before silent microscopic protein leakage begins.",
        sampleFile: "Renal_Urine_ACR_Report.pdf",
        sampleType: "Lab & Urine",
        biomarkers: [
          { name: "eGFR (Kidney Filter Rate)", value: "94 mL/min", pinPct: 30, ref: "> 90 mL/min", status: "normal", note: "Excellent preserved kidney function." },
          { name: "Urine Albumin/Creatinine", value: "21 mg/g", pinPct: 48, ref: "< 30 mg/g", status: "normal", note: "No microalbumin leakage yet — great time to protect." }
        ],
        findingNote: "Healthy kidneys give you a strong proactive window to shield long-term organ health."
      }
    ],
    mechanismSteps: [
      { title: "Carbs Become Blood Glucose", desc: "Digested grains, sweets, and starches release bright cyan glucose fuel molecules into the bloodstream." },
      { title: "Cell Receptors Resist Insulin", desc: "Pancreatic beta cells send emerald 'insulin keys', yet liver and muscle doors stop opening smoothly (insulin resistance)." },
      { title: "Pancreas Overworks & Glucose Pools", desc: "Extra glucose remains circulating in blood, pulling water into urine (thirst & frequent peeing) and starving cells of smooth energy (fatigue)." },
      { title: "Micro-Vessel Stress", desc: "Chronic sticky sugar slows skin healing, blurs eye lenses temporarily, and over years stresses nerves and tiny kidney/heart vessels." }
    ],
    progressionStages: [
      { upto: 25, label: "Stage 0: Smooth Insulin Lock-and-Key", badge: "Healthy Metabolism", caption: "Emerald insulin keys unlock every cell gate immediately, keeping bloodstream glucose crisp and balanced (80–110 mg/dL)." },
      { upto: 50, label: "Stage 1: Early Insulin Resistance", badge: "Prediabetes Stage", caption: "Receptors turn sluggish; pancreas pumps extra insulin to compensate while HbA1c creeps into 5.7–6.4%." },
      { upto: 78, label: "Stage 2: Current Finding (HbA1c 7.4%)", badge: "Current Finding", caption: "Clogged receptor response leaves dense glucose circulating in the vessel while pancreas glows from high workload." },
      { upto: 100, label: "Stage 3: Untreated Long-Term Risk", badge: "Untreated Risk", caption: "Sustained high glucose exhausts beta cells and stiffens small blood vessels — strongly avoidable with early care & walking." }
    ],
    hotspots: [
      { id: "pancreas", label: "Pancreas Tail & Islets", text: "Home to insulin-producing beta cells currently working overtime." },
      { id: "glucose", label: "Excess Blood Glucose", text: "Elevated cyan sugar particles remaining in circulation (148 fasting / 224 post-meal)." },
      { id: "receptor", label: "Resistant Cell Gates", text: "Muscle doors that resist insulin until exercise & fiber re-sensitize them." },
      { id: "beta", label: "Beta-Cell Workload Glow", text: "Protecting pancreas reserves now gives much easier long-term stability." }
    ],
    medicines: [
      {
        name: "Metformin (Extended Release 500 mg)",
        category: "First-Line Insulin Sensitizer",
        rx: "Rx Required",
        purpose: "Calmly lowers liver overnight sugar release and improves muscle insulin sensitivity without causing low-sugar crashes.",
        dosage: "Usually started low with dinner and gradually titrated by your doctor.",
        caution: "Extended-release eases stomach upset; monitor Vitamin B12 annually on long-term use."
      },
      {
        name: "SGLT2 Inhibitor (e.g., Empagliflozin / Dapagliflozin)",
        category: "Glucose + Heart/Kidney Shield",
        rx: "Rx Optional",
        purpose: "Helps kidneys flush modest excess sugar out via urine while offering strong heart & kidney protection.",
        dosage: "Physician-selected based on HbA1c, kidney function & cardiac risk.",
        caution: "Stay well hydrated and keep good hygiene to prevent minor urinary/yeast infections."
      },
      {
        name: "GLP-1 Receptor Agonist (Selected Cases)",
        category: "Weight & Glucose Control",
        rx: "Rx Specialist",
        purpose: "Supports appetite balance, post-meal sugar smoothing, and metabolic weight loss under medical supervision.",
        dosage: "Strictly endocrinologist-directed titration.",
        caution: "Possible early nausea; screened carefully for personal/family thyroid & pancreas history."
      }
    ],
    doctors: [
      { initials: "AP", name: "Dr. Aditi Patwardhan", specialty: "Endocrinologist & Diabetologist", hospital: "EndoLife Metabolic Center", exp: "15 yrs", rating: "4.9", fee: "$52 / ₹1,100", next: "Tomorrow, 10:00 AM" },
      { initials: "JM", name: "Dr. James Miller", specialty: "Certified Diabetes Educator & RD", hospital: "BalanceGlycemic Clinic", exp: "10 yrs", rating: "4.8", fee: "$35 / ₹750", next: "Today, 6:00 PM" },
      { initials: "RG", name: "Dr. Ritu Gupta", specialty: "Ophthalmologist (Retina Screen)", hospital: "ClearSight Eye Hospital", exp: "14 yrs", rating: "4.8", fee: "$38 / ₹800", next: "Fri, 12:00 PM" }
    ],
    diet: {
      summary: "Use the Diabetes Plate Method: ½ non-starchy veggies, ¼ lean protein, ¼ high-fiber smart carbs — paired with a 10–15 min walk right after meals!",
      hydration: "Target 2.5–3.0 L water daily. Skip fruit juices completely (even 100% fresh juice spikes blood sugar rapidly).",
      meals: [
        { time: "08:00 AM", tag: "Breakfast", title: "Vegetable Omelette / Besan Chilla + Avocado", desc: "High protein & low glycemic breakfast prevents mid-morning energy crash." },
        { time: "11:00 AM", tag: "Mid-Morning", title: "Small Handful Almonds + Guava or Apple Slices", desc: "Pairing fiber + healthy fat keeps glucose curve remarkably flat." },
        { time: "01:30 PM", tag: "Lunch", title: "Salad First → Grilled Chicken/Dal + 1 Millet Roti", desc: "Eating veggies before carbs cuts post-meal glucose spikes by up to 30%!" },
        { time: "05:00 PM", tag: "Evening Snack", title: "Unsweetened Greek Yogurt / Roasted Chana + Tea", desc: "Steady protein prevents late-evening cravings." },
        { time: "07:30 PM", tag: "Dinner", title: "Stir-Fried Paneer/Tofu + Broccoli + Light Soup", desc: "Low-carb early dinner significantly improves next-morning fasting sugar." }
      ],
      eat: ["Non-starchy veggies (broccoli, okra, spinach, cauliflower)", "High-fiber legumes, moong, chickpeas, flax & chia", "Eggs, fish, poultry, tofu, Greek yogurt & paneer", "Nuts (walnuts, almonds) & extra-virgin olive oil", "Cinnamon, fenugreek (methi) seeds & apple cider vinegar (diluted)"],
      avoid: ["Sugary drinks, sodas, sweet tea & packaged juices", "White rice, white bread, naan, pastries & cornflakes", "Deep-fried street snacks & refined sweets", "Skipping meals then bingeing late at night"]
    },
    precautions: {
      dos: [
        "Take a brisk 10–15 minute walk immediately after lunch and dinner — muscles absorb sugar directly!",
        "Check feet visually every night for tiny blisters, cuts, or cracks (slow healing risk).",
        "Schedule a dilated eye exam and urine kidney check once a year.",
        "Build gentle resistance/strength training 2–3× weekly (muscle is your #1 sugar sponge)."
      ],
      donts: [
        "Never walk barefoot outdoors or on scorching bathroom/patio floors.",
        "Do not chase sudden crash-fasts or herbal 'miracle cures' that replace doctor care.",
        "Avoid sleeping under 6 hours regularly (raises morning cortisol & fasting sugar)."
      ],
      redFlags: [
        "Very high sugar (>300 mg/dL) with nausea, vomiting, or fruity breath odor",
        "Severe shakiness, cold sweat, confusion (low sugar <70 mg/dL)",
        "Spreading redness, swelling, or foul-smelling sore on a foot",
        "Sudden dramatic vision blur, chest pain, or weakness"
      ]
    },
    products: [
      {
        category: "Continuous Glucose Monitor (CGM) / Glucometer",
        purpose: "Reveals exactly which meals, walks, and sleep habits spike or stabilize YOUR sugar.",
        tip: "Even using a CGM for 14 days once teaches lifelong personalized food mastery!",
        brands: [
          { brand: "Abbott", model: "FreeStyle Libre 2 / Libre 3 CGM", rating: "4.9 ★", price: "₹4,800–₹5,600 / 14d", top: true, why: "Tiny painless arm sensor with minute-by-minute smartphone glucose graphs — available on Tata 1mg & Apollo.", tags: ["14-Day Patch", "App Graphs", "Global Leader"] },
          { brand: "Accu-Chek", model: "Instant / Guide Me Glucometer", rating: "4.8 ★", price: "₹1,199–₹1,799", top: false, why: "Rock-solid accuracy, color target indicator, and test strips stocked at every Indian chemist.", tags: ["Reliable Strips", "Color Range", "Budget Pick"] },
          { brand: "Dexcom", model: "G7 Real-Time CGM", rating: "4.8 ★", price: "₹8,500+", top: false, why: "Fastest 30-min warm-up & smart high/low customizable alarms with smartwatch view.", tags: ["Smart Alerts", "Small Patch", "Watch Sync"] }
        ]
      },
      {
        category: "Diabetic Cushion Socks & Foot Care Cream",
        purpose: "Seamless non-binding socks and urea cream protect skin barrier and prevent foot cracks.",
        tip: "Choose moisture-wicking bamboo or merino fabric without tight elastic ankle bands.",
        brands: [
          { brand: "Dr. Scholl's / Feetures", model: "Diabetes & Circulatory Crew", rating: "4.7 ★", price: "₹499–₹999", top: true, why: "Soft non-binding tops improve circulation and seamless toes eliminate blister rubbing.", tags: ["Non-Binding", "Seamless Toe", "Soft"] },
          { brand: "CeraVe / Eucerin", model: "Advanced Repair / Urea 10% Lotion", rating: "4.8 ★", price: "₹499–₹1,199", top: false, why: "Restores ceramides and heals dry heels without greasy residue (avoid between toes).", tags: ["Dermatologist #1", "Urea + Ceramide", "Fragrance-Free"] },
          { brand: "Skechers / Brooks", model: "Arch Fit / Addiction Walker", rating: "4.7 ★", price: "₹4,999–₹8,999", top: false, why: "Wide cushioned toe box prevents rubbing & distributes plantar pressure gently.", tags: ["Wide Toe Box", "Cushioned", "Daily Walk"] }
        ]
      },
      {
        category: "Smart Food Scale & Low-GI Pantry Staples",
        purpose: "Effortless portion tracking and delicious low-spike swaps for rice/flour.",
        tip: "Combine high-protein flour blends with veggies rather than eating pure starch alone.",
        brands: [
          { brand: "Etekcity / OXO", model: "Digital Kitchen Scale (Gram)", rating: "4.8 ★", price: "₹499–₹1,299", top: true, why: "Clear tare button makes weighing carb portions fast and intuitive for 2–3 learning weeks.", tags: ["Gram Precise", "Slim Steel", "Easy Clean"] },
          { brand: "Bob's Red Mill / Aashirvaad", model: "Almond Flour / Sugar Release Atta", rating: "4.6 ★", price: "₹320–₹699", top: false, why: "Higher fiber & protein blends smooth out glycemic curves in everyday Indian rotis.", tags: ["Low GI Blend", "High Fiber", "Family Friendly"] },
          { brand: "Lakanto / Stevia-Based", model: "Monk Fruit Zero-GI Sweetener", rating: "4.7 ★", price: "₹399–₹799", top: false, why: "1:1 sugar replacement with zero blood-glucose spike and clean taste in chai/coffee.", tags: ["Zero GI", "No Bitter After", "Baking Safe"] }
        ]
      }
    ]
  },

  stomach: {
    id: "stomach",
    title: "Acid Reflux / GERD (Lower Esophageal Sphincter Irritation)",
    shortName: "Acid Reflux / GERD",
    system: "Digestive / Stomach",
    severityLabel: "Mild-Moderate — Very Treatable",
    severityClass: "severity-mod",
    urgency: "Routine Gastroenterologist consultation within 1–2 weeks",
    specialty: "Gastroenterologist",
    triageNote: "Post-meal chest/throat burning, sour regurgitation, and bloating point strongly to Acid Reflux (GERD). Testing for H. pylori infection helps prevent recurrence and ulcers.",
    keywords: ["stomach", "acidity", "acid", "reflux", "gerd", "heartburn", "burning", "sour", "bloat", "gas", "indigestion", "nausea", "throat burn", "ulcer", "burp", "epigastric", "gastritis", "spicy", "digestive", "tummy", "belly"],
    modelTitle: "3D Stomach & Esophagus — Valve Reflux Cutaway",
    summary: "Findings indicate GERD with mild lower-esophageal irritation: the circular valve (LES) at the top of the stomach relaxes prematurely after heavy/spicy meals, letting acid splash upward.",
    differential: [
      { name: "GERD (Acid Reflux Disease)", score: 85, note: "Burning worse after lying down or spicy meals + sour taste." },
      { name: "H. pylori Gastritis / Mild Ulcer", score: 40, note: "Often co-exists; stool antigen test rules it in/out." },
      { name: "Functional Dyspepsia", score: 25, note: "Upper fullness/bloating with normal endoscopy lining." },
      { name: "Cardiac Chest Discomfort", score: 8, note: "Always check if burning occurs during exercise or with sweat!" }
    ],
    tests: [
      {
        id: "gi_hpylori",
        name: "H. pylori Stool Antigen / Urea Breath Test",
        category: "Lab Test",
        priority: "Essential",
        why: "Checks for the stomach bacteria responsible for chronic gastritis, bloating, and ulcers.",
        sampleFile: "H_Pylori_Antigen_Test.pdf",
        sampleType: "Lab Report",
        biomarkers: [
          { name: "H. pylori Antigen", value: "Weak Positive / Trace", pinPct: 68, ref: "Negative", status: "borderline", note: "Low-level bacterial presence warranting doctor review." },
          { name: "Stool Occult Blood", value: "Negative", pinPct: 20, ref: "Negative", status: "normal", note: "No hidden GI bleeding detected." }
        ],
        findingNote: "Negative occult blood is reassuring; physician may advise confirming H. pylori off PPIs."
      },
      {
        id: "gi_endo",
        name: "Upper GI Endoscopy (Summary Report)",
        category: "Imaging / Scope",
        priority: "Recommended",
        why: "Directly inspects the pink esophagus and stomach lining for erosions, hiatal hernia, or ulcers.",
        sampleFile: "Upper_GI_Endoscopy_Summary.pdf",
        sampleType: "Imaging",
        biomarkers: [
          { name: "Lower Esophageal Lining", value: "LA Grade A Mild", pinPct: 66, ref: "Smooth Normal", status: "borderline", note: "Minor surface redness near valve junction; no deep ulcer." },
          { name: "LES Valve Tone", value: "Mildly Lax", pinPct: 71, ref: "Tight Seal", status: "borderline", note: "Relaxes intermittently after distension." },
          { name: "Gastric Antrum", value: "Mild Gastritis", pinPct: 60, ref: "Normal", status: "borderline", note: "Patchy redness consistent with acid irritation." }
        ],
        findingNote: "No Barrett's changes, stricture, or deep bleeding ulcer — excellent prognosis with targeted care."
      },
      {
        id: "gi_cbc",
        name: "CBC & Liver Function Test (LFT)",
        category: "Blood Report",
        priority: "Recommended",
        why: "Ensures no hidden iron-deficiency anemia and screens liver/gallbladder enzymes causing nausea or bloat.",
        sampleFile: "CBC_LFT_DigestivePanel.pdf",
        sampleType: "Blood Panel",
        biomarkers: [
          { name: "Hemoglobin", value: "13.1 g/dL", pinPct: 40, ref: "12.0–16.0 g/dL", status: "normal", note: "No anemia from chronic irritation." },
          { name: "ALT / SGPT (Liver)", value: "26 U/L", pinPct: 36, ref: "7–45 U/L", status: "normal", note: "Healthy liver enzyme profile." }
        ],
        findingNote: "Clean systemic labs support straightforward acid-control + meal-timing protocol."
      },
      {
        id: "gi_usg",
        name: "Abdominal Ultrasound (Whole Abdomen)",
        category: "Imaging / Ultrasound",
        priority: "Optional",
        why: "Rules out gallstones or fatty liver that often mimic stubborn upper-stomach heaviness.",
        sampleFile: "Abdomen_Ultrasound_Report.pdf",
        sampleType: "Imaging",
        biomarkers: [
          { name: "Gallbladder", value: "Clear (No Stones)", pinPct: 24, ref: "Clear", status: "normal", note: "Normal thin wall." },
          { name: "Liver Echotexture", value: "Normal", pinPct: 28, ref: "Normal", status: "normal", note: "No significant fat deposition." }
        ],
        findingNote: "Clean ultrasound narrows symptoms cleanly to LES acid reflux."
      }
    ],
    mechanismSteps: [
      { title: "Valve Trigger Relaxation", desc: "Spicy fats, caffeine, late heavy dinners, or lying flat loosen the circular Lower Esophageal Sphincter (LES) trapdoor." },
      { title: "Pressure Pushes Acid Up", desc: "Full stomach pressure squeezes harsh bubbling gastric acid upward past the lax valve ring." },
      { title: "Esophageal Lining Irritation", desc: "Unlike the stomach, the delicate esophagus has NO protective mucus armor — acid splashes sting and redden tissue." },
      { title: "Heartburn & Sour Throat", desc: "Nerves send a burning chest sensation upward, often accompanied by sour liquid taste and throat clearing." }
    ],
    progressionStages: [
      { upto: 25, label: "Stage 0: Tight Valve Seal", badge: "Healthy Stomach", caption: "Strong muscular LES ring stays snugly closed, keeping bubbling digestive acid safely inside the stomach pouch." },
      { upto: 50, label: "Stage 1: Occasional Trigger Relaxation", badge: "Mild Reflux", caption: "Brief post-dinner relaxation lets minor gas and mild mist escape after heavy or late spicy meals." },
      { upto: 78, label: "Stage 2: Current Finding (LA Grade A Irritation)", badge: "Current Finding", caption: "Weakened valve lets acidic splash droplets irritate and redden the lower esophagus — causing burning & sour taste." },
      { upto: 100, label: "Stage 3: Untreated Chronic Erosion", badge: "Untreated Risk", caption: "Frequent acid exposure deepens inflammation and sensitivity — prevented easily via meal timing, wedge sleep & meds." }
    ],
    hotspots: [
      { id: "les", label: "LES Valve Ring", text: "Muscular gateway that prevents upward reflux; temporarily relaxed during flares." },
      { id: "esophagus", label: "Lower Esophagus Lining", text: "Reddened Grade-A surface irritated by rising stomach acid droplets." },
      { id: "acid", label: "Gastric Acid Pool", text: "Essential for digesting food inside stomach, painful only when escaping upward." },
      { id: "antrum", label: "Stomach Antrum", text: "Mild surface gastritis increases post-meal bloating and sensitivity." }
    ],
    medicines: [
      {
        name: "PPI (e.g., Pantoprazole 40 mg / Omeprazole 20 mg)",
        category: "Acid Pump Suppressor",
        rx: "Rx / OTC Course",
        purpose: "Calmly shuts down excess acid pumps so reddened esophageal lining gets uninterrupted time to heal.",
        dosage: "Taken 30–45 minutes BEFORE breakfast for best action (4–8 week physician-guided course).",
        caution: "Avoid stopping abruptly without tapering if taken long-term (prevents rebound acid surge)."
      },
      {
        name: "Alginate Raft Antacid Liquid",
        category: "Fast Barrier Relief",
        rx: "OTC",
        purpose: "Creates a gentle floating foam barrier on top of stomach contents right after meals & bedtime.",
        dosage: "After meals & before bed for rapid burning relief without altering daily acid balance.",
        caution: "Separate from other pills by 1–2 hours so absorption isn't blocked."
      },
      {
        name: "Famotidine (H2 Blocker 20 mg)",
        category: "Nighttime Acid Control",
        rx: "OTC / Rx",
        purpose: "Gentle alternative or bedtime add-on to block nighttime stomach acid surges.",
        dosage: "Before dinner/bed as advised by doctor.",
        caution: "Check kidney dosing if applicable."
      }
    ],
    doctors: [
      { initials: "RN", name: "Dr. Rajiv Nair", specialty: "Gastroenterologist & Hepatologist", hospital: "DigestCare Endoscopy Center", exp: "17 yrs", rating: "4.9", fee: "$48 / ₹1,000", next: "Today, 3:30 PM" },
      { initials: "KL", name: "Dr. Kavita Lal", specialty: "Clinical Gut Dietitian", hospital: "GutBalance Nutrition Studio", exp: "10 yrs", rating: "4.8", fee: "$30 / ₹700", next: "Tomorrow, 11:00 AM" },
      { initials: "BT", name: "Dr. Ben Thomas", specialty: "ENT (Laryngopharyngeal Reflux)", hospital: "Voice & Throat Clinic", exp: "13 yrs", rating: "4.7", fee: "$42 / ₹900", next: "Thu, 4:00 PM" }
    ],
    diet: {
      summary: "Small, soothing, low-fat alkaline meals keep stomach pressure gentle so the LES valve stays closed naturally.",
      hydration: "Sip room-temperature water steadily BETWEEN meals rather than gulping huge bottles alongside heavy food.",
      meals: [
        { time: "08:00 AM", tag: "Breakfast", title: "Warm Oatmeal with Banana & Almond Milk", desc: "Naturally alkaline fiber coats the stomach gently and absorbs excess acid." },
        { time: "11:00 AM", tag: "Mid-Morning", title: "Papaya / Melon Bowl + Chamomile Tea", desc: "Low-acid fruits packed with soothing digestive enzymes (papain)." },
        { time: "01:30 PM", tag: "Lunch", title: "Soft Rice + Moong Dal + Steamed Zucchini", desc: "Low-fat, non-spicy lunch empties swiftly without bloating." },
        { time: "04:30 PM", tag: "Evening Snack", title: "Roasted Makhana / Crackers + Coconut Water", desc: "Absorbs idle stomach acid during long afternoon gaps." },
        { time: "07:00 PM", tag: "Dinner", title: "Early Light Khichdi / Grilled Fish + Greens", desc: "Finished at least 3 full hours before bedtime — #1 lifestyle trick!" }
      ],
      eat: ["Oatmeal, whole-grain toast & brown rice", "Bananas, melons, papaya & pears (low acid)", "Ginger tea, fennel (saunf) water & coconut water", "Steamed green beans, cucumber & bottle gourd", "Lean proteins (egg whites, tofu, steamed fish, moong)"],
      avoid: ["Spicy curries, red chili, black pepper excess & raw onion", "Citrus juices, tomatoes, vinegar & carbonated sodas", "Deep-fried foods, heavy cream & chocolate", "Strong coffee on an empty stomach & alcohol", "Mint / peppermint (ironically relaxes the LES valve!)"]
    },
    precautions: {
      dos: [
        "Finish dinner at least 3 hours before lying flat in bed.",
        "Sleep on your LEFT side — stomach anatomy curves lower on the left, keeping acid pooled away from the valve!",
        "Elevate head of bed by 15 cm (6 inches) using a sloped foam wedge pillow.",
        "Eat 4–5 smaller meals and chew thoroughly instead of 2 huge heavy meals."
      ],
      donts: [
        "Do NOT lie down, slouch heavily on a sofa, or bend sharply right after eating.",
        "Avoid tight belts, shapewear, or high-compression waistbands pressing on the stomach.",
        "Stop smoking & limit late-night painkillers (NSAIDs like ibuprofen irritate stomach lining)."
      ],
      redFlags: [
        "Difficulty swallowing food or feeling food stuck in chest",
        "Black tarry stools or vomiting blood / coffee-ground material",
        "Unexplained weight loss or persistent vomiting >48 hours",
        "Chest burning appearing specifically during brisk walking/stairs (check heart!)"
      ]
    },
    products: [
      {
        category: "Wedge Pillow for Acid Reflux Sleep",
        purpose: "Uses pure gravity overnight to keep stomach acid comfortably down below the LES valve.",
        tip: "A gradual 18–20 cm (7–8 inch) full-torso wedge works far better than stacking 3 neck-bending regular pillows.",
        brands: [
          { brand: "MedCline", model: "Reflux Relief System (Left-Side)", rating: "4.9 ★", price: "₹14,999+", top: true, why: "Clinically validated arm-pocket wedge engineered specifically to prevent sliding during side sleep.", tags: ["Clinically Proven", "Left-Side Ready", "No Slide"] },
          { brand: "Avana / Helix", model: "Kind Bed / Comfort Wedge 7\"", rating: "4.7 ★", price: "₹2,499–₹4,999", top: false, why: "Memory-foam topped breathable bamboo wedge ideal for nightly GERD & snoring relief.", tags: ["Memory Foam", "Bamboo Cover", "7-Inch Slope"] },
          { brand: "Frido / Kemei", model: "Orthopedic Wedge Cushion", rating: "4.5 ★", price: "₹1,299–₹1,999", top: false, why: "Popular affordable Indian wedge for both bedroom elevation and laptop backrest.", tags: ["Value Pick", "Dual Use", "Washable"] }
        ]
      },
      {
        category: "Alginate Raft Reflux Relief (Natural Barrier)",
        purpose: "Physical seaweed-based floating shield that stops acid splashes gently right after trigger meals.",
        tip: "Take immediately after meals without chasing down with big gulps of water so the raft floats cleanly.",
        brands: [
          { brand: "Gaviscon Advance", model: "UK Sodium Alginate Liquid", rating: "4.9 ★", price: "₹240–₹599", top: true, why: "Double-strength alginate raft prized by Indian ENT & GI doctors for throat/chest reflux relief.", tags: ["High Alginate", "Doctor Favorite", "Fast Raft"] },
          { brand: "Reflux Gourmet", model: "Natural Vanilla/Mint Rescue", rating: "4.8 ★", price: "₹1,499–₹2,400", top: false, why: "All-natural drug-free alginate supplement safe for frequent post-meal comfort.", tags: ["Drug-Free", "Clean Label", "Portable"] },
          { brand: "Gelusil / Digene", model: "Cooling Gel Antacid", rating: "4.4 ★", price: "₹120–₹260", top: false, why: "Trusted Indian fast-acting budget option for occasional mild acidity spikes & gas.", tags: ["Accessible", "Anti-Gas", "Quick Calm"] }
        ]
      },
      {
        category: "Gentle Digestive Teas & Gut-Friendly Beverages",
        purpose: "Soothes post-meal fullness and replaces reflux-triggering espresso or soda.",
        tip: "Avoid peppermint tea (it relaxes the valve); choose chamomile, ginger, or slippery elm instead.",
        brands: [
          { brand: "Traditional Medicinals", model: "Throat Coat / Chamomile-Ginger", rating: "4.8 ★", price: "₹399–₹699", top: true, why: "Organic soothing slippery-elm & marshmallow root herbal blends that coat irritated tissue.", tags: ["Organic", "Caffeine-Free", "Coating Effect"] },
          { brand: "Organic India / Twinings", model: "Pure Chamomile / Tulsi Ginger", rating: "4.7 ★", price: "₹180–₹380", top: false, why: "Clean Indian zero-acid evening tea supporting calm digestion and deeper sleep.", tags: ["Zero Acid", "Sleep Friendly", "Pure Herbs"] },
          { brand: "HealthAde / Low-Acid", model: "Tyler's Acid-Free Coffee", rating: "4.5 ★", price: "₹650–₹1,199", top: false, why: "Specially roasted acid-reduced coffee for mornings when you don't want to quit coffee completely.", tags: ["Acid-Free", "Gentle Roast", "Smooth"] }
        ]
      }
    ]
  },

  snoring: {
    id: "snoring",
    title: "Snoring & Upper Airway Narrowing (Sleep Apnea Screen)",
    shortName: "Snoring & Airway Narrowing",
    system: "ENT / Upper Airway & Sleep",
    severityLabel: "Mild–Moderate — Very Common & Manageable",
    severityClass: "severity-mod",
    urgency: "Home care for mild snoring; ENT / Sleep study if gasping or heavy daytime sleepiness",
    specialty: "ENT Specialist & Sleep Medicine Physician",
    triageNote: "Snoring happens when air squeezes past relaxed soft-palate, tongue base, or congested nasal tissues during sleep. Most mild cases improve dramatically with side-sleeping, nasal care, and evening habits — sleep study is advised only if choking/gasping pauses occur.",
    keywords: ["snoring", "snore", "snores", "sleep apnea", "apnea", "mouth breathing", "loud breathing", "snort", "vibrating throat", "snoring problem"],
    modelTitle: "3D Upper Airway & Throat — Soft Palate Vibration Cutaway",
    summary: "Snoring occurs when the nasal passage or throat airway behind the tongue and soft palate narrows during deep sleep. Turbulent inhaled air causes relaxed throat tissues (soft palate & uvula) to flutter and vibrate — producing the snoring sound.",
    differential: [
      { name: "Primary Snoring (Soft Palate Vibration)", score: 78, note: "Most common cause — worsens lying flat on back, with nasal blockage, or alcohol." },
      { name: "Nasal Congestion / Deviated Septum", score: 46, note: "Blocked nose forces mouth breathing, dramatically increasing throat flutter." },
      { name: "Obstructive Sleep Apnea (OSA)", score: 28, note: "Check via Sleep Study if you wake gasping, have high BP, or severe morning fatigue." },
      { name: "Enlarged Tonsils / Acid Reflux Irritation", score: 16, note: "Swollen throat tissue narrows airway space further." }
    ],
    tests: [
      {
        id: "snore_sleep",
        name: "Home Sleep Study (Level 3 Polysomnography)",
        category: "Sleep Test",
        priority: "Recommended",
        why: "Measures overnight oxygen dips, breathing pauses (AHI score), and snoring decibels comfortably at home.",
        sampleFile: "Home_Sleep_Study_AHI.pdf",
        sampleType: "Sleep Report",
        biomarkers: [
          { name: "AHI (Breathing Pauses/hr)", value: "6.4 / hr", pinPct: 58, ref: "< 5.0 / hr", status: "borderline", note: "Borderline mild airway narrowing — strongly responsive to side-sleep & nasal care." },
          { name: "Lowest Oxygen (SpO2)", value: "91%", pinPct: 62, ref: "> 92%", status: "borderline", note: "Brief minor nighttime dips during back sleeping." },
          { name: "Avg Snore Index", value: "Moderate", pinPct: 64, ref: "Minimal", status: "borderline", note: "Peak vibration between 2 AM–4 AM (REM supine sleep)." }
        ],
        findingNote: "Borderline mild AHI responds very well to positional therapy, nasal clearance, and healthy neck/weight balance."
      },
      {
        id: "snore_ent",
        name: "ENT Nasal & Throat Check (Endoscopy / X-Ray)",
        category: "Imaging / Scope",
        priority: "Optional",
        why: "Quick 2-minute check for deviated septum, swollen turbinates, polyps, or enlarged tonsils.",
        sampleFile: "ENT_Nasal_Airway_Note.pdf",
        sampleType: "Imaging",
        biomarkers: [
          { name: "Nasal Airway Passage", value: "Mild Turbinate Swelling", pinPct: 60, ref: "Open Clear", status: "borderline", note: "Allergic congestion slightly increases nasal resistance." },
          { name: "Soft Palate / Uvula", value: "Mildly Elongated", pinPct: 58, ref: "Normal Tone", status: "borderline", note: "Prone to vibration when muscles relax in supine sleep." }
        ],
        findingNote: "No severe anatomical blockage or mass; conservative nasal + sleep posture measures help strongly."
      },
      {
        id: "snore_blood",
        name: "Thyroid (TSH), CBC & HbA1c Screen",
        category: "Blood Report",
        priority: "Optional",
        why: "Hypothyroidism and elevated sugar/BMI can increase tongue/throat tissue fullness and fatigue.",
        sampleFile: "Snoring_TSH_CBC_Panel.pdf",
        sampleType: "Blood Panel",
        biomarkers: [
          { name: "TSH (Thyroid)", value: "3.1 mIU/L", pinPct: 44, ref: "0.4–4.5 mIU/L", status: "normal", note: "Normal thyroid function." },
          { name: "Hemoglobin", value: "14.1 g/dL", pinPct: 42, ref: "12.0–16.0 g/dL", status: "normal", note: "Healthy oxygen-carrying blood count." }
        ],
        findingNote: "Clean blood screen focuses attention squarely on upper airway mechanics and sleep position."
      }
    ],
    mechanismSteps: [
      { title: "Airway Muscle Relaxation", desc: "As you enter deep sleep, throat muscles, soft palate, and the base of the tongue naturally loosen." },
      { title: "Nasal Blockage & Back-Sleeping", desc: "Sleeping flat on your back lets gravity pull the tongue backward while a stuffy nose forces mouth breathing." },
      { title: "Airflow Squeezes Faster", desc: "Inhaled oxygen accelerates through the narrowed throat gap, dropping air pressure and pulling soft walls together." },
      { title: "Tissue Flutter = Snoring Sound", desc: "The soft palate and uvula vibrate rapidly like a reed with every breath — creating vibrating snoring waves and morning dry throat." }
    ],
    progressionStages: [
      { upto: 25, label: "Stage 0: Wide Silent Airway", badge: "Clear Breathing", caption: "Open nasal cavity and firm throat tone allow smooth cyan oxygen streams to pass silently all night." },
      { upto: 50, label: "Stage 1: Mild Vibration (Light Snoring)", badge: "Mild Snoring", caption: "Slight nasal stuffiness or back-sleeping lets the soft palate flutter gently without major oxygen drop." },
      { upto: 78, label: "Stage 2: Current Finding (Narrowed Airway)", badge: "Airway Narrowed", caption: "Tongue base and soft palate crowd the throat gap; fast turbulent air produces pulsing amber vibration rings." },
      { upto: 100, label: "Stage 3: Severe Collapse (Sleep Apnea Risk)", badge: "Apnea Risk", caption: "Near-complete pause blocks airflow momentarily until brain triggers a gasp — strongly treatable via CPAP or ENT care." }
    ],
    hotspots: [
      { id: "nasal", label: "Nasal Cavity", text: "Swollen lining or deviated septum restricts nose breathing and worsens mouth snoring." },
      { id: "palate", label: "Soft Palate & Uvula", text: "Flexible roof-of-mouth tissue that flutters and generates the snoring sound." },
      { id: "tongue", label: "Tongue Base", text: "Falls slightly backward when sleeping flat on the back, narrowing the throat space." },
      { id: "airway", label: "Pharynx Airflow Gap", text: "Main breathing tunnel carrying oxygen toward lungs; narrows visibly during snoring." }
    ],
    medicines: [
      {
        name: "Saline Nasal Spray / Steam Rinse (e.g., Otrivin Breathe Clean / Nasoclear)",
        category: "Safe Daily Nasal Opener",
        rx: "OTC",
        purpose: "Flushes dust, allergens, and dry mucus before bed so nose breathing stays clear and silent.",
        dosage: "2 gentle sprays in each nostril 15 min before sleep (non-habit-forming).",
        caution: "Prefer pure isotonic/hypertonic saline for daily use — avoid medicated decongestant sprays >3–5 days straight!"
      },
      {
        name: "Steroid Nasal Spray (e.g., Fluticasone / Mometasone)",
        category: "Allergy / Turbinate Swelling Relief",
        rx: "Rx / Pharmacist",
        purpose: "Calmly shrinks swollen allergic nasal tissue over 1–2 weeks to widen nasal airflow.",
        dosage: "As directed by ENT doctor, angled slightly away from the center nasal wall.",
        caution: "Report frequent nosebleeds; safe mainly for allergic/chronic nasal blockage."
      },
      {
        name: "Warm Honey-Ginger Throat Soother (Home Aid)",
        category: "Dry Throat Comfort",
        rx: "Home Care",
        purpose: "Coats dry throat lining irritated overnight by mouth breathing.",
        dosage: "1 tsp warm honey in lukewarm water after brushing? Better before brushing teeth or warm plain water.",
        caution: "Do not give honey to children under 1 year."
      }
    ],
    doctors: [
      { initials: "SG", name: "Dr. Sanjay Gupta", specialty: "Senior ENT Surgeon (Snoring & Sinus)", hospital: "Apollo ENT & Sleep Clinic", exp: "17 yrs", rating: "4.9", fee: "₹1,000", next: "Today, 5:30 PM" },
      { initials: "NR", name: "Dr. Nisha Reddy", specialty: "Pulmonologist & Sleep Specialist", hospital: "BreatheWell Sleep Lab", exp: "13 yrs", rating: "4.9", fee: "₹1,200", next: "Tomorrow, 11:00 AM" },
      { initials: "PK", name: "Dr. Pradeep Kumar", specialty: "ENT Specialist (Endoscopy)", hospital: "City Care ENT Centre", exp: "11 yrs", rating: "4.8", fee: "₹700", next: "Today, 7:00 PM" }
    ],
    diet: {
      summary: "Keep dinners light, low-mucus, and finished 2–3 hours before sleep so upper-throat tissue stays calm and reflux-free.",
      hydration: "Sip 2.5 L warm/room-temp water across the day — hydrated throat lining vibrates less loudly and resists morning dryness.",
      meals: [
        { time: "08:00 AM", tag: "Breakfast", title: "Warm Oats / Poha + Ginger Tea", desc: "Light morning fuel that avoids heavy mucus buildup." },
        { time: "11:00 AM", tag: "Mid-Morning", title: "Pineapple / Orange / Papaya Bowl", desc: "Vitamin C & bromelain soothe swollen nasal/sinus linings." },
        { time: "01:30 PM", tag: "Lunch", title: "Dal + Roti + Sabzi + Salad (Light Oil)", desc: "Steady daytime energy while supporting gentle healthy weight balance." },
        { time: "05:00 PM", tag: "Evening Snack", title: "Roasted Chana + Warm Tulsi-Ginger Tea", desc: "Helps open nasal passages naturally before evening." },
        { time: "07:30 PM", tag: "Dinner", title: "Light Moong Dal Khichdi / Veg Soup (NO Heavy Dairy)", desc: "Finishing 2–3 hrs early avoids stomach pressure pushing up on throat." }
      ],
      eat: ["Warm ginger, tulsi, turmeric & peppermint-free herbal tea", "Vitamin C fruits (amla, orange, guava, kiwi)", "Light high-fiber dals, veggies & lean protein", "Extra-virgin olive oil & nuts (omega-3 anti-inflammatory)", "Warm water / steam inhalation before bed"],
      avoid: ["Alcohol within 4 hours of bedtime (major snoring trigger!)", "Heavy late-night spicy/fried dinners", "Excess thick milk, ice cream & cold curd right at bedtime", "Sleeping pills / sedatives without doctor approval", "Smoking or vaping (swells throat tissue fast!)"]
    },
    precautions: {
      dos: [
        "Sleep on your SIDE instead of flat on your back — this single habit cuts snoring by up to 50%!",
        "Elevate your head/upper torso gently (10–15 cm) using a supportive wedge or contoured pillow.",
        "Take 5 minutes of warm steam inhalation or saline nasal rinse before sleeping if nose feels stuffy.",
        "Try 5 minutes of simple tongue/throat exercises daily (repeat loud vowels A-E-I-O-U & press tongue flat against roof of mouth).",
        "Even a modest 3–5% weight reduction opens throat circumference noticeably."
      ],
      donts: [
        "Do NOT sleep flat on your back on a thin flat pillow.",
        "Avoid alcohol, heavy fried food, or sleeping medicines right before bed.",
        "Do not overuse medicated decongestant nasal sprays beyond 4–5 consecutive days (causes rebound blockage)."
      ],
      redFlags: [
        "Partner notices breathing completely STOPS for 10+ seconds followed by loud gasping/choking",
        "Severe uncontrollable daytime sleepiness (dozing off while driving!)",
        "Waking up repeatedly with pounding morning headaches & racing heart",
        "High blood pressure that stays stubbornly elevated despite medicines"
      ]
    },
    products: [
      {
        category: "Nasal Breathing Strips & Saline Spray",
        purpose: "Physically lifts nasal wings open from outside — instantly easier nose breathing without medicines.",
        tip: "Wash and dry nose skin cleanly before applying strips so they stick snugly all night.",
        brands: [
          { brand: "Breathe Right / 3M", model: "Extra Clear Nasal Strips", rating: "4.8 ★", price: "₹450–₹899", top: true, why: "Flexible spring-band design widens nasal passages up to 31% for calmer nose breathing.", tags: ["Drug-Free", "Instant Open", "Skin Safe"] },
          { brand: "Otrivin Breathe Clean", model: "Isotonic Sea-Water Saline Spray", rating: "4.7 ★", price: "₹220–₹349", top: false, why: "Safe daily Indian chemist staple to clear dust/pollution before sleep with zero addiction risk.", tags: ["Daily Safe", "No Rebound", "Allergy Wash"] },
          { brand: "Dr. Morepen / Nasoclear", model: "Saline Nasal Mist", rating: "4.5 ★", price: "₹85–₹160", top: false, why: "Affordable gentle hydration mist stocked at pharmacies across India.", tags: ["Budget Pick", "Gentle Mist", "Travel Ready"] }
        ]
      },
      {
        category: "Anti-Snore Contoured Wedge & Cervical Pillow",
        purpose: "Keeps head/neck slightly elevated and makes comfortable side-sleeping effortless.",
        tip: "Avoid ultra-high rigid pillows that bend the chin toward the chest (that actually worsens snoring!).",
        brands: [
          { brand: "Frido", model: "Dual Contour / Wedge Sleep Pillow", rating: "4.7 ★", price: "₹1,499–₹2,799", top: true, why: "Popular Indian ergonomic memory-foam wedge keeping airways neutrally aligned for side & elevated sleep.", tags: ["Indian Favorite", "Washable Cover", "Side Sleep"] },
          { brand: "SleepyCat / Wakefit", model: "Memory Foam Cervical Support", rating: "4.6 ★", price: "₹899–₹1,699", top: false, why: "Breathable open-cell foam supports neck curvature without overheating in Indian summers.", tags: ["Cooling Gel", "Budget Friendly", "Trial Ready"] },
          { brand: "MyPillow / Tempur", model: "Ergonomic Neck Alignment Pillow", rating: "4.8 ★", price: "₹4,999–₹9,999", top: false, why: "Long-lasting pressure-relieving foam holding ideal jaw/neck angle all night.", tags: ["Premium", "Durable", "Neck Support"] }
        ]
      },
      {
        category: "Bedroom Humidifier & Air Purifier (Indian AQI)",
        purpose: "Moisturizes dry AC bedroom air and removes dust allergens causing night nasal blockage.",
        tip: "Keep bedroom humidity around 45–55% and clean humidifier water tank every 2 days.",
        brands: [
          { brand: "Philips India", model: "Series 1000 / AC1215 HEPA Purifier", rating: "4.8 ★", price: "₹9,999–₹14,999", top: true, why: "Whisper-quiet night mode strips PM2.5 dust that swells nasal linings overnight.", tags: ["Night Mode", "True HEPA", "India Service"] },
          { brand: "Agaro / Honeywell", model: "Ultrasonic Cool-Mist Humidifier", rating: "4.5 ★", price: "₹1,799–₹3,299", top: false, why: "Stops dry throat waking in air-conditioned rooms across Indian cities.", tags: ["Quiet Mist", "Value Pick", "Easy Refill"] },
          { brand: "ResMed (If Apnea Diagnosed)", model: "AirSense 10 AutoSet CPAP", rating: "4.9 ★", price: "₹45,000–₹68,000", top: false, why: "Gold-standard gentle air pressure machine ONLY if a sleep doctor confirms moderate/severe OSA.", tags: ["Rx Sleep Device", "Auto Pressure", "Clinic Leader"] }
        ]
      }
    ]
  },

  headache: {
    id: "headache",
    title: "Migraine / Tension Headache (Vascular & Nerve Irritation)",
    shortName: "Migraine / Tension Headache",
    system: "Neurological / Head & Brain",
    severityLabel: "Mild–Moderate — Trigger Manageable",
    severityClass: "severity-mod",
    urgency: "Rest & hydrate for mild cases; Neurologist visit if frequent (>4/month) or worsening",
    specialty: "Neurologist & Headache Specialist",
    triageNote: "Throbbing head pain with screen/light sensitivity or neck tension typically points to Tension Headache or Migraine. Imaging (CT/MRI) is NOT needed for mild occasional episodes without red-flag neurological symptoms.",
    keywords: ["headache", "migraine", "head pain", "temple pain", "throbbing head", "forehead pain", "screen headache", "tension headache", "aura", "light sensitivity", "sinus headache"],
    modelTitle: "3D Brain & Cerebral Vessels — Trigeminal Pain Signaling",
    summary: "Headaches often occur when surface blood vessels gently dilate and irritate surrounding trigeminal pain nerves, amplified by dehydration, skipped meals, eye strain, poor sleep, or neck muscle tension.",
    differential: [
      { name: "Migraine Without Aura", score: 74, note: "One-sided throbbing, light/screen sensitivity, relieved by dark quiet rest." },
      { name: "Tension-Type Headache", score: 52, note: "Band-like forehead/neck pressure tied to screen posture & stress." },
      { name: "Dehydration / Eye-Strain Headache", score: 34, note: "Common with low water intake or prolonged phone/laptop work." },
      { name: "Sinus Headache", score: 18, note: "Check if accompanied by thick nasal discharge or facial fullness." }
    ],
    tests: [
      {
        id: "ha_bp_eye",
        name: "Blood Pressure Check & Eye Vision Screen",
        category: "Basic Vitals",
        priority: "Recommended",
        why: "Simple BP check rules out hypertension headaches; eye test catches hidden screen power strain.",
        sampleFile: "BP_Vision_Screen_Note.pdf",
        sampleType: "Vitals",
        biomarkers: [
          { name: "Blood Pressure", value: "118 / 76 mmHg", pinPct: 36, ref: "< 120/80 mmHg", status: "normal", note: "Healthy normal reading." },
          { name: "Vision / Eye Strain", value: "Mild Focusing Fatigue", pinPct: 58, ref: "Clear Comfortable", status: "borderline", note: "Common after 6+ hours of close screen viewing." }
        ],
        findingNote: "Normal blood pressure is reassuring; regular 20-20-20 eye breaks often cut tension headaches sharply."
      },
      {
        id: "ha_blood",
        name: "CBC, Vitamin B12, Vitamin D & TSH",
        category: "Blood Report",
        priority: "Optional",
        why: "Low iron/B12/Vitamin D and dehydration trigger recurring fatigue headaches.",
        sampleFile: "Headache_Wellness_Lab.pdf",
        sampleType: "Blood Panel",
        biomarkers: [
          { name: "Hemoglobin", value: "12.9 g/dL", pinPct: 40, ref: "12.0–16.0 g/dL", status: "normal", note: "No significant anemia." },
          { name: "25-OH Vitamin D", value: "23 ng/mL", pinPct: 68, ref: "30–100 ng/mL", status: "borderline", note: "Mildly low — common contributor to fatigue & soreness." }
        ],
        findingNote: "Mildly low Vitamin D is very common in India and easily corrected under physician guidance."
      },
      {
        id: "ha_mri",
        name: "Brain MRI (Only if Chronic / Red Flags)",
        category: "Imaging / MRI",
        priority: "Optional",
        why: "Not needed for typical occasional headaches; reserved for sudden new severe or neurological symptoms.",
        sampleFile: "Brain_MRI_Normal_Screen.pdf",
        sampleType: "Imaging",
        biomarkers: [
          { name: "Brain Parenchyma", value: "Normal Clear", pinPct: 24, ref: "Normal", status: "normal", note: "No mass, bleed, or raised pressure." }
        ],
        findingNote: "Clean MRI confirms primary benign headache — focus on trigger prevention & sleep."
      }
    ],
    mechanismSteps: [
      { title: "Trigger Activation", desc: "Bright screens, skipped meals, dehydration, poor sleep, or neck tightness lower the brain's pain threshold." },
      { title: "Trigeminal Nerve Signaling", desc: "Irritated nerves wrap around sensitive vessels on the brain's outer lining and release calming-resistant neuropeptides." },
      { title: "Vessel Dilation & Pulsing", desc: "Mild surface blood-vessel widening sends rhythmic throbbing signals synced to your heartbeat." },
      { title: "Light & Sound Sensitivity", desc: "Overstimulated sensory circuits make normal room light, screens, or phone volume feel uncomfortably intense." }
    ],
    progressionStages: [
      { upto: 25, label: "Stage 0: Calm Balanced Circuits", badge: "Healthy Baseline", caption: "Relaxed blood vessels and calm trigeminal nerves keep focus crisp and pain-free." },
      { upto: 50, label: "Stage 1: Early Aura / Tension Build-Up", badge: "Early Tension", caption: "Mild neck tightness, yawning, or eye fatigue signals an approaching headache window." },
      { upto: 78, label: "Stage 2: Current Throbbing Episode", badge: "Active Headache", caption: "Surface vessels pulse amber-crimson and trigeminal pathways fire rhythmic pain signals." },
      { upto: 100, label: "Stage 3: Severe Peak Migraine", badge: "Severe Episode", caption: "Intense throbbing with nausea & light sensitivity — best managed early with dark rest, water & doctor-guided meds." }
    ],
    hotspots: [
      { id: "cortex", label: "Cerebral Cortex", text: "Outer brain surface processing vision, focus, and sensory input." },
      { id: "vessels", label: "Surface Blood Vessels", text: "Mildly pulsing arterial branches amplifying rhythmic throbbing pain." },
      { id: "trigeminal", label: "Trigeminal Nerve Path", text: "Primary sensory cable carrying temple/forehead pain signals." },
      { id: "neck", label: "Brainstem & Neck Base", text: "Where screen-posture muscle tension often radiates upward into the head." }
    ],
    medicines: [
      {
        name: "Paracetamol (Acetaminophen) 500–650 mg",
        category: "First-Line Mild Relief",
        rx: "OTC",
        purpose: "Gentle relief for occasional tension or mild migraine episodes when taken early with water.",
        dosage: "Strictly within safe doctor-guided limits — avoid taking >10–12 days/month to prevent rebound headaches.",
        caution: "Avoid combining with multi-symptom cold tablets that also contain paracetamol."
      },
      {
        name: "Ibuprofen / Naproxen (Short-Term NSAID)",
        category: "Anti-Inflammatory Relief",
        rx: "OTC / Rx",
        purpose: "Helps dampen vascular/nerve inflammation during stronger throbbing flares.",
        dosage: "Take after light food with a full glass of water.",
        caution: "Avoid in acidity/ulcers, kidney disease, or empty stomach."
      },
      {
        name: "Magnesium Glycinate / Riboflavin (Prevention)",
        category: "Preventive Nutrient Support",
        rx: "OTC / Doctor Guided",
        purpose: "Evidence-backed supplements helping calm nerve excitability in recurring migraines.",
        dosage: "Discuss exact daily dose with a neurologist or physician.",
        caution: "Check kidney function before high-dose magnesium."
      }
    ],
    doctors: [
      { initials: "MS", name: "Dr. Mahendra Singh", specialty: "Neurologist & Migraine Specialist", hospital: "Apollo Neuro Institute", exp: "17 yrs", rating: "4.9", fee: "₹1,200", next: "Today, 4:30 PM" },
      { initials: "RJ", name: "Dr. Rashmi Joshi", specialty: "Ophthalmologist (Digital Eye Strain)", hospital: "ClearSight Eye Hospital", exp: "12 yrs", rating: "4.8", fee: "₹600", next: "Tomorrow, 10:30 AM" },
      { initials: "AK", name: "Dr. Amit Khanna", specialty: "General Physician (MD)", hospital: "CareFirst Family Clinic", exp: "10 yrs", rating: "4.7", fee: "₹500", next: "Today, 6:00 PM" }
    ],
    diet: {
      summary: "Consistent meal timing, steady water/electrolytes, and magnesium-rich foods prevent blood-sugar-drop headache triggers.",
      hydration: "Drink 2.5–3.0 L water steadily (add a pinch of lemon/electrolyte in hot Indian summers — dehydration is a #1 hidden trigger!).",
      meals: [
        { time: "08:00 AM", tag: "Breakfast", title: "Whole Oats / Upma + Soaked Almonds", desc: "Never skip breakfast — fasting drops blood sugar and sparks migraines." },
        { time: "11:00 AM", tag: "Mid-Morning", title: "Coconut Water + Banana / Apple", desc: "Natural potassium & hydration calm overactive nerve signals." },
        { time: "01:30 PM", tag: "Lunch", title: "Dal + Spinach Sabzi + 2 Roti + Curd", desc: "Rich in magnesium, folate & B2 riboflavin for headache prevention." },
        { time: "05:00 PM", tag: "Evening Snack", title: "Pumpkin Seeds + Ginger Herbal Tea", desc: "Ginger gently eases mild throbbing & nausea without caffeine overload." },
        { time: "08:00 PM", tag: "Dinner", title: "Light Khichdi / Paneer Veggie Bowl", desc: "Early balanced meal supports deep restorative sleep." }
      ],
      eat: ["Spinach, pumpkin seeds, almonds & bananas (magnesium)", "Coconut water, cucumber & plain water (hydration)", "Fresh ginger tea (natural anti-nausea/calming)", "Whole grains & regular timed meals", "Oily fish / flaxseed / walnuts (omega-3)"],
      avoid: ["Skipping meals or fasting too long", "Excess chai/coffee (>2–3 cups) or sudden withdrawal", "Aged cheese, MSG street food, processed meats & excess chocolate", "Alcohol (especially red wine/beer)", "Bright blue-light phone scrolling in dark rooms"]
    },
    precautions: {
      dos: [
        "Follow the 20-20-20 rule on laptops/phones: every 20 mins, look 20 feet away for 20 seconds.",
        "Place a cool gel eye mask / cold wet cloth on the forehead in a dim quiet room for 15 min.",
        "Maintain consistent sleep & wake times — even on weekends!",
        "Keep a quick 1-line Headache Diary (sleep, water, food, screen time) to spot your personal trigger."
      ],
      donts: [
        "Do NOT take painkillers daily — overuse triggers stubborn 'rebound headaches'.",
        "Avoid harsh midday sun glare without sunglasses and cap.",
        "Do not hunch your neck forward looking down at phones for long stretches."
      ],
      redFlags: [
        "Sudden 'thunderclap' worst headache of your life peaking in seconds!",
        "Headache with high fever, stiff neck, confusion, or vomiting",
        "New weakness/numbness on one side, slurred speech, or double vision",
        "Headache starting immediately after a head injury"
      ]
    },
    products: [
      {
        category: "Cold Gel Migraine Relief Cap / Eye Mask",
        purpose: "Gentle 360° cooling compression calms pulsing surface vessels drug-free in 10–15 minutes.",
        tip: "Keep inside the fridge (not rock-hard freezer) for comfortable instant relief.",
        brands: [
          { brand: "Frido / TheraICE", model: "360° Cold Relief Migraine Cap", rating: "4.8 ★", price: "₹899–₹1,999", top: true, why: "Soft stretchy blackout sleeve blocks harsh room light while gently cooling temples & forehead.", tags: ["Light Block", "360° Cool", "Reusable"] },
          { brand: "Romsons / Dr. Trust", model: "Cooling Gel Eye & Forehead Pack", rating: "4.5 ★", price: "₹249–₹499", top: false, why: "Easy affordable household ice pack stocked across Indian pharmacies.", tags: ["Budget Pick", "Soft Gel", "Quick Cool"] },
          { brand: "Amrutanjan / Tiger Balm", model: "Roll-On Headache Balm", rating: "4.6 ★", price: "₹75–₹160", top: false, why: "Classic Indian cooling menthol roll-on soothing temple tension on the go.", tags: ["Pocket Size", "Fast Cool", "Trusted"] }
        ]
      },
      {
        category: "Blue-Light / Anti-Glare Computer Glasses",
        purpose: "Reduces harsh LED flicker & squinting glare during long office/phone hours.",
        tip: "Get your eye power checked once a year — even a tiny -0.50 power causes daily headaches!",
        brands: [
          { brand: "Lenskart", model: "Blu Zero Power / Prescription Lens", rating: "4.7 ★", price: "₹999–₹2,499", top: true, why: "Widely accessible Indian stores offering free eye test + lightweight anti-glare frames.", tags: ["Free Eye Test", "Anti-Glare", "India Wide"] },
          { brand: "Crizal / Essilor", model: "Prevencia UV/Blue Cut", rating: "4.9 ★", price: "₹2,500–₹5,500", top: false, why: "Optical-grade clarity & scratch protection loved by optometrists.", tags: ["Optician Grade", "Crystal Clear", "UV Guard"] },
          { brand: "Titan Eye+", model: "Screen Guard Blue Filter", rating: "4.6 ★", price: "₹1,200–₹2,999", top: false, why: "Trusted Tata build quality & durable comfortable nose pads.", tags: ["Lightweight", "Tata Trust", "Warranty"] }
        ]
      },
      {
        category: "Hydration & Preventive Magnesium Supplements",
        purpose: "Prevents dehydration headaches and supports calm nerve balance.",
        tip: "Check FSSAI seal & consult your doctor if taking regular prescriptions.",
        brands: [
          { brand: "Fast&Up / Enerzal", model: "Reload Low-Sugar Electrolytes", rating: "4.7 ★", price: "₹280–₹450", top: true, why: "Refreshing instant hydration boost for hot commutes or screen-heavy office days.", tags: ["Low Sugar", "Quick Hydrate", "Travel Tube"] },
          { brand: "Carbamide Forte / HealthKart", model: "Magnesium Glycinate 550 mg", rating: "4.5 ★", price: "₹499–₹799", top: false, why: "Gentle non-laxative magnesium form widely used for sleep & tension comfort.", tags: ["Gentle Gut", "Veg Caps", "Sleep Aid"] },
          { brand: "Naturaltein / Wellbeing Nutrition", model: "Melts Rest / Calm Strips", rating: "4.4 ★", price: "₹499–₹699", top: false, why: "Convenient sugar-free oral strips for evening relaxation.", tags: ["Zero Water", "Clean Label", "Portable"] }
        ]
      }
    ]
  }
};
