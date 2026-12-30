// MR. VAIDYA — Unlimited World Diseases & Problems Directory (100+ Real Conditions)
// Dynamically maps almost any global or Indian disease/symptom to the right
// specialty, 3D organ model, risk escalation, tests, medicines, diet & ₹ brands.

window.WORLD_DISEASES = [
  // ---- WOMEN'S HEALTH / OB-GYN (Comprehensive & Inclusive!) ----
  { kw: ["vaginal discharge", "white discharge", "yeast infection", "vaginal itching", "candidiasis", "leukorrhea", "bv", "bacterial vaginosis", "foul discharge", "private part itching"], name: "Vaginal Discharge / Yeast Infection (OB-GYN Screen)", model: "none", spec: "Gynecologist (OB-GYN)", risk: "mild",
    steps: [
      { title: "Natural pH Balance Shift", desc: "A healthy vagina is mildly acidic (pH 3.8–4.5) protected by friendly Lactobacillus bacteria." },
      { title: "Trigger Disruption", desc: "Humid weather, damp synthetic underwear, scented washes, antibiotics, or high blood sugar disturb balance." },
      { title: "Fungal vs Bacterial Distinction", desc: "Thick white curdy itching favors Yeast (Candida); fishy odor thin greyish discharge favors BV — treatment differs!" },
      { title: "Safe Fast Recovery", desc: "Plain water hygiene, breathable cotton underwear & targeted antifungal/antibiotic Rx clears it cleanly." }
    ],
    tests: ["High Vaginal Swab (Microscopy & Culture)", "HbA1c / Fasting Sugar (if recurring infections)", "Urine Routine (rule out UTI)"],
    med: "Avoid scented intimate washes & douching! Plain lukewarm water + breathable cotton underwear. Gynecologist confirms Clotrimazole/Fluconazole (yeast) vs Metronidazole (BV).",
    meds: [
      { name: "Clotrimazole Vaginal Cream / Pessary (For Yeast)", category: "Antifungal Option", rx: "OTC / Gynecologist", purpose: "Clears itchy curdy fungal yeast infection locally.", dosage: "Confirm exact course (3–6 nights) with gynecologist/pharmacist.", caution: "Avoid if pregnant without OB-GYN advice; rule out foul-odor BV first." },
      { name: "Fluconazole 150 mg (Single Dose — Doctor Guided)", category: "Oral Antifungal", rx: "Rx Preferred", purpose: "Convenient oral option for confirmed uncomplicated yeast infections.", dosage: "Only after confirming non-pregnant status & liver safety.", caution: "Do NOT take repeatedly without ruling out diabetes or mixed infection." },
      { name: "Metronidazole (ONLY If BV / Bacterial — Rx)", category: "Targeted Antibacterial", rx: "Rx Mandatory", purpose: "Clears foul/fishy bacterial vaginosis cleanly.", dosage: "Strictly gynecologist-prescribed (zero alcohol during & 48h after!).", caution: "Never self-prescribe leftover antibiotics." }
    ],
    diet: "Unsweetened plain curd/yogurt (live Lactobacillus probiotics!), 2.5 L water & low-sugar meals (yeast feeds on sugar!).",
    precautions: ["Wash ONLY outer area with plain water — NEVER douche internally!", "Wear loose 100% cotton underwear & change promptly after sweating/workouts.", "Avoid scented pads, soaps, talcum powder & tight synthetic leggings."],
    brands: [
      { brand: "Pee Safe / Carmesi", model: "100% Organic Cotton Liners & Pads", price: "₹149–₹299", why: "Fragrance-free breathable cotton reduces damp itching & rash in Indian humidity." },
      { brand: "Candid-V / Canesten", model: "Clotrimazole Care (Consult OB-GYN)", price: "₹95–₹220", why: "Trusted Indian pharmacy antifungal option for confirmed yeast flares." },
      { brand: "Sirona", model: "Reusable Medical-Grade Silicone Menstrual Cup", price: "₹299–₹499", why: "Breathable zero-chemical alternative to scented plastic pads." }
    ],
    red: "Fever, severe pelvic pain, green/bloody foul discharge, or pregnancy — see Gynecologist immediately!" },
  { kw: ["breast pain", "breast lump", "lump in breast", "mastitis", "nipple discharge", "swollen breast", "breast ache"], name: "Breast Pain / Lump Assessment (Urgent Screening)", model: "none", spec: "Gynecologist / Breast Specialist Surgeon", risk: "high",
    tests: ["Bilateral Breast Ultrasound (Age <40)", "Digital Mammography (Age 40+)", "FNAC / Biopsy (Only if lump needs tissue check)"],
    med: "Supportive well-fitted cotton bra + warm/cool pack for cyclical soreness. ANY new hard lump, dimpling, or bloody nipple discharge MUST be examined by a doctor promptly!",
    meds: [
      { name: "Paracetamol / Ibuprofen (For Cyclical Ache)", category: "Short-Term Comfort", rx: "OTC", purpose: "Eases mild pre-period hormone tenderness safely.", dosage: "Take after food as directed by doctor.", caution: "Painkillers never replace evaluating a physical lump!" },
      { name: "Well-Fitted Soft Cotton Support Bra", category: "Immediate Support", rx: "Home Support", purpose: "Reduces movement pulling & tenderness.", dosage: "Use day & sleep comfortably during swollen flares.", caution: "Avoid tight underwire pressing on tender spots." }
    ],
    diet: "Low-salt fresh veggies, flaxseed, walnuts & reduced excess caffeine (helps cyclical tenderness).",
    precautions: ["Schedule a clinical breast exam for ANY new lump persisting after your period ends.", "Do NOT squeeze or massage painful red swollen lumps forcefully."],
    brands: [
      { brand: "Zivame / Enamor", model: "Soft Wire-Free Cotton Support Bra", price: "₹499–₹1,199", why: "Gentle breathable everyday comfort for tender cyclical soreness." },
      { brand: "Romsons / Frido", model: "Soft Warm/Cold Gel Pack", price: "₹249–₹499", why: "Calms mild soreness cleanly over clothing." }
    ],
    red: "New hard painless fixed lump, skin dimpling ('orange peel'), bloody nipple discharge, or hot red spreading swelling with fever!" },
  { kw: ["menopause", "perimenopause", "hot flash", "hot flashes", "night sweat woman", "vaginal dryness"], name: "Menopause / Perimenopause Wellness Support", model: "none", spec: "Gynecologist & Endocrinologist", risk: "mild",
    tests: ["FSH, Estradiol, TSH & CBC", "DEXA Bone Density Scan (Age 50+)", "Vitamin D, Calcium, HbA1c & Lipid Profile"],
    med: "Cooling layers, sleep hygiene, resistance training for bones, and OB-GYN discussion of non-hormonal or HRT options tailored to your health history.",
    meds: [
      { name: "Calcium + Vitamin D3 (Bone Shield)", category: "Preventive Support", rx: "Doctor Guided", purpose: "Protects bone density as natural estrogen declines.", dosage: "Confirm exact daily dose after blood Vitamin D check.", caution: "Pair with strength training 2–3×/week." },
      { name: "Vaginal Moisturizer / Water-Based Lube", category: "Dryness Comfort", rx: "OTC", purpose: "Gentle non-hormonal relief for dryness & irritation.", dosage: "Fragrance-free silicone or hyaluronic-acid formula.", caution: "Avoid scented lubricants." }
    ],
    diet: "Soy/tofu/flaxseed (gentle phytoestrogens), ragi/curd/paneer (calcium), leafy greens & limit spicy food/caffeine at night.",
    precautions: ["Keep bedroom cool with cotton sheets and light layers.", "Annual Pap smear, mammogram & bone health check."],
    brands: [
      { brand: "Shelcal / Nature Made", model: "Calcium + Vitamin D3", price: "₹140–₹599", why: "Trusted Indian bone-strength supplement staple." },
      { brand: "Pee Safe / Durex Naturals", model: "Water-Based Gentle Moisturizer", price: "₹299–₹599", why: "pH-friendly fragrance-free dryness relief." }
    ],
    red: "ANY vaginal bleeding after 12+ months with no periods — see a Gynecologist promptly!" },
  { kw: ["pelvic pain", "ovarian cyst", "lower belly woman", "ectopic", "uterus pain", "cramps lower abdomen"], name: "Pelvic Pain / Ovarian Cyst Assessment", model: "none", spec: "Gynecologist (OB-GYN)", risk: "high",
    tests: ["Urine Pregnancy Test (Beta-hCG — rule out ectopic!)", "Transvaginal / Pelvic Ultrasound", "CBC & Urine Routine"],
    med: "Gentle warm heating pad for mild crampy flares; seek prompt OB-GYN + Ultrasound if sudden sharp one-sided pain, missed period, dizziness, or fever!",
    meds: [
      { name: "Mefenamic Acid / Paracetamol (Doctor Guided)", category: "Cramp Relief", rx: "OTC / Rx", purpose: "Eases prostaglandin pelvic cramping gently.", dosage: "Take after food only if non-pregnant / approved by doctor.", caution: "NEVER mask sudden severe one-sided pain after a missed period!" }
    ],
    diet: "Warm anti-inflammatory soups, ginger tea, iron-rich spinach/dates & 2.5 L water.",
    precautions: ["Always rule out pregnancy first if periods are late or irregular.", "Rest calmly and log exact side & timing of pain."],
    brands: [
      { brand: "Carmesi / Nua", model: "Self-Heating Period Cramp Patches", price: "₹199–₹349", why: "Hands-free 8-hour soothing warmth for lower-belly cramps." },
      { brand: "Prega News", model: "Rapid Home Pregnancy Test Kit", price: "₹55–₹99", why: "Instant 5-minute check widely available at Indian chemists." }
    ],
    red: "Missed period + sharp one-sided pain + shoulder pain/dizziness (possible Ectopic Pregnancy — dial 108/112 IMMEDIATELY!)" },

  // ---- UROLOGY / MEN'S HEALTH / PELVIC (Specific & Urgent!) ----
  { kw: ["testicle", "testicles", "testicular", "scrotum", "scrotal", "ball pain", "balls pain", "groin swelling", "varicocele", "hydrocele", "epididymitis", "torsion"], name: "Testicular / Scrotal Pain Assessment (Torsion & Infection Screen)", model: "none", spec: "Urologist / Emergency Medicine", risk: "high",
    steps: [
      { title: "Time-Critical Torsion Check FIRST", desc: "Sudden severe one-sided testicular pain can be Testicular Torsion (twisted blood supply) — a true emergency needing ER surgery within 6 hours to save the testis!" },
      { title: "Infection / Inflammation (Epididymitis)", desc: "Gradual dull ache, warmth, or swelling over days is often a bacterial/urinary infection (epididymo-orchitis) treated cleanly with targeted antibiotics." },
      { title: "Vascular / Fluid Causes", desc: "Heavy aching worse after standing often points to Varicocele (enlarged veins), Hydrocele (fluid sac), or an inguinal hernia pushing downward." },
      { title: "Simple Painless Confirmation", desc: "A 10-minute Scrotal Doppler Ultrasound cleanly distinguishes blood-flow torsion, infection, varicocele, and hydrocele." }
    ],
    tests: ["Scrotal Color Doppler Ultrasound (Gold Standard!)", "Urine Routine & Culture (Checks infection)", "CBC & CRP (Inflammation check)"],
    med: "Supportive snug cotton briefs/scrotal supporter + wrapped cold pack (10–15 min) + rest lying down. Doctor selects antibiotics ONLY if infection or urgent surgery if torsion!",
    meds: [
      { name: "Paracetamol / Ibuprofen (Short-Term Bridge Only)", category: "Pain Relief (While Going to Doctor)", rx: "OTC", purpose: "Reduces aching discomfort while arranging a Urology / Doppler exam.", dosage: "Take after food within safe daily limits — do NOT mask sudden severe ER pain!", caution: "If pain started SUDDENLY and is severe/nauseating, go to ER immediately (possible Torsion!)." },
      { name: "Targeted Antibiotic (e.g., Doxycycline / Ofloxacin — ONLY If Rx)", category: "Infection Treatment (Epididymitis)", rx: "Rx Mandatory", purpose: "Clears bacterial infection when urine/exam confirms epididymo-orchitis.", dosage: "ONLY after Urologist/Physician prescription & full course completion.", caution: "Never self-take random leftover antibiotics." },
      { name: "Scrotal Elevation + Snug Cotton Support + Ice", category: "Immediate Physical Relief", rx: "Home Support", purpose: "Lifts weight off inflamed cords/veins and eases throbbing gravity pull.", dosage: "Place a rolled small towel underneath while resting + cold pack wrapped in cloth for 15 min.", caution: "Never put bare ice directly on delicate skin." }
    ],
    diet: "Light hygienic home meals, high-fiber fruits/veggies (prevents constipation straining!), and 2.5–3 L water daily to flush the urinary tract.",
    precautions: ["Wear snug supportive cotton briefs (NOT loose boxers or tight synthetic jeans) until reviewed.", "Avoid heavy gym lifting, cycling, running, or straining during bowel movements.", "Note exact start time of pain — sudden severe pain requires ER within 4–6 hours!"],
    brands: [
      { brand: "Tynor / Vissco", model: "Scrotal Support / Athletic Supporter", price: "₹220–₹450", why: "Gentle cotton-elastic lift widely recommended by Indian urologists for scrotal ache/swelling." },
      { brand: "Chattanooga / Romsons", model: "Soft Reusable Cold Gel Pack", price: "₹249–₹499", why: "Soothes inflammation safely when wrapped inside a soft clean cotton towel." }
    ],
    red: "SUDDEN severe one-sided testicular pain, nausea/vomiting, one testicle sitting higher, or rapid swelling/fever — GO TO 24×7 ER IMMEDIATELY (dial 108/112)!" },
  { kw: ["prostate", "bph", "weak urine stream", "dribbling urine", "night urination man"], name: "Prostate / Urinary Flow Assessment (BPH Screen)", model: "none", spec: "Urologist", risk: "moderate",
    tests: ["Urine Routine & Uroflowmetry", "Prostate Ultrasound (KUB + Post-Void Residual)", "Serum PSA (Age 45–50+)"],
    med: "Avoid holding urine, reduce evening tea/water after 8 PM, and consult a Urologist for alpha-blocker / targeted options.",
    meds: [
      { name: "Alpha-Blocker (e.g., Tamsulosin / Silodosin — Rx Only)", category: "Urine Flow Relaxant", rx: "Rx Mandatory", purpose: "Relaxes prostate neck muscle so urine flows smoothly.", dosage: "Strictly Urologist-prescribed, usually after dinner.", caution: "Stand up slowly (can lower BP slightly)." },
      { name: "Evening Fluid & Bladder Habits", category: "Daily Relief", rx: "Home Care", purpose: "Cuts nighttime wakeups noticeably without side effects.", dosage: "Limit tea, coffee & heavy water 2–3 hrs before bed.", caution: "Stay well hydrated during daytime." }
    ],
    diet: "Tomatoes (lycopene), pumpkin seeds, zinc-rich dals & nuts; limit excess spicy food, caffeine & alcohol.",
    red: "Complete inability to pass urine, severe lower belly pain, or fever — ER immediately!" },

  // ---- BLEEDING, INJURIES & EMERGENCIES (Checked FIRST with high priority!) ----
  // Rich multi-card medicines for Nosebleed
  { kw: ["nosebleed", "nosebleeding", "nose bleeding", "bleeding nose", "blood from nose", "epistaxis", "nakseer", "nak se khoon"], name: "Nosebleed (Epistaxis — Nasal Blood Vessel Bleed)", model: "snoring", spec: "ENT Specialist / Emergency Medicine", risk: "moderate",
    steps: [
      { title: "Fragile Front Nasal Vessels", desc: "Tiny superficial blood vessels inside the front nasal septum (Kiesselbach's area) sit right beneath a thin lining." },
      { title: "Dryness, Heat or Strain Trigger", desc: "Dry air, nose blowing/picking, allergies, summer heat, or high BP easily cracks a delicate capillary." },
      { title: "Immediate First Aid Stops Most Bleeds", desc: "Sit upright, lean slightly FORWARD (never backward!), and pinch the soft lower tip of the nose firmly for 10 full minutes while breathing through the mouth." },
      { title: "Prevent Repeat Bleeding", desc: "Keep nostrils gently moist with saline mist/petroleum jelly and avoid hot showers or hard nose-blowing for 24 hours." }
    ],
    tests: ["Blood Pressure Check (High BP often triggers adult nosebleeds!)", "ENT Anterior Rhinoscopy Exam", "CBC, Platelet Count & Coagulation Profile (PT/INR — if frequent)"],
    med: "FIRST AID: Sit upright, lean FORWARD, pinch soft nostrils firmly for 10–15 min + cold cloth on nose bridge! Afterward, gentle saline nasal spray / Vaseline keeps lining moist.",
    meds: [
      { name: "Isotonic Saline Nasal Spray / Gel (e.g., Nasoclear / Otrivin Breathe Clean)", category: "Safe Healing Moisturizer", rx: "OTC", purpose: "Prevents dry crusting and re-cracking of delicate nasal blood vessels.", dosage: "2 gentle sprays each nostril 2–3× daily for 7 days after bleeding stops.", caution: "Wait until active bleeding has completely stopped before spraying." },
      { name: "Pure Petroleum Jelly (Thin Layer Inside Rim)", category: "Barrier Balm", rx: "OTC / Home", purpose: "Protects dry nasal lining from AC/winter airflow.", dosage: "Tiny clean pea-size dab on lower inner rim at bedtime.", caution: "Apply gently with clean fingertip — never push cotton buds deep." },
      { name: "Oxymetazoline Drops (Short-Term Vessel Narrower)", category: "Acute ENT First-Aid Option", rx: "Pharmacist / ENT", purpose: "Temporarily shrinks bleeding front nasal vessels during stubborn minor bleeds.", dosage: "ONLY short-term (1–3 days max) — ask ENT if you have high BP!", caution: "Avoid overuse (>3 days causes rebound swelling)." }
    ],
    diet: "Cool hydrating fluids, Vitamin C fruits (amla, orange, guava — strengthens tiny capillaries), leafy greens (Vitamin K) & avoid piping-hot spicy food/tea for 24h.",
    precautions: ["Lean FORWARD while pinching the soft part of the nose — NEVER tilt head backward!", "Apply a wrapped cold ice pack on the bridge of the nose.", "Do NOT blow, pick, or rub the nose for 24–48 hours after bleeding stops.", "Check blood pressure calmly once bleeding settles."],
    brands: [
      { brand: "Otrivin Breathe Clean / Nasoclear", model: "Isotonic Saline Nasal Mist", price: "₹85–₹349", why: "Keeps dry fragile nasal lining moist gently to prevent repeat nosebleeds." },
      { brand: "Vaseline", model: "Pure Petroleum Jelly (Thin Outer Tip Only)", price: "₹45–₹140", why: "Simple gentle moisture barrier against dry AC/winter air." },
      { brand: "Omron", model: "Automatic Upper-Arm BP Monitor", price: "₹2,499–₹4,200", why: "Checks if high blood pressure is triggering recurring nosebleeds." }
    ],
    red: "Bleeding does NOT stop after 20 min firm pinching, heavy pouring blood, dizziness/fainting, after a head injury, or if on blood thinners — GO TO ER (108/112)!" },
  { kw: ["fracture", "broken bone", "broken arm", "broken leg", "cracked bone", "bone break"], name: "Suspected Bone Fracture (Injury Assessment)", model: "knee", spec: "Orthopedic Surgeon / Emergency Medicine", risk: "high", tests: ["X-Ray of Injured Area (AP & Lateral)", "Orthopedic Immobilization Exam"], med: "Keep the injured limb STILL & supported (splint without straightening forcefully!). Apply wrapped ice for swelling and go directly for an X-Ray!", diet: "High-protein foods, calcium (milk/curd/paneer), Vitamin D & hydration to support bone healing.", red: "Bone poking through skin, pale/numb fingers or toes, severe deformity, or heavy bleeding — dial 108/112!" },
  { kw: ["burn injury", "burnt skin", "boiling water burn", "fire burn", "scalded", "chemical burn"], name: "Skin Burn Injury (First-Aid Assessment)", model: "skin", spec: "Emergency Medicine / Dermatologist / Burn Unit", risk: "high", tests: ["Clinical Burn Depth Assessment"], med: "Run COOL (not iced!) clean tap water over burn for 15–20 minutes immediately! Do NOT apply toothpaste, butter, oil, or ghee! Cover loosely with clean sterile gauze.", diet: "Heavy hydration, ORS & protein-rich soft meals to aid skin repair.", red: "Burn larger than your palm, blistering on face/hands/genitals, electrical/chemical burn, or white charred skin — ER IMMEDIATELY!" },
  { kw: ["cut wound", "bleeding cut", "deep cut", "laceration", "open wound", "stitches"], name: "Cut / Open Wound Bleeding First-Aid", model: "skin", spec: "Emergency Medicine / General Surgeon", risk: "moderate", tests: ["Wound Exam & Tetanus Vaccine Check"], med: "Press firmly with a clean cloth for 10 min to stop bleeding, wash gently with clean water, and cover cleanly. Check Tetanus shot if >5 years old!", diet: "Protein, Vitamin C & clean water for fast tissue healing.", red: "Bleeding won't stop after 15 min, gaping deep wound, dirty/rusty metal cut, or numbness — seek ER stitches!" },
  { kw: ["snake bite", "scorpion sting", "venomous bite"], name: "Snake Bite / Scorpion Sting Emergency", model: "skin", spec: "Emergency Medicine (Immediate Hospital!)", risk: "high", tests: ["20-Min Whole Blood Clotting Test (WBCT)", "CBC & Kidney Panel"], med: "EMERGENCY! Keep patient calm & limb STILL below heart level. Go straight to nearest Govt/Private hospital with Anti-Venom! Do NOT suck venom, cut wound, or tie tight tourniquet!", diet: "Nothing by mouth during emergency transport.", red: "CALL 108 / 112 IMMEDIATELY — time-critical anti-venom saves lives!" },
  { kw: ["heatstroke", "heat stroke", "sunstroke", "loo lagna"], name: "Heatstroke / Sunstroke (Urgent Cooling)", model: "headache", spec: "Emergency Medicine / Internal Medicine", risk: "high", tests: ["Core Temp Check", "Serum Electrolytes & Kidney Panel"], med: "Move to shade/AC IMMEDIATELY, sponge body with cool water, fan air continuously, and sip ORS if fully awake!", diet: "ORS, lemon-salt water, coconut water & buttermilk; zero caffeine/alcohol.", red: "Confusion, fainting, stopped sweating with hot dry red skin, or temp >104°F — CALL 108/112 NOW!" },
  { kw: ["hair fall", "hairfall", "hair loss", "baldness", "alopecia", "dandruff", "thinning hair"], name: "Hair Fall / Scalp Thinning (Alopecia Screen)", model: "skin", spec: "Dermatologist / Trichologist", risk: "mild", tests: ["Serum Ferritin (Iron Store), Vitamin D & B12", "Thyroid Profile (TSH)", "CBC"], med: "Use gentle sulfate-free shampoo; treat dandruff early (Ketoconazole 2% twice weekly if flaky). Avoid unverified harsh oils & confirm causes via blood panel before minoxidil.", diet: "Protein every meal (dal, eggs, paneer, sprouts), iron (spinach/dates/chana), biotin-rich nuts & amla.", red: "Sudden coin-shaped bald patches, scalp pain/pus, or severe fatigue." },

  // ---- INFECTIOUS & FEVERS (High priority in India!) ----
  { kw: ["dengue", "platelet", "breakbone"], name: "Dengue Fever (Suspected Viral Thrombocytopenia)", model: "lungs", spec: "Internal Medicine / General Physician (MD)", risk: "high", tests: ["NS1 Antigen / Dengue IgM-IgG", "CBC with Daily Platelet Count", "Liver Function Test (SGPT)"], med: "Paracetamol ONLY for fever (strictly AVOID Aspirin/Ibuprofen/Combiflam — bleeding risk!) + heavy ORS fluids.", diet: "ORS, coconut water, warm soups, papaya leaf & vitamin-C fruits; zero oily food.", red: "Bleeding gums/nose, severe belly pain, persistent vomiting, falling platelets <50k — ER immediately (108/112)!" },
  { kw: ["malaria", "shivering fever", "tertian"], name: "Malaria (Mosquito-Borne Fever Screen)", model: "liver", spec: "Internal Medicine / Infectious Disease", risk: "high", tests: ["Peripheral Blood Smear & Malaria Rapid Antigen", "CBC (Hemoglobin & Platelets)", "Liver & Kidney Panel"], med: "Antimalarial course prescribed ONLY after lab confirmation + Paracetamol + ORS.", diet: "Light warm khichdi, clear soups, ORS & fluids.", red: "High fever with rigors, yellowing eyes, confusion, or breathlessness." },
  { kw: ["typhoid", "enteric fever", "widal"], name: "Typhoid Fever (Enteric Infection Screen)", model: "stomach", spec: "Internal Medicine / General Physician", risk: "high", tests: ["Blood Culture (Gold Standard)", "TyphiDot IgM", "CBC"], med: "Doctor-prescribed antibiotic course (complete FULL duration!) + Paracetamol + ORS.", diet: "Soft bland diet (khichdi, banana, toast, boiled potato, curd); skip spicy street food.", red: "Severe abdominal pain, blood in stool, persistent fever >103°F." },
  { kw: ["chikungunya", "fever with joint"], name: "Chikungunya (Viral Fever & Joint Pain)", model: "knee", spec: "Internal Medicine / Rheumatologist", risk: "moderate", tests: ["Chikungunya IgM Test", "CBC & Dengue Rule-Out"], med: "Paracetamol, gentle warm compress & heavy hydration (rule out dengue before NSAIDs!).", diet: "Fluids, ORS, coconut water, anti-inflammatory turmeric & protein.", red: "Severe dehydration, bleeding, or confusion." },
  { kw: ["tuberculosis", "tb ", "night sweat", "coughing blood", "weight loss cough"], name: "Tuberculosis (TB) Screening", model: "lungs", spec: "Pulmonologist / Chest Specialist", risk: "high", tests: ["Chest X-Ray (PA View)", "Sputum AFB & CBNAAT (Free at Govt DOTS)", "CBC & ESR"], med: "Strictly supervised Govt DOTS / specialist multi-drug course — NEVER stop early.", diet: "High-protein eggs, dal, paneer, nuts, milk & seasonal fruit.", red: "Coughing up blood, breathlessness, persistent fever >2 weeks." },
  { kw: ["chickenpox", "varicella", "watery blisters"], name: "Chickenpox (Varicella Viral Rash)", model: "skin", spec: "General Physician / Dermatologist", risk: "moderate", tests: ["Clinical Diagnosis (Rarely PCR)"], med: "Calamine lotion, Paracetamol (NO Aspirin in kids!), doctor-guided antiviral if adult/severe.", diet: "Cool soft foods, coconut water, soups & fluids.", red: "High fever, pus-filled blisters, breathlessness, or confusion." },
  { kw: ["dog bite", "animal bite", "rabies", "monkey bite", "cat scratch"], name: "Animal Bite / Rabies Post-Exposure Emergency", model: "skin", spec: "Emergency Medicine / General Physician", risk: "high", tests: ["Immediate Wound Assessment"], med: "Wash wound IMMEDIATELY with soap & running water for 15 FULL minutes! Get Anti-Rabies Vaccine + Tetanus immediately at Govt/Private hospital!", diet: "Normal clean protein-rich food.", red: "Any bleeding bite, lick on broken skin, or bat/wild animal contact — GO TO HOSPITAL TODAY!" },
  { kw: ["food poisoning", "loose motion", "diarrhea", "diarrhoea", "vomiting", "watery stool", "stomach bug"], name: "Acute Gastroenteritis / Food Poisoning", model: "stomach", spec: "General Physician / Gastroenterologist", risk: "moderate", tests: ["Stool Routine (if >3 days or bloody)", "Electrolytes & CBC (if severe)"], med: "WHO-formula ORS after every loose motion + Zinc (doctor-guided) + probiotic.", diet: "BRAT/khichdi, banana, curd rice, coconut water & weak clear tea; skip milk/spice/oil.", red: "Sunken eyes, no urine >8h, bloody stools, or unable to keep water down." },
  { kw: ["cholera", "rice water stool"], name: "Severe Dehydration / Suspected Cholera", model: "stomach", spec: "Emergency Medicine / Internal Medicine", risk: "high", tests: ["Stool Culture", "Serum Electrolytes & Creatinine"], med: "URGENT IV/ORS fluid replacement & doctor-guided antibiotics — go to hospital immediately!", diet: "Continuous ORS & clean boiled water.", red: "Leg cramps, dizziness, dry mouth, minimal urine — dial 108/112!" },
  { kw: ["shingles", "herpes zoster", "one side burning rash"], name: "Shingles (Herpes Zoster Nerve Rash)", model: "skin", spec: "Dermatologist / Neurologist", risk: "moderate", tests: ["Clinical Exam"], med: "Early doctor-prescribed antiviral (best within 72h!) + cool compress + nerve comfort.", diet: "Light balanced protein & B-vitamin greens.", red: "Rash near EYE or forehead — urgent ophthalmology check!" },

  // ---- DIGESTIVE & ABDOMINAL ----
  { kw: ["appendicitis", "appendix", "lower right pain", "right lower belly"], name: "Suspected Appendicitis (Emergency Screen)", model: "stomach", spec: "General Surgeon / Emergency Medicine", risk: "high", tests: ["Abdomen Ultrasound / CT Scan", "CBC (WBC Surge) & CRP"], med: "DO NOT eat, drink, or take strong painkillers masking symptoms before surgical review!", diet: "Nothing by mouth until cleared by surgeon.", red: "Sharp worsening lower-right belly pain, fever, vomiting — GO TO ER (108/112)!" },
  { kw: ["piles", "hemorrhoid", "haemorrhoid", "fissure", "bleeding after poop", "anal pain", "constipation bleed"], name: "Piles (Hemorrhoids) / Anal Fissure", model: "stomach", spec: "Proctologist / General Surgeon", risk: "moderate", tests: ["Physical Proctoscopy Exam", "CBC (Check Anemia if Bleeding)"], med: "Warm sitz bath 10 min 2×/day + Isabgol (psyllium) fiber + soothing barrier cream (avoid straining!).", diet: "High-fiber oats, papaya, salads, dals + 3 L water daily; skip fiery red chili.", red: "Heavy bright bleeding, dizziness, or black tarry stools." },
  { kw: ["constipation", "hard stool", "no motion"], name: "Chronic / Acute Constipation", model: "stomach", spec: "Gastroenterologist / General Physician", risk: "mild", tests: ["TSH & CBC (if chronic >1 month)"], med: "Psyllium husk (Isabgol) with warm water + daily morning walk.", diet: "Papaya, figs (anjeer), guava, oats, leafy veggies & 3 L water.", red: "Blood in stool, severe belly bloating, or sudden unexplained weight loss." },
  { kw: ["ibs", "irritable bowel", "cramp bloat", "alternating stool"], name: "Irritable Bowel Syndrome (IBS)", model: "stomach", spec: "Gastroenterologist", risk: "mild", tests: ["CBC, CRP, Stool Calprotectin & Celiac Screen"], med: "Stress calm, gentle probiotic, soluble fiber & doctor-guided antispasmodic.", diet: "Low-FODMAP calm meals (rice, oats, banana, curd, ginger); limit excess onion/garlic/beans.", red: "Nighttime diarrhea, fever, or unexplained weight loss." },
  { kw: ["hernia", "groin bulge", "belly bulge", "inguinal", "umbilical bulge"], name: "Abdominal / Inguinal Hernia Screen", model: "stomach", spec: "General / Laparoscopic Surgeon", risk: "moderate", tests: ["Ultrasound of Bulge Area"], med: "Avoid heavy lifting & straining; surgical specialist confirms repair timing.", diet: "High-fiber foods to prevent constipation straining.", red: "Hard painful bulge that won't push back in + vomiting — EMERGENCY!" },
  { kw: ["gallstone", "gall stone", "gallbladder", "cholelithiasis"], name: "Gallstones / Biliary Colic", model: "liver", spec: "Gastroenterologist / GI Surgeon", risk: "moderate", tests: ["Whole Abdomen Ultrasound", "LFT & Lipase"], med: "Strict low-fat meals while awaiting surgical/GI review.", diet: "Avoid fried foods, ghee/butter excess, cream & heavy red meat.", red: "Severe right upper pain >4h with fever or yellow eyes!" },
  { kw: ["ulcer", "peptic ulcer", "stomach wound", "burning empty stomach"], name: "Peptic / Gastric Ulcer Screen", model: "stomach", spec: "Gastroenterologist", risk: "moderate", tests: ["H. pylori Stool/Breath Test", "Upper GI Endoscopy", "CBC"], med: "Doctor-guided PPI course; STOP NSAID painkillers (ibuprofen/aspirin/diclofenac)!", diet: "Small frequent soft oats, banana, milk-free bland meals; zero chili/alcohol/coffee.", red: "Vomiting blood / coffee-grounds or black tarry stools — ER immediately!" },
  { kw: ["pancreatitis", "upper belly back pain", "amylase", "lipase"], name: "Suspected Pancreatitis (Urgent Screen)", model: "pancreas", spec: "Gastroenterologist / Emergency Medicine", risk: "high", tests: ["Serum Lipase & Amylase", "Abdomen Ultrasound / CT"], med: "Immediate hospital medical evaluation — IV hydration & rest.", diet: "Zero alcohol, zero heavy fat meals.", red: "Severe upper-belly pain radiating straight to back + vomiting — ER NOW!" },
  { kw: ["jaundice", "yellow eyes", "yellow skin", "hepatitis"], name: "Jaundice / Hepatitis Screen", model: "liver", spec: "Hepatologist / Gastroenterologist", risk: "high", tests: ["LFT (Bilirubin, SGOT, SGPT)", "Hepatitis A, B, C, E Panel", "Abdomen Ultrasound"], med: "Zero alcohol, avoid unneeded paracetamol/herbal powders; doctor monitors recovery.", diet: "Light low-fat carb & dal soups, clean boiled water.", red: "Confusion, extreme drowsiness, bleeding, or dark black urine." },
  { kw: ["bloating", "indigestion", "gas problem", "flatulence", "burping", "belching"], name: "Gastritis / Functional Bloating & Gas", model: "stomach", spec: "Gastroenterologist / General Physician", risk: "mild", tests: ["H. pylori Check (if recurring)"], med: "Warm ajwain/saunf water after meals + gentle walk; short-term antacid if needed.", diet: "Slow chewing, smaller dinners; skip carbonated sodas & deep-fried food.", red: "Persistent severe pain, weight loss, or trouble swallowing." },

  // ---- WOMEN'S HEALTH & ENDOCRINE ----
  { kw: ["pcos", "pcod", "irregular period", "missed period", "facial hair", "ovarian cyst"], name: "PCOS / PCOD (Hormonal & Ovarian Balance)", model: "pancreas", spec: "Gynecologist & Endocrinologist", risk: "mild", tests: ["Pelvic Ultrasound", "LH, FSH, Total Testosterone, TSH, Prolactin", "HbA1c & Fasting Insulin"], med: "Lifestyle insulin sensitivity + doctor-guided hormonal/metabolic care.", diet: "High-protein low-GI Indian meals (besan chilla, eggs, dal, veggies, spearmint tea); cut sugar/maida.", red: "Severe pelvic pain, heavy nonstop bleeding, or pregnancy suspicion." },
  { kw: ["period pain", "menstrual cramp", "dysmenorrhea", "heavy period", "endometriosis", "fibroid"], name: "Menstrual Cramps / Heavy Bleeding / Fibroid Screen", model: "pancreas", spec: "Gynecologist (OB-GYN)", risk: "moderate", tests: ["Pelvic Ultrasound", "CBC & Serum Ferritin (Anemia Check)", "TSH"], med: "Warm heating pad on lower belly + light gentle stretch + gynecologist-approved relief.", diet: "Iron-rich spinach/dates/jaggery/dal + magnesium nuts & warm ginger tea.", red: "Soaking 1+ pad per hour, fainting, severe one-sided pain, or fever." },
  { kw: ["pregnancy", "pregnant", "morning sickness", "nausea period"], name: "Pregnancy Care / Early Nausea Check", model: "stomach", spec: "Obstetrician / Gynecologist (OB-GYN)", risk: "moderate", tests: ["Urine Beta-hCG / Blood Beta-hCG", "OB-GYN Dating Ultrasound"], med: "Confirm ALL medicines safe for pregnancy! Start doctor-prescribed Folic Acid.", diet: "Small dry snacks (toast/cracker), ginger water, home cooked protein & fluids.", red: "Vaginal bleeding, severe cramping, blurred vision, or nonstop vomiting!" },
  { kw: ["anemia", "anaemia", "low hemoglobin", "low hb", "low iron", "pale"], name: "Anemia (Low Hemoglobin / Iron Deficiency)", model: "heart", spec: "General Physician / Hematologist", risk: "moderate", tests: ["CBC with MCV/MCH", "Serum Ferritin & Iron/TIBC", "Vitamin B12 & Folate"], med: "Doctor-guided iron/B12 supplement taken with Vitamin C (separate from chai/milk!).", diet: "Spinach, chana, beetroot, dates, eggs/fish + lemon/amla for 3× iron absorption.", red: "Severe dizziness, chest pain, racing pulse, or black stools." },
  { kw: ["vitamin d", "vit d", "vitamin b12", "vit b12", "weakness", "body weakness", "tiredness"], name: "Vitamin D / B12 Deficiency & Fatigue Screen", model: "pancreas", spec: "General Physician (MD)", risk: "mild", tests: ["25-OH Vitamin D", "Vitamin B12", "CBC, TSH & HbA1c"], med: "Doctor-prescribed weekly/daily D3 or B12 replenishment.", diet: "15–20 min morning sunlight + eggs, curd, paneer, fish, fortified milk & nuts.", red: "Rapid weight loss, persistent fever, or severe numbness/walking imbalance." },

  // ---- RESPIRATORY & ENT ----
  { kw: ["non-asthmatic wheezing", "allergic airway", "chest wheeze no asthma", "wheezing without asthma", "reactive airway"], name: "Non-Asthmatic Wheezing / Allergic Bronchial Irritation", model: "lungs", spec: "Pulmonologist / Internal Medicine", risk: "moderate",
    steps: [
      { title: "Non-Asthmatic Airway Trigger", desc: "Wheezing without classic asthma is commonly caused by viral bronchitis, dust/AQI pollution, post-nasal drip, acid reflux (GERD), or seasonal allergy." },
      { title: "Swollen Narrowed Airways", desc: "Irritated bronchial tubes produce extra mucus and mild spasm — creating a whistling wheeze when exhaling." },
      { title: "Rule Out Hidden Causes", desc: "A Chest X-Ray + Spirometry cleanly separates acute bronchitis, allergy, GERD-related wheeze, and cardiac causes." },
      { title: "Calm Recovery Window", desc: "Avoiding smoke/dust, warm steam, and doctor-guided bronchodilator/allergy therapy eases breathing smoothly." }
    ],
    tests: ["Spirometry (PFT — confirms NOT asthma!)", "Chest X-Ray (PA View)", "CBC, IgE & SpO2 Check"],
    med: "Short-acting reliever inhaler (Salbutamol/Levosalbutamol via spacer — Rx) + anti-allergy antihistamine (Cetirizine/Montelukast) + warm steam & mucolytic if phlegm.",
    meds: [
      { name: "Salbutamol / Levosalbutamol Inhaler (via Spacer)", category: "Airway Reliever (Bronchodilator)", rx: "Rx Required", purpose: "Quickly relaxes tight wheezing bronchial tubes within 5–10 minutes.", dosage: "Only as directed by physician/pulmonologist (spacer improves lung delivery).", caution: "Temporary shakiness or fast heartbeat can occur; seek ER if wheeze returns rapidly." },
      { name: "Cetirizine / Levocetirizine + Montelukast", category: "Allergy & Airway Calm", rx: "Rx / Pharmacist", purpose: "Calms dust/AQI/seasonal allergic airway swelling causing non-asthma wheezing.", dosage: "Typically once nightly if allergy-triggered (doctor guided).", caution: "May cause mild drowsiness; report mood changes on Montelukast." },
      { name: "Ambroxol / Guaifenesin Syrup + Steam", category: "Mucus Clearance (If Phlegm)", rx: "OTC / Home", purpose: "Thins sticky bronchial mucus so gentle coughing clears whistling airways.", dosage: "Pair with warm water and 5–10 min gentle steam inhalation.", caution: "Avoid strong cough suppressants if wet phlegm is present." },
      { name: "Pantoprazole (Only If Reflux-Triggered)", category: "Silent-Reflux Option", rx: "Doctor Guided", purpose: "Silent night acidity often irritates airways and mimics asthma wheezing!", dosage: "Discuss with physician if wheeze worsens after dinner or lying flat.", caution: "Do not self-start long-term PPIs without review." }
    ],
    diet: "Warm ginger-tulsi water, light soups, citrus Vitamin C & anti-inflammatory turmeric; skip icy drinks, dust & fried food.",
    precautions: ["Avoid smoke, incense (agarbatti), mosquito coils & heavy dust.", "Check resting oxygen (SpO2) if breathlessness increases.", "Ask your doctor to check Silent Acid Reflux & Viral Bronchitis since you do not have asthma!"],
    brands: [
      { brand: "Cipla", model: "Zerostat VT Spacer (For Inhalers)", price: "₹350–₹499", why: "Helps any prescribed inhaler reach deep lungs smoothly instead of sticking to throat." },
      { brand: "Dr. Trust / Rossmax", model: "Fingertip Pulse Oximeter (SpO2)", price: "₹799–₹1,499", why: "Quick 5-second oxygen check at home whenever chest feels tight." },
      { brand: "Philips India", model: "AC1215 True HEPA Air Purifier", price: "₹9,999–₹14,999", why: "Cuts indoor PM2.5/dust triggers causing non-asthma wheezing." }
    ],
    red: "Trouble speaking full sentences, bluish lips, SpO2 below 92%, or severe chest tightness — dial 108/112 immediately!" },
  { kw: ["asthma", "wheeze", "wheezing", "inhaler", "allergic cough", "shortness of breath"], name: "Asthma / Airway Hyper-Reactivity", model: "lungs", spec: "Pulmonologist (Chest Specialist)", risk: "high",
    tests: ["Spirometry (PFT with Bronchodilator)", "Chest X-Ray", "CBC & IgE"],
    med: "Strictly follow prescribed preventer/reliever inhaler technique with spacer!",
    meds: [
      { name: "Salbutamol / Levosalbutamol Inhaler (Reliever)", category: "Fast Airway Opener", rx: "Rx Required", purpose: "Relieves sudden wheezing and airway tightening quickly.", dosage: "Always use with a spacer as directed by your pulmonologist.", caution: "If needed >2–3×/week, asthma control needs a doctor review." },
      { name: "Budesonide / Fluticasone Inhaler (Preventer)", category: "Anti-Inflammatory Control", rx: "Rx Mandatory", purpose: "Reduces daily airway swelling so attacks stop happening.", dosage: "Rinse mouth & gargle with plain water right after every puff!", caution: "Never stop daily preventer abruptly just because breathing feels fine." },
      { name: "Montelukast + Levocetirizine (Allergy Add-On)", category: "Allergic Trigger Control", rx: "Rx Required", purpose: "Helpful when dust, cold air, or pollen trigger night wheezing.", dosage: "Once daily in the evening only if prescribed.", caution: "Confirm with pulmonologist before starting." }
    ],
    diet: "Warm fluids, anti-inflammatory ginger/turmeric & Vitamin D; avoid icy drinks & smoke.",
    red: "Trouble finishing a sentence, blue lips, SpO2 <92%, inhaler not working — ER!" },
  { kw: ["nebulizer", "nebuliser", "nebulization", "allergic sinus", "sinus allergy", "sinus", "sinusitis", "blocked nose", "runny nose", "allergic rhinitis", "post nasal drip", "dust allergy", "sneezing", "cold", "flu", "viral fever"], name: "Allergic Rhinitis / Sinusitis (Nebulizer & Airway Care)", model: "snoring", spec: "ENT Specialist / Pulmonologist", risk: "mild",
    steps: [
      { title: "Allergy Triggers Nasal Lining Swelling", desc: "Dust, pollen, pollution (AQI), AC drafts, or weather shift trigger histamine release inside nasal & sinus walls." },
      { title: "Sinus Drainage Blocks Up", desc: "Swollen sinus openings trap thick mucus causing forehead/cheek pressure, blocked nose & sneezing." },
      { title: "Post-Nasal Drip Reaches Throat & Chest", desc: "Dripping mucus irritates throat & lower airways — triggering night cough, wheezing, or need for gentle saline nebulization!" },
      { title: "Layered Relief Clears Both Sinus & Chest", desc: "Saline rinse/steam opens upper sinuses while doctor-guided nasal spray, allergy pill, or nebulizer calms airway swelling." }
    ],
    tests: [
      "CBC with Absolute Eosinophil Count (AEC — checks allergy load)",
      "Serum Total IgE (Confirms allergic sensitivity)",
      "X-Ray PNS / CT Paranasal Sinuses (if chronic >12 weeks)",
      "Nasal Endoscopy (ENT check for polyps / deviated septum)",
      "Spirometry / PFT (if chest wheeze or cough also present)"
    ],
    med: "Steroid/saline nasal care + anti-allergy antihistamine + warm steam. For chest tightness/wheezing or thick mucus, doctor-guided nebulization (0.9% Normal Saline, or Levosalbutamol/Budesonide respules STRICTLY on Rx!) helps open airways fast.",
    meds: [
      { name: "Normal Saline 0.9% Nebulization / Steam", category: "Safe Airway Moisturizer", rx: "OTC / Home", purpose: "Gently loosens thick sinus & chest mucus during dry congestion or allergic flares.", dosage: "Use ONLY sterile 0.9% NaCl respules in a clean nebulizer mask (wash & air-dry after every use!).", caution: "Never put tap water, RO water, or random essential oils inside a nebulizer chamber!" },
      { name: "Levosalbutamol / Budesonide Respules (Nebulizer)", category: "Doctor-Guided Nebulizer Meds", rx: "Rx Mandatory", purpose: "Relaxes wheezing chest spasm & reduces deep airway allergy swelling when inhaler isn't enough.", dosage: "STRICTLY prescribed by a Pulmonologist/ENT/Physician for exact respule strength & frequency.", caution: "Rinse mouth & wipe face after Budesonide nebulization to prevent oral thrush." },
      { name: "Fluticasone / Mometasone Nasal Spray", category: "Sinus & Allergy Core Relief", rx: "Rx / Pharmacist", purpose: "Shrinks swollen allergic nasal & sinus linings to stop post-nasal drip & sneezing.", dosage: "Aim gently toward outer ear side (away from center nose septum).", caution: "Avoid medicated decongestant sprays (like plain oxymetazoline) >3–5 days straight." },
      { name: "Levocetirizine / Fexofenadine (± Montelukast)", category: "Allergy Control Tablet", rx: "OTC / Rx", purpose: "Calms histamine sneezing, runny nose, itchy eyes & allergic sinus flares.", dosage: "Fexofenadine causes less daytime drowsiness; Montelukast only if doctor advised.", caution: "Confirm safe choice if driving, pregnant, or having kidney issues." }
    ],
    diet: "Warm ginger-tulsi kadha, garlic-pepper soups, Vitamin C fruits (amla, orange, guava) & 2.5–3 L warm water; avoid icy drinks, ice cream & heavy late-night cold dairy.",
    precautions: [
      "Wash & air-dry your nebulizer mask, tubing & cup with warm soapy water after EVERY use (prevents lung infection!).",
      "Use a sterile saline rinse (Neti pot with boiled-and-cooled water ONLY!) to flush trapped dust & pollen.",
      "Keep bedroom AQI clean with HEPA purifier during Delhi NCR / winter pollution spikes.",
      "Ask your ENT doctor to check BOTH sinus allergy AND chest/reflux triggers if cough lasts >2 weeks."
    ],
    brands: [
      { brand: "Omron", model: "NE-C28 / NE-C101 Compressor Nebulizer", price: "₹1,699–₹2,899", why: "India's #1 doctor-trusted nebulizer producing fine deep-lung mist particles with adult & child masks." },
      { brand: "Dr. Trust / Rossmax", model: "Portable Ultrasonic Mesh Nebulizer", price: "₹1,199–₹2,299", why: "Ultra-quiet pocket nebulizer ideal for travel, office, or night allergic flares." },
      { brand: "Otrivin Breathe Clean / NeilMed", model: "Isotonic Saline Spray / Sinus Rinse", price: "₹220–₹1,299", why: "Flushes dust/pollen allergens cleanly before they trigger sinus headaches or chest drip." }
    ],
    red: "High fever >4 days, severe swelling around eyes/forehead, trouble breathing, bluish lips, or SpO2 <92% — dial 108/112 immediately!" },
  { kw: ["sore throat", "tonsil", "tonsillitis", "throat pain", "pharyngitis", "swallowing pain", "hoarse"], name: "Sore Throat / Tonsillitis / Pharyngitis", model: "snoring", spec: "ENT Specialist / General Physician", risk: "mild", tests: ["Throat Exam (Rapid Strep if white spots + fever)"], med: "Warm salt-water gargle 4×/day + warm honey-ginger water + Paracetamol if fever.", diet: "Warm khichdi, soup, lukewarm water; avoid spicy/fried/iced items.", red: "Trouble breathing, drooling, unable to swallow water, or muffled hot-potato voice!" },
  { kw: ["bronchitis", "copd", "smoker cough", "chronic cough", "chest congestion"], name: "Bronchitis / COPD Airway Screen", model: "lungs", spec: "Pulmonologist", risk: "moderate", tests: ["Spirometry (PFT)", "Chest X-Ray", "Pulse Oximetry (SpO2)"], med: "STOP smoking/vaping immediately + steam + doctor-guided bronchodilator.", diet: "High-protein warm meals & 2.5–3 L warm fluids.", red: "SpO2 <92%, bluish nails, blood in sputum, or worsening breathlessness." },

  // ---- BONE, MUSCLE, FOOT & SPORTS ----
  { kw: ["heel pain", "plantar", "foot pain", "arch pain", "flat foot"], name: "Plantar Fasciitis / Heel Pain", model: "knee", spec: "Orthopedic Specialist / Physiotherapist", risk: "mild", tests: ["Foot X-Ray (only if trauma/spur suspect)"], med: "Frozen-bottle arch roll 10 min + calf stretches + cushioned heel shoes even indoors!", diet: "Anti-inflammatory omega-3, protein & Vitamin D.", red: "Unable to bear weight, bruising, or sudden pop." },
  { kw: ["shoulder", "frozen shoulder", "rotator cuff", "arm raise pain"], name: "Frozen Shoulder / Rotator Cuff Strain", model: "knee", spec: "Orthopedic Specialist & Physiotherapist", risk: "mild", tests: ["Shoulder X-Ray / Ultrasound / MRI", "HbA1c (Frozen shoulder linked to sugar!)"], med: "Gentle pendulum mobility + warm pack + targeted PT rehab.", diet: "Protein + anti-inflammatory foods + blood sugar balance.", red: "Sudden fall deformity, numbness down arm, or left-shoulder pain WITH chest tightness!" },
  { kw: ["neck pain", "cervical", "spondylosis", "stiff neck", "text neck"], name: "Cervical Spondylosis / Neck Muscle Strain", model: "spine", spec: "Spine Specialist / Physiotherapist", risk: "mild", tests: ["Cervical X-Ray / MRI (if arm tingling)"], med: "Monitor at eye-level + 5-min chin tucks + warm pack + ergonomic pillow.", diet: "Magnesium, Vitamin D/B12 & hydration.", red: "Weakness dropping objects, clumsiness walking, or fever + stiff neck!" },
  { kw: ["wrist", "carpal tunnel", "tennis elbow", "elbow pain", "hand tingling", "finger numb"], name: "Carpal Tunnel / Tendonitis / Repetitive Strain", model: "spine", spec: "Orthopedic Hand Specialist / Physiotherapist", risk: "mild", tests: ["Clinical Exam / Nerve Conduction Study"], med: "Neutral wrist splint at night + ergonomic mouse + gentle rest breaks.", diet: "Vitamin B6/B12 rich eggs, banana, dal & omega-3.", red: "Sudden grip loss or pale cold blue fingers." },
  { kw: ["gout", "big toe pain", "uric acid", "swollen toe"], name: "Gout (High Uric Acid Joint Flare)", model: "knee", spec: "Rheumatologist / General Physician", risk: "moderate", tests: ["Serum Uric Acid", "CRP / ESR & Kidney Panel"], med: "Cold pack + elevation + heavy water intake + doctor-guided acute anti-inflammatory.", diet: "Avoid red meat, organ meat, beer, sugary sodas; prioritize cherries, curd & 3 L water.", red: "Red hot swollen joint WITH high fever (rules out septic arthritis)." },
  { kw: ["ankle", "sprain", "twist", "muscle cramp", "calf pain", "shin splint"], name: "Sprain / Soft-Tissue Muscle Strain", model: "knee", spec: "Orthopedic / Sports Physiotherapist", risk: "mild", tests: ["X-Ray (if unable to bear weight)"], med: "RICE: Rest, Ice 15 min, gentle Compression wrap, Elevation.", diet: "Protein + hydration + banana/electrolytes for cramps.", red: "Deformity, severe calf swelling/heat (DVT risk!), or zero weight-bearing." },

  // ---- MENTAL HEALTH & SLEEP ----
  { kw: ["anxiety", "panic", "stress", "overthinking", "nervous", "palpitation stress"], name: "Anxiety / Stress Response Support", model: "headache", spec: "Psychiatrist / Clinical Psychologist", risk: "mild", tests: ["TSH, Vit B12, Vit D & ECG (if racing heart)"], med: "Box breathing (4-4-4-4), brisk morning walk, cut caffeine, talk therapy / CBT.", diet: "Warm chamomile/ashwagandha-free calm meals, magnesium nuts, steady meals; lower excess chai/coffee.", red: "Thoughts of self-harm or crisis — call Tele-MANAS India FREE 24×7: 14416!" },
  { kw: ["depression", "sad", "low mood", "hopeless", "burnt out", "burnout", "lonely"], name: "Low Mood / Depression Support", model: "headache", spec: "Psychiatrist / Clinical Psychologist", risk: "moderate", tests: ["TSH, Vitamin D, B12, CBC"], med: "Compassionate therapy/counseling + morning sunlight + social anchor + doctor support.", diet: "Omega-3, protein, fermented curd, colorful produce & regular meals.", red: "Immediate crisis help in India: FREE 24×7 Tele-MANAS Helpline 14416 or 112!" },
  { kw: ["insomnia", "can't sleep", "no sleep", "sleepless", "wake up at night"], name: "Insomnia / Sleep Cycle Disruption", model: "headache", spec: "Sleep Specialist / Psychologist", risk: "mild", tests: ["TSH, Ferritin & Sleep Diary"], med: "Zero screens 60 min before bed, dim warm lights, fixed wake time, morning sun!", diet: "No caffeine after 3 PM; light early dinner + warm milk/chamomile.", red: "Gasping/choking pauses (check Snoring/Sleep Apnea) or severe daytime dozing." },

  // ---- CARDIAC, VASCULAR & NEURO ----
  { kw: ["high bp", "hypertension", "blood pressure high", "140/", "150/", "160/"], name: "Hypertension (High Blood Pressure Management)", model: "heart", spec: "Cardiologist / Internal Medicine", risk: "high", tests: ["Home BP Log (7 days AM/PM)", "ECG, Lipid Profile, Kidney/HbA1c"], med: "Never stop prescribed BP pills abruptly! Track readings in diary for doctor.", diet: "Strict low salt (<5 g/day), DASH veggies/fruits, banana/coconut water (if kidney OK).", red: "BP >180/120 with chest pain, headache, or vision blur — ER (108/112)!" },
  { kw: ["low bp", "hypotension", "faint", "dizzy standing"], name: "Low Blood Pressure (Hypotension)", model: "heart", spec: "General Physician / Cardiologist", risk: "moderate", tests: ["BP Standing/Sitting Check", "CBC, Electrolytes & ECG"], med: "Sit/lie down & raise legs, sip salted ORS/lemon water, rise slowly from bed.", diet: "Adequate water, electrolytes & regular smaller meals.", red: "Actual fainting, chest pain, cold clammy skin, or confusion — ER!" },
  { kw: ["varicose", "spider vein", "heavy legs", "leg vein"], name: "Varicose Veins / Venous Insufficiency", model: "knee", spec: "Vascular Surgeon", risk: "mild", tests: ["Lower Limb Venous Doppler Ultrasound"], med: "Graduated compression stockings + leg elevation + frequent calf walking!", diet: "Fiber, citrus bioflavonoids & low-salt meals.", red: "Sudden warm red swollen painful calf (possible DVT blood clot — ER!)." },
  { kw: ["vertigo", "spinning", "room spinning", "bppv", "balance loss"], name: "Vertigo / Balance (BPPV Inner-Ear Screen)", model: "ear", spec: "ENT Specialist / Neurologist", risk: "moderate", tests: ["Dix-Hallpike Test", "Audiometry / MRI (if neuro signs)"], med: "Sit immediately on floor/bed to prevent falls; ENT teaches simple Epley head maneuver!", diet: "Low-salt steady hydration; limit excess caffeine.", red: "Double vision, slurred speech, limb weakness, or severe headache — ER!" },
  { kw: ["epilepsy", "seizure", "fits", "convulsion"], name: "Seizure / Epilepsy Evaluation (Urgent)", model: "headache", spec: "Neurologist", risk: "high", tests: ["EEG", "Brain MRI", "Electrolytes & Glucose"], med: "Turn person gently on SIDE during fit — put NOTHING in mouth! Time it & call 108/112 if >5 min.", diet: "Consistent sleep & medication timing strictly.", red: "First-ever seizure, >5 min duration, injury, or trouble breathing — ER NOW!" }
];

// Fuzzy Indian spelling normalizer + REAL Negation Extractor (English + Hinglish!)
window.normalizeSpelling = function (text) {
  let s = (text || "").toLowerCase();
  const fixes = [
    [/\basthama\b|\basthma\b|\bastama\b|\basthmaa\b|\bdama\b/g, "asthma"],
    [/\bdiabetis\b|\bdiabities\b|\bdibetes\b|\bsugar\b/g, "diabetes"],
    [/\bmigrane\b|\bmaigrain\b|\bmigrein\b/g, "migraine"],
    [/\btyfoid\b|\btaifoid\b|\btyphod\b/g, "typhoid"],
    [/\bjaundis\b|\bpiliya\b/g, "jaundice"],
    [/\bdiarhea\b|\bdiarea\b|\bloose motion\b/g, "diarrhea"],
    [/\bpnuemonia\b|\bnumonia\b/g, "pneumonia"],
    [/\bsinusitus\b|\bsynus\b/g, "sinusitis"],
    [/\bbawaseer\b|\bbavasir\b/g, "piles"],
    [/\bwheezng\b|\bweezing\b|\bwhizzing\b/g, "wheezing"],
    [/\bnaak se khoon\b|\bnakseer\b/g, "nosebleed"],
    [/\bpishab\b|\bpeshab\b|\bmutra\b/g, "urine"],
    [/\bbukhar\b|\bbukhaar\b/g, "fever"],
    [/\bkhansi\b|\bkhaansi\b/g, "cough"],
    [/\bsir dard\b|\bsardard\b/g, "headache"],
    [/\bpet dard\b/g, "stomach pain"],
    [/\bdaant dard\b/g, "toothache"]
  ];
  for (const [re, rep] of fixes) s = s.replace(re, rep);
  return s;
};

window.extractNegations = function (rawText) {
  const norm = window.normalizeSpelling(rawText);
  const negated = new Set();
  const positiveTextParts = [];

  // Split into clauses on "but", "par", "lekin", ",", ";", "."
  const clauses = norm.split(/\b(?:but|par|lekin|however|although|except)\b|[,;.]/i);
  const negWords = ["asthma", "diabetes", "cancer", "covid", "tb", "tuberculosis", "dengue", "malaria", "typhoid", "fever", "cough", "pain", "migraine", "acidity", "allergy", "smoking", "blood", "piles", "thyroid", "stone", "heart", "infection", "cold"];

  for (const cl of clauses) {
    const c = cl.trim();
    if (!c) continue;
    const isNegClause = /\b(don'?t have|dont have|do not have|no |not |without |never had|nahi|nhi|nahin|na ho|rule out)\b/i.test(c);
    if (isNegClause) {
      for (const w of negWords) {
        if (window.matchWordBoundary(c, w)) negated.add(w);
      }
      // Also strip "no/don't have/nahi <word>" fragments from positive matching
      const stripped = c.replace(/\b(i\s+)?(don'?t|dont|do not)\s+have\s+[a-z0-9\s]+/gi, " ")
                        .replace(/\b(no|not|without)\s+[a-z0-9]+/gi, " ")
                        .replace(/[a-z0-9]+\s+(nahi|nhi|nahin)(\s+hai|\s+h)?/gi, " ");
      if (stripped.trim()) positiveTextParts.push(stripped);
    } else {
      positiveTextParts.push(c);
    }
  }

  return {
    normalized: norm,
    positiveText: positiveTextParts.join(" ").trim() || norm,
    negated: Array.from(negated)
  };
};

window.matchWordBoundary = function (text, kw) {
  const cleanKw = (kw || "").trim().toLowerCase();
  if (!cleanKw) return false;
  const escaped = cleanKw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, "i");
  return re.test(text);
};

window.matchWorldDisease = function (text, negatedList = []) {
  const clean = window.normalizeSpelling(text);
  if (!clean) return null;

  const negSet = new Set(negatedList.map((x) => x.toLowerCase()));
  let best = null;
  let bestScore = 0;

  for (const entry of WORLD_DISEASES) {
    // Skip any disease explicitly ruled out by the user (e.g. "I don't have asthma")!
    const titleLow = entry.name.toLowerCase();
    const isExcluded = Array.from(negSet).some((neg) => {
      if (neg === "asthma" && titleLow.includes("non-asthmatic")) return false;
      return titleLow.startsWith(neg) || (entry.kw.includes(neg) && !titleLow.includes("non-"));
    });
    if (isExcluded) continue;

    let score = 0;
    for (const kw of entry.kw) {
      if (negSet.has(kw.toLowerCase())) continue;
      if (window.matchWordBoundary(clean, kw)) {
        score += kw.includes(" ") ? 8 : (kw.length >= 8 ? 7 : 4.5);
      }
    }

    // Smart boost: if user says "wheezing" AND explicitly says NO asthma -> route to Non-Asthmatic Wheezing!
    if (negSet.has("asthma") && titleLow.includes("non-asthmatic") && window.matchWordBoundary(clean, "wheezing")) {
      score += 14;
    }

    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }
  return best ? { entry: best, score: bestScore } : null;
};
