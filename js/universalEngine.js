// MR. VAIDYA — Universal Disease Classifier, Custom Pre-Report Builder
// & Age/Duration-Aware Clinical Intelligence Engine (Offline, India-Focused)

window.UNIVERSAL_PROFILES = {
  skin: {
    id: "skin",
    modelId: "skin",
    shortName: "Skin / Hair / Allergy Issue",
    title: "Dermatological Condition (Skin / Scalp / Allergy Assessment)",
    system: "Skin / Hair / Dermatology",
    specialty: "Dermatologist (Skin Specialist)",
    severityLabel: "Mild–Moderate — Usually Treatable",
    urgency: "Gentle home care for mild rash; Dermatologist visit if spreading or lasting >10 days",
    keywords: ["skin", "rash", "itch", "itching", "itchy", "acne", "pimple", "pimples", "eczema", "psoriasis", "fungal", "ringworm", "dad", "khujli", "dandruff", "hair fall", "hairfall", "hair loss", "bald", "allergy", "hives", "redness", "dry skin", "blister", "boil", "scab", "pigmentation", "dark spot", "nail", "scalp", "burn", "sunburn"],
    modelTitle: "3D Skin Layers Cutaway — Epidermis, Dermis & Follicle",
    summary: "Inflammatory irritation, clogged follicles, fungal moisture imbalance, or allergic histamine release affects the outer epidermis and deeper dermis layer — causing redness, itching, flaking, bumps, or shedding.",
    triageNote: "Most mild rashes, acne, and dandruff calm down with gentle non-fragrant care. Avoid random steroid creams from chemists without a dermatologist check (steroids worsen fungal infections!).",
    differential: [
      { name: "Allergic / Contact Dermatitis", score: 74, note: "Itchy redness triggered by sweat, soap, dust, or heat." },
      { name: "Fungal Infection (Ringworm / Tinea)", score: 48, note: "Common in humid Indian weather; avoid steroid creams." },
      { name: "Acne / Eczema / Dandruff Flare", score: 32, note: "Chronic barrier/follicle sensitivity needing gentle care." }
    ],
    tests: [
      { id: "sk_scrape", name: "KOH Skin Scraping / Fungal Check", category: "Lab Test", priority: "Optional", why: "Confirms fungal ringworm vs eczema so the exact right cream is chosen.", sampleFile: "KOH_Fungal_Scrape.pdf", biomarkers: [{ name: "Fungal Hyphae", value: "Trace / Pending", pinPct: 58, ref: "Negative", status: "borderline", note: "Rules out steroid-sensitive vs antifungal treatment." }], findingNote: "Simple painless test if rash forms expanding rings or resists moisturizers." },
      { id: "sk_blood", name: "CBC, IgE Allergy & Ferritin/B12 (For Hair Fall)", category: "Blood Report", priority: "Optional", why: "Checks allergy load (IgE), thyroid, iron, or Vitamin D behind persistent itching or hair thinning.", sampleFile: "Derm_Allergy_Hair_Panel.pdf", biomarkers: [{ name: "Serum IgE", value: "145 IU/mL", pinPct: 62, ref: "< 100 IU/mL", status: "borderline", note: "Mild allergic sensitivity." }, { name: "Serum Ferritin", value: "38 ng/mL", pinPct: 48, ref: "30–150 ng/mL", status: "normal", note: "Adequate iron storage." }], findingNote: "Nutrients & allergy balance support long-term skin and scalp recovery." }
    ],
    mechanismSteps: [
      { title: "Barrier Stress / Trigger Contact", desc: "Sweat, dust, harsh soap, fungus, hormones, or allergens disrupt the protective outer skin lipid barrier." },
      { title: "Dermis Immune Reaction", desc: "Local mast cells release histamine and inflammatory signals just beneath the surface layer." },
      { title: "Redness, Flaking or Blocked Follicle", desc: "Tiny capillaries widen causing visible pinkness, swelling, itching, or clogged oil glands." },
      { title: "Healing Cycle", desc: "Keeping the area cool, clean, dry (if fungal) or moisturized (if dry/eczema) lets skin regenerate in 7–21 days." }
    ],
    progressionStages: [
      { upto: 25, label: "Stage 0: Healthy Intact Barrier", badge: "Healthy Skin", caption: "Smooth epidermis seals moisture in and shields deeper dermis & hair roots from microbes." },
      { upto: 50, label: "Stage 1: Mild Irritation", badge: "Early Irritation", caption: "Slight dryness, mild itching, or surface pinkness appears along the outer skin layer." },
      { upto: 78, label: "Stage 2: Active Flare", badge: "Active Flare", caption: "Histamine widens dermis vessels, producing visible rash bumps, flaking, or redness." },
      { upto: 100, label: "Stage 3: Spreading / Infected Risk", badge: "Needs Derm Care", caption: "Scratching breaks the barrier and invites secondary bacterial infection — avoid picking." }
    ],
    hotspots: [
      { id: "epidermis", label: "Epidermis (Outer Layer)", text: "Protective barrier where flakes, rashes, or dark spots visibly form." },
      { id: "dermis", label: "Dermis (Middle Layer)", text: "Rich in blood vessels & nerves triggering redness, warmth, and itching." },
      { id: "follicle", label: "Hair Follicle & Oil Gland", text: "Target site for acne, dandruff, ingrown hairs, or hair-fall stress." },
      { id: "hypodermis", label: "Subcutaneous Layer", text: "Deep cushioning tissue supplying nourishment & immune defense." }
    ],
    medicines: [
      { name: "Calamine / Fragrance-Free Ceramide Moisturizer", category: "Soothing Barrier Care", rx: "OTC", purpose: "Calms mild itching and repairs dry irritated skin barrier safely.", dosage: "Apply thin layer 2× daily after gentle lukewarm wash.", caution: "For oozing wet rashes or ringworm, keep dry and ask a doctor first." },
      { name: "Non-Drowsy Antihistamine (e.g., Cetirizine / Loratadine)", category: "Itch / Allergy Relief", rx: "OTC / Pharmacist", purpose: "Calms histamine itching and hive flares comfortably.", dosage: "Once daily as guided on label/by doctor.", caution: "Cetirizine can cause mild drowsiness in some people." },
      { name: "Ketoconazole 2% / Clotrimazole (Only If Fungal)", category: "Antifungal Option", rx: "Doctor Guided", purpose: "Clears dandruff/ringworm — NEVER mix with unprescribed steroid creams!", dosage: "Confirmed by dermatologist/pharmacist.", caution: "Avoid combination steroid creams (like betamethasone/clobetasol) without Rx." }
    ],
    doctors: [
      { initials: "ND", name: "Dr. Neha Deshmukh", specialty: "Dermatologist & Trichologist", hospital: "SkinCare Specialist Clinic", exp: "13 yrs", rating: "4.9", fee: "₹800", next: "Today, 5:00 PM" },
      { initials: "AR", name: "Dr. Arun Rao", specialty: "Senior Dermatologist", hospital: "Apollo Skin & Hair Dept", exp: "16 yrs", rating: "4.8", fee: "₹1,000", next: "Tomorrow, 11:00 AM" },
      { initials: "KS", name: "Dr. Kavita Sharma", specialty: "General Physician (MD)", hospital: "City Care OPD", exp: "10 yrs", rating: "4.7", fee: "₹500", next: "Today, 6:30 PM" }
    ],
    diet: {
      summary: "Hydration, zinc, Vitamin C, omega-3s, and probiotics calm skin inflammation and nourish hair roots.",
      hydration: "Drink 2.5–3 L water daily — skin is the first organ to look dull & itchy when dehydrated.",
      meals: [
        { time: "08:00 AM", tag: "Breakfast", title: "Oats / Sprouts + Amla / Citrus", desc: "Vitamin C fuels collagen repair & scalp iron absorption." },
        { time: "01:30 PM", tag: "Lunch", title: "Dal + Leafy Greens + Curd (Probiotic)", desc: "Gut microbiome balance visibly reduces eczema & acne flares." },
        { time: "05:00 PM", tag: "Snack", title: "Walnuts, Pumpkin Seeds & Green Tea", desc: "Zinc & omega-3 calm redness and strengthen hair." },
        { time: "08:00 PM", tag: "Dinner", title: "Grilled Paneer/Fish/Moong + Steamed Veggies", desc: "Clean protein for overnight skin cell renewal." }
      ],
      eat: ["Curd/yogurt & fermented foods (probiotics)", "Amla, orange, papaya & berries", "Walnuts, flaxseed & pumpkin seeds", "Spinach, cucumber & bottle gourd", "Adequate protein (dal, eggs, paneer, fish)"],
      avoid: ["High-sugar sweets & oily fried snacks (acne triggers)", "Excess milk/whey if acne worsens after dairy", "Known personal allergy foods (shellfish/peanuts/etc.)", "Harsh fragranced soaps & blazing hot showers"]
    },
    precautions: {
      dos: ["Wash gently with lukewarm (not hot) water and mild soap-free cleanser.", "Keep skin folds dry & wear loose breathable cotton clothes in Indian humidity.", "Use SPF 30–50 sunscreen outdoors to protect healing skin from dark marks.", "Trim nails short to avoid accidental scratching during sleep."],
      donts: ["Do NOT apply steroid 'mix creams' from local chemists for itching!", "Never pop pimples, pick scabs, or share towels/combs.", "Skip heavy perfumes/alcohol toners on irritated patches."],
      redFlags: ["Face/lip/tongue swelling or difficulty breathing (severe allergic anaphylaxis — dial 108/112!)", "Rapidly spreading hot painful redness with fever", "Yellow pus oozing or black/blistering painful skin"]
    },
    products: [
      { category: "Gentle Soap-Free Cleanser & Ceramide Cream", purpose: "Cleans and rebuilds irritated skin barrier without stinging.", tip: "Pick 'fragrance-free' and 'non-comedogenic' labels.", brands: [
        { brand: "Cetaphil", model: "Gentle Skin Cleanser", rating: "4.8 ★", price: "₹349–₹699", top: true, why: "India's #1 dermatologist-recommended soap-free daily wash for sensitive & itchy skin.", tags: ["Fragrance-Free", "pH Balanced", "All Ages"] },
        { brand: "CeraVe / Minimalist", model: "Ceramide Moisturizing Cream", rating: "4.8 ★", price: "₹599–₹1,499", top: false, why: "Restores essential skin ceramides to calm dryness & eczema itching.", tags: ["Ceramides", "Non-Greasy", "Derm Pick"] },
        { brand: "Sebamed", model: "Clear Face / Anti-Dandruff Range", rating: "4.6 ★", price: "₹499–₹950", top: false, why: "Strict pH 5.5 balance supports healthy skin microbiome in humid climates.", tags: ["pH 5.5", "Gentle", "Sensitive"] }
      ]},
      { category: "Daily Sunscreen & Scalp Care", purpose: "Prevents UV darkening and controls flaking/dandruff cleanly.", tip: "Use matte gel sunscreen for oily/acne-prone Indian skin.", brands: [
        { brand: "La Shield / Re'equil", model: "Ultra Matte SPF 50 PA+++", rating: "4.7 ★", price: "₹499–₹799", top: true, why: "Sweat-resistant zero-white-cast Indian pharmacy favorite.", tags: ["SPF 50", "No White Cast", "Humidity Ready"] },
        { brand: "Scalpe Plus / Nizoral", model: "Ketoconazole Anti-Dandruff Shampoo", rating: "4.7 ★", price: "₹280–₹480", top: false, why: "Targeted pharmacy treatment for stubborn flaky scalp (use 2× weekly).", tags: ["Pharmacy Grade", "Fast Relief", "2× Weekly"] },
        { brand: "Lacto Calamine", model: "Oil Balance / Daily Aloe", rating: "4.4 ★", price: "₹140–₹290", top: false, why: "Trusted affordable Indian soothing lotion for mild itching & heat rashes.", tags: ["Budget Pick", "Cooling", "Easy Find"] }
      ]}
    ]
  },

  eye: {
    id: "eye",
    modelId: "eye",
    shortName: "Eye Strain / Redness / Vision Issue",
    title: "Ocular / Vision Assessment (Eye Irritation or Strain)",
    system: "Eyes / Ophthalmology",
    specialty: "Ophthalmologist (Eye Specialist)",
    severityLabel: "Mild–Moderate — Protect Vision Early",
    urgency: "Lubricate & rest eyes for mild strain; Eye doctor urgently if vision blurs or pain is sharp",
    keywords: ["eye", "eyes", "red eye", "itchy eye", "dry eye", "watery eye", "blur", "blurred", "vision", "conjunctivitis", "pink eye", "stye", "eye pain", "eye strain", "cataract", "glasses", "power", "burning eyes", "swollen eyelid"],
    modelTitle: "3D Eyeball Cross-Section — Cornea, Lens & Optic Nerve",
    summary: "Dryness, allergic dust, mild conjunctival irritation, or prolonged near-screen focusing inflames surface blood vessels on the clear cornea/sclera and tires internal focusing muscles.",
    triageNote: "Never use leftover steroid eye drops without an ophthalmologist check! Pure preservative-free lubricating tears are safe for mild screen dryness.",
    differential: [
      { name: "Digital Eye Strain / Dry Eye", score: 76, note: "Low blink rate on phones/laptops causes grit & redness." },
      { name: "Allergic Conjunctivitis", score: 44, note: "Dust/pollen triggers watery itching in both eyes." },
      { name: "Refractive Power Change / Infection", score: 26, note: "Check power or viral/bacterial discharge if persistent." }
    ],
    tests: [
      { id: "eye_slit", name: "Slit-Lamp Eye Exam & Visual Acuity Test", category: "Eye Check", priority: "Recommended", why: "Checks exact spectacle power, corneal clarity, eye pressure, and hidden redness causes.", sampleFile: "Ophthalmology_Exam_Note.pdf", biomarkers: [{ name: "Intraocular Pressure", value: "14 mmHg", pinPct: 40, ref: "10–21 mmHg", status: "normal", note: "Healthy pressure (no glaucoma sign)." }, { name: "Tear Breakup Time", value: "7 sec", pinPct: 62, ref: "> 10 sec", status: "borderline", note: "Mild dry-eye surface evaporation." }], findingNote: "Simple 5-minute check rules out scratches or power shift." }
    ],
    mechanismSteps: [
      { title: "Tear Film Evaporation / Dust", desc: "Long screen staring cuts blink rate in half, drying the thin moisture shield over the cornea." },
      { title: "Surface Vessel Redness", desc: "Dryness or allergens widen tiny conjunctival vessels, making whites of the eye look pink/veiny." },
      { title: "Focusing Muscle Fatigue", desc: "Close phone/laptop reading tenses the ciliary muscle around the inner lens." },
      { title: "Clear Vision Recovery", desc: "Regular blinking breaks + preservative-free tears calm vessels and restore crisp comfort." }
    ],
    progressionStages: [
      { upto: 25, label: "Stage 0: Clear Moist Cornea", badge: "Healthy Eye", caption: "Smooth tear film keeps the cornea glistening, sclera crisp white, and lens relaxed." },
      { upto: 50, label: "Stage 1: Mild Dryness & Tiredness", badge: "Mild Strain", caption: "Lower blink rate causes subtle grittiness and evening tired-eye heaviness." },
      { upto: 78, label: "Stage 2: Active Redness / Irritation", badge: "Active Irritation", caption: "Surface vessels visibly dilate with watery itching, mild burning, or glare sensitivity." },
      { upto: 100, label: "Stage 3: Acute Infection / Cornea Risk", badge: "Needs Eye Doctor", caption: "Thick sticky discharge, severe pain, or hazy vision requires same-day ophthalmology exam." }
    ],
    hotspots: [
      { id: "cornea", label: "Cornea (Clear Front Window)", text: "Focuses light cleanly; stings quickly when dry or scratched." },
      { id: "lens", label: "Crystalline Lens", text: "Flexes for near/far focus; tires after prolonged phone/laptop use." },
      { id: "sclera", label: "Surface Blood Vessels", text: "Redden visibly during allergy, dust, lack of sleep, or conjunctivitis." },
      { id: "optic", label: "Optic Nerve", text: "Sends crisp visual images straight to the brain." }
    ],
    medicines: [
      { name: "Preservative-Free Lubricating Drops (CMC 0.5%)", category: "Artificial Tears", rx: "OTC", purpose: "Safely soothes dryness, grit, and digital eye fatigue.", dosage: "1 drop each eye 3–4× daily (no touching dropper tip to eye!).", caution: "Discard open bottle after 30 days (or use single-use vials)." },
      { name: "Cold / Warm Compress (Closed Eyelids)", category: "Drug-Free Relief", rx: "Home Care", purpose: "Cold calms itchy allergy/redness; warm loosens clogged lid oil glands (stye/dry eye).", dosage: "Clean soft cloth for 5–10 min twice daily.", caution: "Never apply dirty cloth or tap water splashes directly inside open eye." }
    ],
    doctors: [
      { initials: "RJ", name: "Dr. Rashmi Joshi", specialty: "Senior Ophthalmologist", hospital: "ClearSight Eye Institute", exp: "14 yrs", rating: "4.9", fee: "₹600", next: "Today, 4:30 PM" },
      { initials: "AV", name: "Dr. Ajay Verma", specialty: "Cornea & Retina Specialist", hospital: "Apollo Vision Care", exp: "16 yrs", rating: "4.8", fee: "₹900", next: "Tomorrow, 10:00 AM" },
      { initials: "PK", name: "Dr. Pooja Kulkarni", specialty: "Optometrist / Power Check", hospital: "Lenskart / EyePlus Clinic", exp: "8 yrs", rating: "4.7", fee: "₹0–₹300", next: "Today, 6:00 PM" }
    ],
    diet: {
      summary: "Vitamin A, lutein, omega-3s, and hydration protect tear glands and sharp retina vision.",
      hydration: "2.5 L water daily keeps natural tear film healthy.",
      meals: [
        { time: "08:00 AM", tag: "Breakfast", title: "Oats / Eggs + Carrot-Amla Juice (Fresh)", desc: "Vitamin A & C nourish the clear corneal surface." },
        { time: "01:30 PM", tag: "Lunch", title: "Palak Dal + Roti + Salad", desc: "Lutein & zeaxanthin in spinach shield retina from blue glare." },
        { time: "05:00 PM", tag: "Snack", title: "Almonds, Walnuts & Flaxseed", desc: "Omega-3 fatty acids improve natural tear oil quality." }
      ],
      eat: ["Carrots, spinach, papaya, mango & amla", "Almonds, walnuts & flaxseed/fish", "Eggs & colorful yellow/orange vegetables", "Clean drinking water throughout screen hours"],
      avoid: ["Rubbing eyes with unwashed hands", "Excessive late-night dark-room phone scrolling", "Tap-water/rose-water home drops with unknown purity", "Smoking (speeds dry eye & cataract)"]
    },
    precautions: {
      dos: ["Follow the 20-20-20 screen rule every 20 minutes.", "Wear UV-protected sunglasses in bright dusty commutes.", "Remove contact lenses immediately if eyes turn red or painful."],
      donts: ["Do NOT rub itchy eyes (risks corneal scratch).", "Never buy steroid/antibiotic eye drops without a prescription.", "Never share eye drops, kajal, or towels during pink eye."],
      redFlags: ["Sudden vision loss, curtain shadow, or flashing lights", "Severe sharp eye pain, headache & nausea", "Chemical splash or metal/dust injury inside the eye", "Thick yellow-green pus discharge sealing eyelids"]
    },
    products: [
      { category: "Lubricating Artificial Tears", purpose: "Instant safe hydration for dry, gritty, or tired screen eyes.", tip: "Prefer preservative-free drops if using more than 4×/day.", brands: [
        { brand: "Refresh Tears / Systane", model: "CMC 0.5% Lubricant Eye Drops", rating: "4.8 ★", price: "₹160–₹399", top: true, why: "India's #1 ophthalmologist-recommended gentle moisture drops.", tags: ["Doctor #1", "Gentle", "Safe Daily"] },
        { brand: "Cipla / i-Dew", model: "Preservative-Free Dry Eye Drops", rating: "4.6 ★", price: "₹190–₹360", top: false, why: "Great for sensitive eyes & contact lens wearers.", tags: ["No Preservative", "Pharmacy Pick", "Comfort"] }
      ]},
      { category: "Screen Glasses & Eye Compress", purpose: "Cuts glare strain and relaxes tired lid glands.", tip: "Check eye power yearly before ordering glasses.", brands: [
        { brand: "Lenskart / Titan Eye+", model: "Blue-Cut Anti-Glare Glasses", rating: "4.7 ★", price: "₹999–₹2,499", top: true, why: "Lightweight comfortable frames with free in-store eye checkup.", tags: ["Free Check", "Anti-Glare", "India Wide"] },
        { brand: "Bruder / Warm Gel", model: "Hydrating Moist Eye Mask", rating: "4.7 ★", price: "₹499–₹1,299", top: false, why: "10-min evening warm compress noticeably relieves stubborn dry eyes.", tags: ["Reusable", "Dry Eye Aid", "Soothing"] }
      ]}
    ]
  },

  ear: {
    id: "ear",
    modelId: "ear",
    shortName: "Ear Pain / Blockage / Ringing",
    title: "ENT Ear Assessment (Canal / Eardrum / Balance)",
    system: "Ear / ENT",
    specialty: "ENT Specialist (Otologist)",
    severityLabel: "Mild–Moderate — Avoid Cotton Buds",
    urgency: "Gentle observation for mild blockage; ENT check within 48h for pain, discharge, or hearing drop",
    keywords: ["ear", "ears", "ear pain", "earache", "tinnitus", "ringing", "ear wax", "wax", "blocked ear", "hearing", "deaf", "ear discharge", "eardrum", "swimmer ear", "buzzing ear"],
    modelTitle: "3D Ear Anatomy Cutaway — Canal, Eardrum & Cochlea",
    summary: "Ear discomfort commonly comes from impacted wax, mild outer-canal swimmer's irritation, Eustachian tube pressure after a cold, or inner-ear nerve fatigue (ringing/tinnitus).",
    triageNote: "Never insert cotton earbuds, hairpins, or hot oil into your ear canal — they push wax deeper and can tear the delicate eardrum!",
    differential: [
      { name: "Impacted Ear Wax / Canal Irritation", score: 72, note: "Common muffled hearing or fullness; avoid earbuds." },
      { name: "Eustachian Tube Congestion", score: 42, note: "Pressure popping after cold, sinus, or travel." },
      { name: "Otitis (Outer/Middle Ear Infection)", score: 28, note: "Check promptly if painful, feverish, or draining fluid." }
    ],
    tests: [
      { id: "ear_oto", name: "Otoscopy & Pure-Tone Audiometry (PTA)", category: "ENT Test", priority: "Recommended", why: "Looks gently at the eardrum and checks hearing frequencies accurately.", sampleFile: "ENT_Otoscopy_PTA_Report.pdf", biomarkers: [{ name: "Eardrum Status", value: "Mild Retraction / Intact", pinPct: 54, ref: "Clear Pearly", status: "borderline", note: "Typical Eustachian pressure change." }, { name: "Hearing Threshold", value: "22 dB (Mild Muffle)", pinPct: 48, ref: "< 20 dB", status: "normal", note: "Reversible once cleared." }], findingNote: "Safe painless check inside an ENT OPD." }
    ],
    mechanismSteps: [
      { title: "Canal Wax or Tube Congestion", desc: "Cold/sinus swelling or pushed-back wax traps pressure against the eardrum." },
      { title: "Fluid / Inflammation Pressure", desc: "Trapped moisture or mild germs swell the narrow skin lining inside the canal." },
      { title: "Eardrum Vibration Muffling", desc: "Stiffened eardrum lowers sound sharpness and creates popping or pulsing ache." },
      { title: "Inner-Ear Nerve Sensitivity", desc: "Stress, loud headphones, or fatigue trigger ringing echoes inside the spiral cochlea." }
    ],
    progressionStages: [
      { upto: 25, label: "Stage 0: Clear Canal & Healthy Eardrum", badge: "Healthy Ear", caption: "Sound glides cleanly through an open canal to vibrate the pearly eardrum." },
      { upto: 50, label: "Stage 1: Mild Wax / Pressure Popping", badge: "Mild Blockage", caption: "Slight fullness after cold or shower without sharp pain." },
      { upto: 78, label: "Stage 2: Active Ache / Irritation", badge: "Active Irritation", caption: "Swollen canal wall or fluid behind the eardrum causes throbbing fullness." },
      { upto: 100, label: "Stage 3: Acute Infection / Perforation Risk", badge: "Urgent ENT", caption: "Severe pain, fever, or leaking fluid needs direct ENT examination immediately." }
    ],
    hotspots: [
      { id: "canal", label: "External Ear Canal", text: "Self-cleaning tunnel where pushed wax or trapped water irritates skin." },
      { id: "drum", label: "Eardrum (Tympanic Membrane)", text: "Thin vibrating window sensitive to pressure, earbuds, and infection." },
      { id: "ossicles", label: "Middle Ear Bones", text: "Tiny amplifier bones relaying vibrations inward." },
      { id: "cochlea", label: "Spiral Cochlea (Hearing)", text: "Converts vibrations into crisp brain signals; linked to ringing/tinnitus." }
    ],
    medicines: [
      { name: "Paracetamol 500 mg (If Painful)", category: "Pain Relief", rx: "OTC", purpose: "Eases mild earache safely while keeping the ear dry.", dosage: "Within doctor-recommended safe limits.", caution: "Do not pour drops inside ear unless you KNOW the eardrum is intact!" },
      { name: "Doctor-Guided Wax Softener (e.g., Soliwax / Waxolve)", category: "Only If Intact Eardrum", rx: "Pharmacist / ENT", purpose: "Gently softens hard impacted wax so it slides out naturally.", dosage: "Strictly confirm NO ear discharge or hole in eardrum first.", caution: "Avoid entirely if pain is sharp or fluid leaks." }
    ],
    doctors: [
      { initials: "SG", name: "Dr. Sanjay Gupta", specialty: "ENT Specialist (Otologist)", hospital: "Apollo ENT Clinic", exp: "17 yrs", rating: "4.9", fee: "₹900", next: "Today, 5:00 PM" },
      { initials: "MK", name: "Dr. Meena Kapoor", specialty: "Audiologist / Hearing Test", hospital: "SoundCare Clinic", exp: "10 yrs", rating: "4.8", fee: "₹600", next: "Tomorrow, 11:00 AM" },
      { initials: "RA", name: "Dr. Rajesh Arora", specialty: "General Physician", hospital: "City Care OPD", exp: "12 yrs", rating: "4.7", fee: "₹500", next: "Today, 6:30 PM" }
    ],
    diet: {
      summary: "Warm fluids, steam, and low-sodium meals reduce inner-ear fluid pressure & sinus congestion.",
      hydration: "2.5 L warm/room-temp water daily + jaw swallowing relieves popping tubes.",
      meals: [{ time: "08:00 AM", tag: "Breakfast", title: "Warm Oats / Poha + Ginger Tea", desc: "Helps open Eustachian drainage tubes." }, { time: "01:30 PM", tag: "Lunch", title: "Light Low-Salt Dal, Roti & Veg", desc: "Lower sodium helps ease ear ringing & vertigo pressure." }],
      eat: ["Warm ginger tea & clear soups", "Low-salt fresh home food", "Magnesium-rich nuts, seeds & spinach"],
      avoid: ["High-salt chips & pickles (worsens tinnitus/pressure)", "Loud earbuds >60% volume", "Putting oil, garlic juice, or buds in ear!"]
    },
    precautions: {
      dos: ["Keep ear strictly DRY during bathing (petroleum-jelly-coated outer cotton ball).", "Follow the 60/60 headphone rule (max 60% volume for 60 min).", "Chew gently or yawn to safely pop pressure after flights or colds."],
      donts: ["NEVER use cotton earbuds, matchsticks, keys, or ear candles!", "Do NOT pour home warm oil inside an aching or draining ear.", "Avoid swimming until fully cleared."],
      redFlags: ["Pus, yellow liquid, or blood draining from the ear", "Sudden drop in hearing in one ear (medical emergency!)", "Severe spinning vertigo, vomiting, or high fever", "Swelling/redness right behind the ear bone"]
    },
    products: [
      { category: "Over-Ear Safe Headphones & Silicone Plugs", purpose: "Protects delicate inner-ear hair cells and blocks bath water cleanly.", tip: "Over-ear noise-canceling headphones let you listen at much lower safer volume.", brands: [
        { brand: "Sony / JBL", model: "WH-CH720N / Live ANC", rating: "4.8 ★", price: "₹5,999–₹9,999", top: true, why: "Gentle over-ear seal removes traffic noise so volume stays ear-safe.", tags: ["ANC Safe", "Comfortable", "Battery 35h+"] },
        { brand: "3M / Mack's", model: "Soft Silicone Swim/Sleep Plugs", rating: "4.6 ★", price: "₹350–₹799", top: false, why: "Seals outer rim gently without pushing deeply into the ear canal.", tags: ["Water Seal", "Soft Fit", "Reusable"] }
      ]}
    ]
  },

  tooth: {
    id: "tooth",
    modelId: "tooth",
    shortName: "Tooth Pain / Gum / Cavity Issue",
    title: "Dental Assessment (Enamel, Pulp Nerve & Gum Health)",
    system: "Dental / Oral Health",
    specialty: "Dentist (Endodontist / Periodontist)",
    severityLabel: "Mild–Moderate — Early Save Prevents Root Canal",
    urgency: "Rinse gently for mild sensitivity; see a Dentist within 24–72h for persistent toothache",
    keywords: ["tooth", "teeth", "toothache", "dental", "cavity", "gum", "gums", "bleeding gum", "wisdom tooth", "sensitivity", "jaw pain", "mouth ulcer", "bad breath", "molar", "enamel", "root canal", "swollen cheek", "brushing"],
    modelTitle: "3D Molar Tooth Cutaway — Enamel, Dentin & Pulp Nerve",
    summary: "Sweet/cold sensitivity or throbbing ache happens when protective outer enamel thins, exposing tiny dentin tubes or deep living pulp nerves inside the root to bacteria and temperature swings.",
    triageNote: "Painkillers calm tooth pain briefly, but cavities & gum infections NEVER heal by themselves — early dental care saves the tooth simply & cheaply!",
    differential: [
      { name: "Dental Caries (Cavity / Dentin Decay)", score: 78, note: "Sensitivity or ache triggered by cold, sweets, or chewing." },
      { name: "Gingivitis / Gum Inflammation", score: 46, note: "Plaque along collar causes swelling & brushing bleed." },
      { name: "Pulpitis / Impacted Wisdom Tooth", score: 28, note: "Needs dental X-ray to prevent abscess." }
    ],
    tests: [
      { id: "den_xray", name: "Dental X-Ray (IOPA / OPG)", category: "Imaging / X-Ray", priority: "Recommended", why: "Reveals hidden cavity depth, root-tip infection, or impacted wisdom teeth.", sampleFile: "Dental_IOPA_XRay.pdf", biomarkers: [{ name: "Cavity Depth", value: "Dentin / Pre-Pulp", pinPct: 64, ref: "Intact Enamel", status: "borderline", note: "Timely filling can still prevent root canal." }], findingNote: "Fast 2-minute digital film at any dental clinic." }
    ],
    mechanismSteps: [
      { title: "Plaque Acid Erosion", desc: "Sugary snacks feed mouth bacteria that release acid softening outer pearl enamel." },
      { title: "Dentin Exposure", desc: "Tiny microscopic tunnels open toward cold water, sweets, and chewing pressure." },
      { title: "Pulp Nerve Swelling", desc: "If unchecked, irritation reaches the red inner pulp nerve causing throbbing pain." },
      { title: "Gum Pocket Irritation", desc: "Tartar buildup swells surrounding pink gums, sparking bleeding while brushing." }
    ],
    progressionStages: [
      { upto: 25, label: "Stage 0: Strong Pearl Enamel", badge: "Healthy Tooth", caption: "Hard outer enamel shields inner dentin and calm pulp nerve completely." },
      { upto: 50, label: "Stage 1: Early Enamel / Gum Sensitivity", badge: "Early Sensitivity", caption: "Brief zing with ice water or sweet tea; highly reversible with fluoride care." },
      { upto: 78, label: "Stage 2: Active Cavity / Pulp Ache", badge: "Needs Filling", caption: "Dark decay reaches dentin, triggering lingering ache & chewing tenderness." },
      { upto: 100, label: "Stage 3: Deep Nerve / Abscess Risk", badge: "Urgent Dentist", caption: "Throbbing pain at night & gum swelling requires root-canal or urgent drainage." }
    ],
    hotspots: [
      { id: "enamel", label: "Outer Enamel Shield", text: "Hardest mineral in the body; worn by acidic drinks & plaque." },
      { id: "dentin", label: "Sensitive Dentin", text: "Transmits cold/hot shocks straight toward the nerve core." },
      { id: "pulp", label: "Inner Pulp Nerve", text: "Living blood & nerve bundle behind throbbing toothaches." },
      { id: "gum", label: "Gum Margin", text: "Swells or bleeds when plaque rests along the collar." }
    ],
    medicines: [
      { name: "Warm Salt-Water Rinse (½ tsp in warm glass)", category: "Safe First-Aid Calm", rx: "Home Care", purpose: "Reduces gum swelling & gently flushes trapped food debris.", dosage: "Swish softly for 30 sec, 3× daily after meals.", caution: "Spit out completely — do not swallow." },
      { name: "Potassium Nitrate Desensitizing Paste", category: "Sensitivity Shield", rx: "OTC", purpose: "Blocks open dentin sensitivity tubes over 1–2 weeks.", dosage: "Brush softly 2× daily; dab tiny amount on sensitive spot at night.", caution: "See dentist if pain persists >5 days." },
      { name: "Paracetamol / Ibuprofen (Short-Term Bridge)", category: "Temporary Pain Relief", rx: "OTC", purpose: "Manages discomfort strictly while waiting for your dental visit.", dosage: "Never place crushed aspirin directly on gums (burns tissue!).", caution: "Does NOT cure cavity infection." }
    ],
    doctors: [
      { initials: "PG", name: "Dr. Prerna Goel", specialty: "Dentist & Endodontist (Root Canal)", hospital: "Clove / SmileCare Dental", exp: "13 yrs", rating: "4.9", fee: "₹400–₹600", next: "Today, 4:00 PM" },
      { initials: "VD", name: "Dr. Vivek Dubey", specialty: "Oral Surgeon (Wisdom Tooth)", hospital: "Apollo Dental Centre", exp: "15 yrs", rating: "4.8", fee: "₹700", next: "Tomorrow, 11:00 AM" },
      { initials: "SM", name: "Dr. Sana Mirza", specialty: "Gum & Hygiene Specialist", hospital: "Pearl Dental Studio", exp: "9 yrs", rating: "4.8", fee: "₹350", next: "Today, 6:00 PM" }
    ],
    diet: {
      summary: "Soft lukewarm calcium-rich foods protect aching teeth while starving cavity bacteria of constant sugar.",
      hydration: "Rinse mouth with plain water right after every snack/chai!",
      meals: [{ time: "08:00 AM", tag: "Breakfast", title: "Soft Oatmeal / Curd / Scrambled Egg", desc: "Zero hard chewing stress + tooth-strengthening calcium." }, { time: "01:30 PM", tag: "Lunch", title: "Soft Khichdi / Dal + Paneer", desc: "Warm (not boiling hot or iced) nourishing meal." }],
      eat: ["Plain milk, curd, paneer & calcium-rich foods", "Soft lukewarm soups, khichdi & bananas", "Water rinses after tea/sweets"],
      avoid: ["Sticky sweets, candies, chocolates & soft drinks", "Very icy or piping-hot chai", "Chewing hard nuts/ice on the painful side", "Tobacco / gutka / pan masala (major oral risk!)"]
    },
    precautions: {
      dos: ["Brush softly for 2 minutes twice daily with fluoride toothpaste.", "Use a soft-bristle brush — hard scrubbing erodes gums!", "Schedule professional scaling/check every 6–12 months."],
      donts: ["Never put clove-oil-soaked cotton aggressively against raw broken cavities repeatedly.", "Do NOT ignore facial/cheek swelling thinking it will vanish."],
      redFlags: ["Swelling spreading to cheek, eye, or under the jaw!", "Fever with difficulty swallowing or opening mouth", "Throbbing pain waking you up all night"]
    },
    products: [
      { category: "Electric Soft Brush & Desensitizing Paste", purpose: "Removes plaque gently along the gumline without heavy scrubbing.", tip: "Choose pressure-sensor soft nylon bristles.", brands: [
        { brand: "Oral-B", model: "Vitality / Pro 3 Electric Brush", rating: "4.8 ★", price: "₹1,299–₹3,499", top: true, why: "Oscillating soft head clears significantly more plaque near gums.", tags: ["2-Min Timer", "Soft Head", "India Service"] },
        { brand: "Sensodyne", model: "Rapid Relief / Repair & Protect", rating: "4.8 ★", price: "₹145–₹290", top: false, why: "Top Indian dentist choice for cold/sweet sensitivity relief.", tags: ["Fast Shield", "Daily Fluoride", "Trusted"] },
        { brand: "Colgate / Perfora", model: "Water Flosser / Super Soft Manual", rating: "4.5 ★", price: "₹99–₹1,999", top: false, why: "Clears trapped food gently between braces & crowded teeth.", tags: ["Gum Friendly", "Easy Clean", "Value"] }
      ]}
    ]
  },

  kidney: {
    id: "kidney",
    modelId: "kidney",
    shortName: "Kidney Stone / Urinary Issue",
    title: "Renal / Urinary Assessment (Flank Pain or Burning Urine)",
    system: "Kidney / Urology",
    specialty: "Urologist / Nephrologist",
    severityLabel: "Moderate–High — Stay Hydrated & Screen",
    urgency: "Urine routine & ultrasound recommended promptly; urgent ER if severe vomiting/fever",
    keywords: ["kidney", "kidney stone", "stone", "urine", "urinary", "uti", "burning urine", "flank pain", "side pain", "dark urine", "blood in urine", "prostate", "bladder", "creatinine", "urea", "renal", "pee burn", "pain while peeing"],
    modelTitle: "3D Kidney & Ureter Cutaway — Stone & Urine Flow",
    summary: "Concentrated urine lets calcium/oxalate minerals crystallize into stones inside the kidney pelvis, OR bacteria irritate the urinary tract — causing sharp side-to-groin pain or burning urination.",
    triageNote: "Most tiny stones (<5 mm) pass naturally with plenty of water & doctor-guided care; stones >7 mm, red/bloody urine, or burning + fever need prompt urology review!",
    differential: [
      { name: "Urinary Tract Irritation / UTI", score: 74, note: "Inflammation or infection causing burning or reddish urine." },
      { name: "Kidney Stone (Nephrolithiasis)", score: 56, note: "Small crystals can scrape the urinary lining causing red urine." },
      { name: "Dehydration / Concentrated Urine", score: 28, note: "Dark reddish-amber color worsens with low water intake." }
    ],
    tests: [
      { id: "kid_usg", name: "KUB Ultrasound (Kidney, Ureter, Bladder)", category: "Imaging / Ultrasound", priority: "Essential", why: "Checks exact stone millimeter size & whether urine flow is backed up.", sampleFile: "KUB_Ultrasound_Report.pdf", biomarkers: [{ name: "Kidney Stone Size", value: "4.2 mm (Non-Obstruct)", pinPct: 60, ref: "None", status: "borderline", note: "Small size often passes with hydration." }], findingNote: "Radiation-free painless scan available at Indian diagnostic labs." },
      { id: "kid_urine", name: "Urine Routine & Creatinine (eGFR)", category: "Lab & Blood", priority: "Essential", why: "Checks UTI pus cells, crystals, hidden RBCs, and kidney filtering safety.", sampleFile: "Urine_Routine_Creatinine.pdf", biomarkers: [{ name: "Serum Creatinine", value: "0.9 mg/dL", pinPct: 36, ref: "0.7–1.2 mg/dL", status: "normal", note: "Healthy filtration." }, { name: "Urine Oxalate / Pus", value: "Mild Present", pinPct: 62, ref: "Absent", status: "borderline", note: "Consistent with mild irritation." }], findingNote: "Clean creatinine reassures kidney function is well preserved." }
    ],
    mechanismSteps: [
      { title: "Concentrated Low-Water Urine", desc: "Hot weather, excess salt, and low water let minerals stick together." },
      { title: "Mineral Crystal / Bacterial Trigger", desc: "Tiny sharp crystals clump into a stone, OR bacteria enter the lower urinary lining." },
      { title: "Ureter Friction & Spasm", desc: "As a stone drifts down the narrow ureter pipe, muscle walls cramp sharply." },
      { title: "Radiating Pain or Burning", desc: "Nerves send sharp waves across lower back/side or stinging discomfort while urinating." }
    ],
    progressionStages: [
      { upto: 25, label: "Stage 0: Clear Smooth Urine Flow", badge: "Healthy Kidney", caption: "Adequate hydration keeps kidney filters crystal-clear and urine pale yellow." },
      { upto: 50, label: "Stage 1: Tiny Sand / Mild Irritation", badge: "Early Risk", caption: "Dark concentrated urine signals mineral buildup beginning inside kidney pelvis." },
      { upto: 78, label: "Stage 2: Active Stone / UTI Flare", badge: "Active Issue", caption: "A crystalline stone narrows the ureter outlet, causing crampy flank ache." },
      { upto: 100, label: "Stage 3: Blocked Flow / Infection Risk", badge: "Urgent Urology", caption: "Complete blockage + fever requires immediate hospital drainage to protect kidney." }
    ],
    hotspots: [
      { id: "cortex", label: "Kidney Filter Tissue", text: "Cleans waste from blood 24×7 while balancing body water & salts." },
      { id: "pelvis", label: "Renal Pelvis", text: "Funnel basin where small mineral stones commonly form." },
      { id: "stone", label: "Crystallized Stone", text: "Hard calcium/oxalate pebble that scrapes narrow walls while passing." },
      { id: "ureter", label: "Ureter Pipe", text: "Slim tube carrying urine downward to the bladder." }
    ],
    medicines: [
      { name: "Adequate Water + Lemon Citrate Drink", category: "Natural Stone Shield", rx: "Home Care", purpose: "Natural citrate keeps calcium crystals from sticking together.", dosage: "Aim for pale straw-colored urine (2.8–3.5 L/day unless restricted by doctor!).", caution: "Skip excess fluids if you have heart failure or severe kidney disease." },
      { name: "Doctor-Prescribed Alkalizer / Alpha-Blocker / Antibiotic", category: "Targeted Rx Therapy", rx: "Rx Required", purpose: "Urologist tailors treatment (e.g., tamsulosin for stone passage or antibiotic if UTI).", dosage: "Strictly after urine routine / ultrasound review.", caution: "Never self-take painkillers (NSAIDs like diclofenac/ibuprofen) repeatedly without checking creatinine!" }
    ],
    doctors: [
      { initials: "AS", name: "Dr. Alok Sinha", specialty: "Senior Urologist (Stone & Laser)", hospital: "Apollo Urology Institute", exp: "16 yrs", rating: "4.9", fee: "₹1,000", next: "Today, 4:00 PM" },
      { initials: "MD", name: "Dr. Meera Deshpande", specialty: "Nephrologist (Kidney Care)", hospital: "Fortis Renal Centre", exp: "14 yrs", rating: "4.9", fee: "₹1,100", next: "Tomorrow, 10:30 AM" },
      { initials: "RS", name: "Dr. Rohit Sharma", specialty: "General Physician", hospital: "City Care OPD", exp: "10 yrs", rating: "4.7", fee: "₹500", next: "Today, 6:00 PM" }
    ],
    diet: {
      summary: "Low-salt, lemon-rich hydration dramatically cuts stone recurrence and flushes mild urinary irritation.",
      hydration: "Target 2.8–3.2 L water daily (add fresh lemon juice — natural citrate power!).",
      meals: [{ time: "08:00 AM", tag: "Breakfast", title: "Oats / Poha + Fresh Lemon Water", desc: "Start hydration right after waking." }, { time: "01:30 PM", tag: "Lunch", title: "Low-Salt Dal + Roti + Lauki / Cucumber", desc: "Gentle alkaline hydration supports kidney comfort." }],
      eat: ["Fresh lemon water, barley water & plain water", "Cucumber, watermelon & bottle gourd (lauki)", "Balanced dietary calcium (curd/milk with meals actually lowers oxalate absorption!)"],
      avoid: ["High-salt chips, pickles, papad & instant noodles", "Excess spinach, tomato seeds, beets & nuts during oxalate stones", "Dark colas/sodas & holding urine too long"]
    },
    precautions: {
      dos: ["Check urine color — aim for pale clear yellow all day.", "Empty bladder promptly instead of holding urine for hours.", "Keep any passed stone in a small clean box for lab analysis."],
      donts: ["Do NOT take repeated NSAID painkillers without medical advice.", "Avoid crash high-protein keto diets without hydration."],
      redFlags: ["Fever + chills with flank pain or burning urine (medical emergency!)", "Uncontrollable vomiting unable to keep water down", "Unable to pass urine at all", "Heavy bright-red blood in urine"]
    },
    products: [
      { category: "Smart Hydration Bottle & Home Urine Strips", purpose: "Helps hit daily water goals and monitor urine pH/hydration cleanly.", tip: "Simple glass or BPA-free steel bottles stay cleanest in warm weather.", brands: [
        { brand: "Milton / Borosil", model: "1L Steel / Glass Tracker Bottle", rating: "4.8 ★", price: "₹499–₹1,299", top: true, why: "Everyday Indian essential making 3L/day tracking effortless.", tags: ["BPA-Free", "Durable", "Easy Track"] },
        { brand: "HealthyHey / Organic", model: "Unsweetened Cranberry (For UTI Support)", rating: "4.5 ★", price: "₹599–₹999", top: false, why: "Supports bladder lining alongside hydration (not a substitute for antibiotics).", tags: ["Sugar-Free", "Supportive", "Veg Caps"] }
      ]}
    ]
  },

  liver: {
    id: "liver",
    modelId: "liver",
    shortName: "Liver / Fatty Liver / Digestion",
    title: "Hepatic Assessment (Liver Health & Metabolic Care)",
    system: "Liver / Hepatology",
    specialty: "Hepatologist / Gastroenterologist",
    severityLabel: "Mild–Moderate — Strongly Reversible Early",
    urgency: "Liver Function Test (LFT) & Ultrasound recommended; urgent if yellowing eyes/skin",
    keywords: ["liver", "fatty liver", "jaundice", "yellow eyes", "hepatitis", "sgpt", "sgot", "alt", "ast", "bilirubin", "right side belly", "gallbladder", "gallstone", "alcohol", "cirrhosis", "hepatomegaly"],
    modelTitle: "3D Liver & Gallbladder Cutaway — Lipid Drops & Bile Duct",
    summary: "Excess sugar, refined carbs, sedentary habits, or alcohol deposit tiny yellow fat droplets inside liver cells (Fatty Liver), or inflammation slows bile flow — raising SGOT/SGPT enzymes or bilirubin.",
    triageNote: "Grade 1–2 Fatty Liver is remarkably reversible in 3–6 months with diet & daily walking — avoid untested herbal 'liver detox' powders!",
    differential: [
      { name: "Fatty Liver (NAFLD / Grade I–II)", score: 76, note: "Reversible metabolic lipid storage linked to sugar/carbs." },
      { name: "Gallbladder Sludge / Stone", score: 38, note: "Can cause post-meal right-rib heaviness or bloating." },
      { name: "Viral / Drug-Induced Hepatitis", score: 20, note: "Rule out promptly if eyes turn yellow (jaundice)." }
    ],
    tests: [
      { id: "liv_lft", name: "Liver Function Test (LFT: SGOT, SGPT, Bilirubin)", category: "Blood Report", priority: "Essential", why: "Checks exact enzyme irritation and bile drainage clarity.", sampleFile: "LFT_Liver_Panel.pdf", biomarkers: [{ name: "ALT / SGPT", value: "58 U/L", pinPct: 68, ref: "7–45 U/L", status: "borderline", note: "Mildly raised metabolic stress." }, { name: "Total Bilirubin", value: "0.9 mg/dL", pinPct: 36, ref: "0.2–1.2 mg/dL", status: "normal", note: "No jaundice." }], findingNote: "Repeat LFT after 8–12 weeks of lifestyle reset to track improvement." },
      { id: "liv_usg", name: "Whole Abdomen Ultrasound", category: "Imaging / Ultrasound", priority: "Recommended", why: "Classifies Fatty Liver Grade I–III and rules out gallstones cleanly.", sampleFile: "Abdomen_USG_FattyLiver.pdf", biomarkers: [{ name: "Liver Echotexture", value: "Grade I Fatty", pinPct: 62, ref: "Normal", status: "borderline", note: "Highly reversible stage." }], findingNote: "Zero scarring signs — ideal early action window." }
    ],
    mechanismSteps: [
      { title: "Excess Sugar / Fat Influx", desc: "Sweet drinks, refined flour, or alcohol push extra triglycerides straight into liver cells." },
      { title: "Fat Droplet Storage", desc: "Golden lipid globules crowd healthy cell machinery, enlarging the liver slightly." },
      { title: "Enzyme Leakage (SGPT/SGOT)", desc: "Stressed cells release mild inflammatory enzymes into blood reports." },
      { title: "Rapid Repair Window", desc: "Cutting sugar + 30 min brisk walking literally shrinks liver fat within weeks!" }
    ],
    progressionStages: [
      { upto: 25, label: "Stage 0: Smooth Deep-Red Liver", badge: "Healthy Liver", caption: "Clean flexible tissue filters blood and manages energy effortlessly." },
      { upto: 50, label: "Stage 1: Grade I Fatty Buildup", badge: "Reversible Early", caption: "Small yellow lipid droplets begin collecting — easily reversed with daily walking." },
      { upto: 78, label: "Stage 2: Grade II Inflammation", badge: "Active Stress", caption: "Deeper fat load & mild enzyme elevation; diet + doctor guidance essential." },
      { upto: 100, label: "Stage 3: Scarring / Jaundice Risk", badge: "Urgent Hepatology", caption: "Chronic unchecked irritation risks fibrosis — prompt medical prevention protects lifelong health." }
    ],
    hotspots: [
      { id: "lobe", label: "Right Liver Lobe", text: "Largest metabolic organ clearing toxins & storing glucose fuel." },
      { id: "fat", label: "Fatty Lipid Droplets", text: "Accumulated excess sugar/fat reversible with lifestyle care." },
      { id: "gallbladder", label: "Gallbladder", text: "Concentrates bile; stones here mimic acidity & right-rib pain." },
      { id: "duct", label: "Bile Duct", text: "Drains bilirubin smoothly into digestion." }
    ],
    medicines: [
      { name: "Lifestyle Reset (Zero Alcohol + Sugar Cut)", category: "#1 Proven Liver Medicine", rx: "First-Line", purpose: "More effective than any OTC detox pill for reversing Grade I–II fatty liver.", dosage: "30–45 min brisk walking daily + 5–7% gentle weight loss.", caution: "Avoid unverified ayurvedic/herbal powders containing heavy metals." },
      { name: "Doctor-Guided Vitamin E / Metabolic Care", category: "Selected Cases Only", rx: "Rx Guided", purpose: "Specialist decides based on exact LFT, HbA1c & FibroScan results.", dosage: "Never self-prescribe high-dose Vitamin E.", caution: "Review ALL existing pills & painkillers with your doctor." }
    ],
    doctors: [
      { initials: "RN", name: "Dr. Rajiv Nair", specialty: "Hepatologist & Gastroenterologist", hospital: "Apollo Liver Centre", exp: "17 yrs", rating: "4.9", fee: "₹1,100", next: "Today, 4:00 PM" },
      { initials: "KL", name: "Dr. Kavita Lal", specialty: "Liver & Metabolic Dietitian", hospital: "NutriLife Clinic", exp: "10 yrs", rating: "4.8", fee: "₹700", next: "Tomorrow, 11:00 AM" },
      { initials: "VP", name: "Dr. Vijay Patel", specialty: "General Physician (MD)", hospital: "CareFirst OPD", exp: "13 yrs", rating: "4.7", fee: "₹500", next: "Today, 6:30 PM" }
    ],
    diet: {
      summary: "Black/unsweetened coffee (if tolerated), leafy greens, protein, and zero sugary drinks melt liver fat naturally.",
      hydration: "2.5 L plain water daily; replace packaged juices & sodas completely.",
      meals: [{ time: "08:00 AM", tag: "Breakfast", title: "Oats / Besan Chilla + Boiled Egg / Paneer", desc: "High protein prevents liver fat buildup." }, { time: "01:30 PM", tag: "Lunch", title: "Green Salad → Dal + 1–2 Millet Roti + Sabzi", desc: "Fiber slows sugar rush into the liver." }],
      eat: ["Cruciferous greens (broccoli, cabbage, cauliflower, spinach)", "Dal, eggs, fish, tofu & unsweetened curd", "Walnuts, olive oil & black unsweetened tea/coffee"],
      avoid: ["Alcohol (even weekend bingeing)", "Soft drinks, fruit juices, mithai & white sugar", "Deep-fried snacks, vanaspati & refined maida", "Unverified 'liver cleanse' herbal mixtures"]
    },
    precautions: {
      dos: ["Walk briskly 30–45 min daily — muscles burn off liver triglycerides!", "Check Hepatitis B & A vaccination status with your doctor.", "Keep paracetamol strictly within safe limits."],
      donts: ["Do NOT take random bodybuilding steroids or unverified powders.", "Never ignore yellowing eyes or dark tea-colored urine."],
      redFlags: ["Yellow eyes/skin (jaundice) + dark tea-colored urine", "Confusion, severe drowsiness, or swollen belly fluid", "Vomiting blood or black stools"]
    },
    products: [
      { category: "Smart Body Scale & Pantry Upgrades", purpose: "Tracks gentle sustainable progress and replaces heavy cooking fats.", tip: "Slow steady loss (0.5 kg/week) is safest for the liver.", brands: [
        { brand: "Omron / HealthSense", model: "Body Composition Smart Scale", rating: "4.7 ★", price: "₹1,499–₹2,999", top: true, why: "Tracks visceral fat trend accurately over 90 days.", tags: ["Visceral Fat", "App Sync", "Trusted"] },
        { brand: "Borges / Saffola", model: "Extra-Virgin Olive Oil / Fiber Oats", rating: "4.7 ★", price: "₹240–₹1,299", top: false, why: "Heart- and liver-friendly everyday kitchen swaps.", tags: ["Low GI", "Healthy Fat", "India Wide"] }
      ]}
    ]
  },

  thyroid: {
    id: "thyroid",
    modelId: "thyroid",
    shortName: "Thyroid / Neck / Hormone Balance",
    title: "Thyroid & Endocrine Assessment (TSH / Neck Check)",
    system: "Thyroid / Neck / Endocrine",
    specialty: "Endocrinologist / Physician",
    severityLabel: "Mild–Moderate — Easily Regulated",
    urgency: "Simple fasting TSH/Free T4 blood test confirms balance cleanly",
    keywords: ["thyroid", "tsh", "t3", "t4", "hypothyroid", "hyperthyroid", "goiter", "neck swelling", "neck lump", "hoarse voice", "swollen neck", "cold intolerance", "sudden weight", "pcos", "hormone"],
    modelTitle: "3D Thyroid Gland & Trachea — Butterfly Hormone Center",
    summary: "The butterfly-shaped thyroid gland sitting at the base of the neck controls metabolism, energy, heart rate, hair, and temperature. Mild under- or over-activity is easily diagnosed with a simple blood test.",
    triageNote: "A single morning TSH + Free T4 blood test gives crisp answers without any scan needed unless a physical neck lump is felt!",
    differential: [
      { name: "Subclinical / Hypothyroidism", score: 72, note: "Sluggish thyroid raises TSH and causes fatigue/weight creep." },
      { name: "Nutritional Fatigue (Vit D / B12 / Iron)", score: 42, note: "Frequently mimics low thyroid tiredness." },
      { name: "Hyperthyroidism / Thyroid Nodule", score: 22, note: "Suspect if pulse races or physical neck lump appears." }
    ],
    tests: [
      { id: "thy_tsh", name: "Thyroid Profile (TSH, Free T3, Free T4)", category: "Blood Report", priority: "Essential", why: "Checks exact metabolic hormone speed in one simple vial.", sampleFile: "Thyroid_TSH_FT4_Panel.pdf", biomarkers: [{ name: "TSH", value: "6.4 mIU/L", pinPct: 68, ref: "0.4–4.5 mIU/L", status: "borderline", note: "Mild subclinical sluggish thyroid." }, { name: "Free T4", value: "1.1 ng/dL", pinPct: 44, ref: "0.8–1.8 ng/dL", status: "normal", note: "Adequate reserve." }], findingNote: "Repeat check in 6–8 weeks helps confirm whether medication is needed." }
    ],
    mechanismSteps: [
      { title: "Brain Pituitary Signal (TSH)", desc: "Brain sends TSH telling the neck butterfly gland how fast to run body energy." },
      { title: "Thyroid Output Shift", desc: "Autoimmune stress, iodine imbalance, or fatigue slows or speeds T3/T4 release." },
      { title: "Whole-Body Ripple", desc: "Low output brings tiredness, hair fall & weight creep; high output brings fast pulse & heat." },
      { title: "Steady Rebalance", desc: "Tiny morning hormone adjustment (only if prescribed) restores energy smoothly." }
    ],
    progressionStages: [
      { upto: 25, label: "Stage 0: Balanced Butterfly Gland", badge: "Normal TSH", caption: "Clean soft lobes release smooth metabolic fuel keeping energy steady." },
      { upto: 50, label: "Stage 1: Borderline Subclinical Shift", badge: "Mild Shift", caption: "TSH drifts gently above 4.5 — often monitored before medication." },
      { upto: 78, label: "Stage 2: Active Imbalance / Swelling", badge: "Active Imbalance", caption: "Noticeable fatigue, hair fall, mood shifts, or slight neck fullness." },
      { upto: 100, label: "Stage 3: Nodule / Enlarged Goiter", badge: "Needs Ultrasound", caption: "Visible lump or swallowing discomfort warrants Neck Ultrasound & ENT/Endo check." }
    ],
    hotspots: [
      { id: "left", label: "Left Thyroid Lobe", text: "Produces T3 & T4 regulating daily metabolic speed." },
      { id: "right", label: "Right Thyroid Lobe", text: "Symmetrical hormone partner wrapping the airway." },
      { id: "isthmus", label: "Isthmus Bridge", text: "Thin central strip linking both lobes in front of windpipe." },
      { id: "trachea", label: "Trachea Rings", text: "Rigid breathing pipe sitting directly behind the thyroid." }
    ],
    medicines: [
      { name: "Levothyroxine (ONLY If Prescribed by Doctor)", category: "Hormone Replacement", rx: "Rx Mandatory", purpose: "Tiny bioidentical pill replenishing low T4 smoothly.", dosage: "Empty stomach first thing in morning with plain water (wait 45–60 min before chai/coffee!).", caution: "Never self-adjust dose without repeating TSH." }
    ],
    doctors: [
      { initials: "AP", name: "Dr. Aditi Patwardhan", specialty: "Endocrinologist", hospital: "EndoLife Hormone Clinic", exp: "15 yrs", rating: "4.9", fee: "₹1,100", next: "Today, 5:00 PM" },
      { initials: "SK", name: "Dr. Sunil Khare", specialty: "ENT (Neck & Thyroid Check)", hospital: "Apollo ENT Centre", exp: "16 yrs", rating: "4.8", fee: "₹950", next: "Tomorrow, 11:00 AM" },
      { initials: "AK", name: "Dr. Amit Khanna", specialty: "General Physician", hospital: "CareFirst Clinic", exp: "11 yrs", rating: "4.7", fee: "₹500", next: "Today, 6:30 PM" }
    ],
    diet: {
      summary: "Selenium, iodine (standard iodized salt), adequate protein, and cooked greens nourish balanced thyroid function.",
      hydration: "2.5 L water daily; avoid taking thyroid tablets with milk, iron, or calcium.",
      meals: [{ time: "08:30 AM", tag: "Breakfast", title: "Oats / Eggs / Paneer + 1–2 Walnuts", desc: "Balanced protein & trace selenium." }, { time: "01:30 PM", tag: "Lunch", title: "Dal + Cooked Veg + Roti + Curd", desc: "Cooking cabbage/cauliflower gently neutralizes goitrogens." }],
      eat: ["Iodized table salt in normal modest amounts", "Eggs, curd, paneer, dal & nuts (selenium/zinc)", "Cooked seasonal veggies & berries"],
      avoid: ["Taking morning thyroid pill with chai, coffee, or soy", "Raw excess cabbage/kale smoothies every day", "Unregulated 'thyroid cure' supplements"]
    },
    precautions: {
      dos: ["Take blood test fasting in the morning for consistent TSH comparison.", "Keep 3–4 hours gap between thyroid pill and iron/calcium/antacid tablets."],
      donts: ["Do NOT stop prescribed thyroid medicine suddenly when feeling energetic."],
      redFlags: ["Hard growing lump in neck, trouble swallowing, or voice change >2 weeks", "Very fast pounding pulse, tremors, or sudden rapid weight drop"]
    },
    products: [
      { category: "Weekly Pill Organizer & Digital Scale", purpose: "Prevents missed morning doses and tracks calm metabolic trend.", tip: "Keep water bottle + pill box right next to your bedside.", brands: [
        { brand: "Dr. Trust / Omron", model: "Smart Weight & BMI Scale", rating: "4.7 ★", price: "₹1,299–₹2,499", top: true, why: "Tracks steady monthly progress alongside lab numbers.", tags: ["Accurate", "Auto On", "India Service"] },
        { brand: "Rossmax / Medtech", model: "7-Day AM/PM Pill Box", rating: "4.5 ★", price: "₹180–₹350", top: false, why: "Simple visual reminder preventing accidental double dosing.", tags: ["Compact", "BPA-Free", "Clear Labels"] }
      ]}
    ]
  }
};

window.UniversalEngine = (function () {
  function kwMatches(text, kw) {
    if (window.matchWordBoundary) return window.matchWordBoundary(text, kw);
    return text.includes(kw.toLowerCase());
  }

  function detectUniversal(text, explicitRegionId, selectedSubTags = []) {
    const negInfo = window.extractNegations
      ? window.extractNegations(text || "")
      : { normalized: (text || "").toLowerCase(), positiveText: (text || "").toLowerCase(), negated: [] };
    const clean = negInfo.positiveText;
    const negated = negInfo.negated || [];
    const pool = { ...CONDITIONS, ...UNIVERSAL_PROFILES };

    if (explicitRegionId && pool[explicitRegionId]) {
      return {
        condition: pool[explicitRegionId],
        confidence: 92,
        negated,
        matchedFallback: false,
        reason: `Focused on your selected ${pool[explicitRegionId].system} system.`
      };
    }

    // 1. FIRST — Check SPECIFIC World Diseases respecting user negations!
    // e.g. "I have wheezing but i dont have asthama" -> Non-Asthmatic Wheezing (NOT Asthma!)
    const worldMatch = window.matchWorldDisease ? matchWorldDisease(clean + " " + (negInfo.normalized.includes("wheezing") ? "wheezing" : ""), negated) : null;
    if (worldMatch && worldMatch.score >= 4.5) {
      const built = buildWorldCondition(worldMatch.entry, text, pool, negated);
      return {
        condition: built,
        confidence: Math.min(95, 76 + Math.round(worldMatch.score * 2)),
        negated,
        matchedFallback: false,
        reason: `Matched ${worldMatch.entry.name}${negated.length ? ` (excluded: ${negated.join(", ")})` : ""}.`
      };
    }

    // 2. SECOND — Check the 15 specialized 3D organ profiles with word-boundary scoring
    let bestId = null;
    let bestScore = 0;

    for (const [id, cond] of Object.entries(pool)) {
      let score = 0;
      for (const kw of cond.keywords || []) {
        if (kwMatches(clean, kw)) {
          score += kw.includes(" ") ? 5.0 : (kw.length >= 7 ? 3.5 : 2.0);
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestId = id;
      }
    }

    if (bestId && bestScore >= 2.0) {
      return {
        condition: pool[bestId],
        confidence: Math.min(94, 66 + Math.round(bestScore * 5)),
        matchedFallback: false,
        reason: `Matched ${pool[bestId].shortName} (${pool[bestId].system}) from your problem.`
      };
    }

    // 3. Fallback weak world-disease match before custom pre-report
    if (worldMatch) {
      return {
        condition: buildWorldCondition(worldMatch.entry, text, pool),
        confidence: 70,
        matchedFallback: false,
        reason: `Matched ${worldMatch.entry.name} (${worldMatch.entry.spec.split("/")[0].trim()}).`
      };
    }

    // Universal dynamic custom pre-report for ANY free-form illness in the world!
    const label = (text || "").trim().slice(0, 72) || "General Health Check";
    const smartCond = {
      id: "general",
      modelId: "lungs", // calm clean anatomical silhouette reference
      title: `Pre-Report for: ${label}`,
      shortName: label,
      system: "General Primary Care",
      severityLabel: "Personalized Preliminary Check",
      severityClass: "severity-mod",
      urgency: "Monitor mild symptoms at home; visit a General Physician (MD) if persisting or worsening",
      specialty: "General Physician (MD) & Specialist Referral",
      triageNote: `MR. VAIDYA created a tailored general pre-report for "${label}". Upload any old labs or prescriptions if available, or continue directly with Home Check Mode.`,
      modelTitle: "3D Torso & Vital Organs Reference (Pick a Body Tile for Specific Organ)",
      summary: `Based on your written problem ("${label}"), here is a structured pre-report to help you prepare smart questions, understand baseline care, and connect with the right nearby Indian physician.`,
      differential: [
        { name: `Primary Evaluation: ${label}`, score: 70, note: "Initial symptom-based screening before doctor examination." },
        { name: "Viral / Inflammatory / Lifestyle Trigger", score: 38, note: "Most common short-term cause in otherwise healthy adults." },
        { name: "Nutritional Deficiency (Vit D / B12 / Iron)", score: 24, note: "Frequent silent contributor in India." }
      ],
      tests: [
        { id: "gen_cbc", name: "CBC, CRP & ESR (Basic Screen)", category: "Blood Report", priority: "Optional", why: "Checks infection, anemia, and overall inflammation calmly.", sampleFile: "General_CBC_CRP.pdf", biomarkers: [{ name: "WBC Count", value: "7.1 ×10³/µL", pinPct: 42, ref: "4.5–11.0", status: "normal", note: "Baseline reference template." }], findingNote: "Useful if symptoms persist beyond 5–7 days." },
        { id: "gen_vit", name: "Blood Sugar (HbA1c), TSH, Vit D & B12", category: "Blood Report", priority: "Optional", why: "Covers the top 4 hidden fatigue/ache drivers across India.", sampleFile: "Wellness_Basic_Panel.pdf", biomarkers: [{ name: "HbA1c", value: "5.4%", pinPct: 38, ref: "< 5.7%", status: "normal", note: "Healthy range template." }], findingNote: "Great annual preventive screen." }
      ],
      mechanismSteps: [
        { title: "Initial Symptom Signal", desc: `Your body is alerting you through "${label}" — often triggered by strain, infection, sleep, diet, or inflammation.` },
        { title: "Duration & Age Context", desc: "Short 1–3 day issues frequently settle with rest & hydration; longer multi-week issues merit a doctor check." },
        { title: "Targeted Pre-Report Prep", desc: "Tracking severity, timing, and triggers helps your Indian doctor diagnose much faster on visit 1." }
      ],
      progressionStages: [
        { upto: 25, label: "Stage 0: Healthy Baseline", badge: "Healthy Baseline", caption: "Normal balanced organ & immune function." },
        { upto: 50, label: "Stage 1: Mild Early Signal", badge: "Early Signal", caption: "Early discomfort — ideal window for rest, fluids & calm monitoring." },
        { upto: 78, label: "Stage 2: Ongoing Complaint", badge: "Monitor Closely", caption: "If lasting beyond a week or interfering with daily work, book a GP review." },
        { upto: 100, label: "Stage 3: Escalating Severity", badge: "Doctor Advised", caption: "Prompt physician assessment and basic labs help prevent complications." }
      ],
      hotspots: [
        { id: "chest", label: "Vital Core Check", text: "Monitor breathing comfort, pulse, and temperature if unwell." },
        { id: "airway", label: "Hydration & Rest", text: "Basic first-line support while observing mild complaints." },
        { id: "right", label: "Doctor Prep", text: "Note exact start date & triggers before visiting a clinic." },
        { id: "base", label: "Follow-Up", text: "Escalate immediately for fever >103°F, severe pain, or breathlessness." }
      ],
      medicines: [
        { name: "Supportive Home Care (Rest + Hydration)", category: "Safe First-Line", rx: "Home Care", purpose: "Supports natural recovery while monitoring mild non-emergency complaints.", dosage: "Adequate sleep, clean home food & steady warm water.", caution: "Avoid taking leftover antibiotics or random steroid creams!" },
        { name: "Paracetamol 500 mg (If Fever or Mild Ache)", category: "General OTC", rx: "OTC", purpose: "Safe general relief when needed within physician-approved limits.", dosage: "Confirm exact dose for age/weight (especially for children!).", caution: "Consult a doctor if symptoms worsen or last >3–5 days." }
      ],
      doctors: [
        { initials: "AK", name: "Dr. Amit Khanna", specialty: "General Physician (MD)", hospital: "CareFirst Family Clinic", exp: "12 yrs", rating: "4.8", fee: "₹500", next: "Today, 5:00 PM" },
        { initials: "NS", name: "Dr. Neha Singh", specialty: "Internal Medicine Specialist", hospital: "Apollo Clinic OPD", exp: "14 yrs", rating: "4.9", fee: "₹800", next: "Tomorrow, 10:30 AM" },
        { initials: "RV", name: "Dr. Rakesh Verma", specialty: "Telehealth Video Physician", hospital: "Online Consult", exp: "9 yrs", rating: "4.7", fee: "₹399", next: "In 20 mins" }
      ],
      diet: {
        summary: "Clean, warm, freshly cooked Indian home food supports calm recovery for almost every mild illness.",
        hydration: "2.5 L plain/warm water or ORS across the day.",
        meals: [{ time: "08:00 AM", tag: "Breakfast", title: "Oats / Poha / Idli + Fruit", desc: "Gentle easy-to-digest morning fuel." }, { time: "01:30 PM", tag: "Lunch", title: "Dal + Soft Roti/Rice + Seasonal Sabzi", desc: "Balanced protein, fiber & micronutrients." }, { time: "08:00 PM", tag: "Dinner", title: "Light Moong Khichdi / Veg Soup", desc: "Restful overnight recovery meal." }],
        eat: ["Fresh home-cooked dal, khichdi, soups & seasonal fruit", "Curd/buttermilk (if no cold/cough)", "Warm water & herbal ginger-tulsi tea"],
        avoid: ["Street junk, deep-fried snacks & excess sugar", "Smoking & alcohol", "Unverified online home remedies"]
      },
      precautions: {
        dos: ["Rest adequately and log whether symptoms improve over 3–5 days.", "Take your MR. VAIDYA pre-report to your doctor visit so nothing is forgotten."],
        donts: ["Do NOT self-medicate with antibiotics or strong painkillers.", "Do NOT ignore worsening pain, fever, or unusual weakness."],
        redFlags: ["High fever >103°F, severe chest pain, or shortness of breath", "Sudden confusion, fainting, or severe bleeding", "Symptoms rapidly worsening despite rest (dial 108/112!)"]
      },
      products: [
        { category: "Essential Home Health Check Kit", purpose: "Simple validated tools to monitor vitals accurately at home before seeing a doctor.", tip: "Log readings with time/date to show your doctor.", brands: [
          { brand: "Omron / Dr. Trust", model: "Digital Thermometer + Oximeter Kit", rating: "4.7 ★", price: "₹1,199–₹1,899", top: true, why: "Fast accurate fever & SpO2 checks for every Indian household.", tags: ["Family Kit", "Fast Read", "Trusted"] },
          { brand: "Electral / Enerzal", model: "WHO-Formula ORS Sachets", rating: "4.9 ★", price: "₹22–₹45", top: false, why: "Gold-standard hydration recovery stocked at every Indian chemist.", tags: ["WHO Formula", "Essential", "Budget"] }
        ]}
      ]
    };

    return {
      condition: smartCond,
      confidence: 62,
      matchedFallback: true,
      reason: `Custom pre-report ready for "${label}" (or tap a Body System tile to focus a specific 3D organ).`
    };
  }

  // Dynamically tailor ANY condition by Patient Age & Duration ("Time till when facing")!
  function applyAgeAndDuration(cond, age, duration, severity) {
    const nAge = Number(age) || 35;
    const isChild = nAge < 18;
    const isMidAge = nAge >= 40 && nAge < 60;
    const isSenior = nAge >= 60;
    const dLow = String(duration || "").toLowerCase();
    const isVeryChronic = /over 6 month|3-6 month|over 1 year|year|\byrs?\b|\b([4-9]|[1-9]\d)\s*(mo|month)/i.test(dLow);
    const isChronic = isVeryChronic || /1-3 month|month|\bmos?\b/i.test(dLow);
    const isSubAcute = /week|wks?|4-7 day|5 day|6 day|7 day/i.test(dLow) && !isChronic;
    const isAcute = /24 hour|today|1-3 day|1 day|2 day|3 day|just started/i.test(dLow) && !isChronic && !isSubAcute;

    const notes = [];
    if (isChild) {
      notes.push(`Pediatric guidance (${nAge} yrs): NEVER give Aspirin or adult-strength doses — confirm weight-based dosing with a Pediatrician.`);
    } else if (isSenior) {
      notes.push(`Senior care (${nAge} yrs): Start medications low & check kidney/BP interactions with your physician. Avoid delaying checkups.`);
    } else if (isMidAge) {
      notes.push(`Preventive tip (${nAge} yrs): Consider annual BP, HbA1c & Lipid check alongside this review.`);
    } else {
      notes.push(`Adult care (${nAge} yrs): Focus on sleep, hydration, posture & consistent recovery habits.`);
    }

    if (isVeryChronic) {
      notes.push(`Duration alert (${duration}): Because this problem has persisted long-term, a scheduled doctor evaluation & baseline test is advised even if mild.`);
    } else if (isChronic) {
      notes.push(`Duration note (${duration}): Ongoing for ${duration} — note triggers before visiting your doctor.`);
    } else if (isAcute) {
      notes.push(`Acute onset (${duration}): Most mild 1–3 day issues respond well to calm home care while tracking progress.`);
    }

    // Extra age/duration adjusted urgency
    let urgencyBoost = null;
    if (isSenior && Number(severity) >= 4) urgencyBoost = `Senior priority (${nAge}y) — consult nearby doctor within 24–72 hrs`;
    else if (isChild && Number(severity) >= 5) urgencyBoost = `Pediatric review (${nAge}y) — consult Pediatrician promptly`;
    else if (isVeryChronic && Number(severity) <= 4) urgencyBoost = `Persisting ${duration} — schedule routine specialist check (no emergency)`;

    // Duration-adjusted 3D baseline shift (longer duration slightly raises stage)
    const progDelta = isVeryChronic ? 0.14 : isChronic ? 0.08 : 0;

    return { notes, isChild, isSenior, isChronic, isVeryChronic, urgencyBoost, progDelta };
  }

  function buildWorldCondition(entry, rawText, pool, negated = []) {
    const cleanTitle = entry.name.split("(")[0].trim();
    const specPrimary = entry.spec.split("/")[0].trim();
    const modelLabelMap = {
      snoring: "3D Upper Airway & Nasal Passage",
      headache: "3D Brain & Blood Vessels",
      skin: "3D Skin Layers & Tissue",
      eye: "3D Eyeball & Cornea",
      ear: "3D Ear Canal & Eardrum",
      tooth: "3D Tooth & Nerve",
      kidney: "3D Kidney & Ureter",
      liver: "3D Liver & Gallbladder",
      thyroid: "3D Thyroid & Neck",
      knee: "3D Joint & Cartilage",
      heart: "3D Heart & Blood Flow",
      spine: "3D Spine & Nerve Root",
      lungs: "3D Lungs & Airways",
      pancreas: "3D Pancreas & Metabolism",
      stomach: "3D Stomach & Digestive Tract"
    };

    const steps = Array.isArray(entry.steps) && entry.steps.length
      ? entry.steps
      : [
          { title: `Understanding ${cleanTitle}`, desc: `Your reported problem ("${rawText.trim()}") matches ${entry.name}.` },
          { title: "First-Line Action", desc: entry.med },
          { title: "Right Specialist Review", desc: `Best doctor to consult if persisting or worsening: ${entry.spec}.` },
          { title: "Safety Monitoring", desc: entry.red }
        ];

    const stages = [
      { upto: 25, label: `Stage 0: Healthy ${specPrimary} Baseline`, badge: "Healthy Baseline", caption: "Normal calm tissue, circulation, and comfort." },
      { upto: 50, label: `Stage 1: Early ${cleanTitle}`, badge: "Early / Mild", caption: `Mild phase of ${cleanTitle} — follow first-line care and monitor carefully.` },
      { upto: 78, label: `Stage 2: Active ${cleanTitle}`, badge: "Active Condition", caption: `Active symptoms of ${cleanTitle}. ${entry.med}` },
      { upto: 100, label: `Stage 3: High-Risk / Escalation`, badge: "Seek Care", caption: entry.red }
    ];

    const dos = Array.isArray(entry.precautions) && entry.precautions.length
      ? entry.precautions
      : [
          `Follow first-line safe care: ${entry.med}`,
          `Consult ${entry.spec} if symptoms persist, return, or worsen.`,
          "Keep this MR. VAIDYA pre-report handy to share exact start date and severity."
        ];

    const brandsList = Array.isArray(entry.brands) && entry.brands.length
      ? entry.brands.map((b, i) => ({
          brand: b.brand,
          model: b.model,
          rating: i === 0 ? "4.8 ★" : "4.6 ★",
          price: b.price,
          top: i === 0,
          why: b.why,
          tags: ["India Available", i === 0 ? "Top Pick" : "Recommended"]
        }))
      : [
          { brand: "Omron / Dr. Trust", model: "Digital Thermometer / BP / Oximeter", rating: "4.7 ★", price: "₹1,199–₹2,999", top: true, why: `Helpful home monitoring tools while tracking ${cleanTitle}.`, tags: ["Home Monitor", "India Trusted"] },
          { brand: "Electral / Enerzal", model: "WHO-Formula ORS / Hydration", rating: "4.9 ★", price: "₹25–₹120", top: false, why: "Safe hydration support recommended across Indian clinics.", tags: ["WHO Formula", "Pharmacy Pick"] }
        ];

    return {
      id: entry.model,
      modelId: entry.model,
      title: entry.name,
      shortName: entry.name,
      system: `${specPrimary} Care`,
      specialty: entry.spec,
      severityLabel: entry.risk === "high" ? "High Priority — Timely Doctor Care" : entry.risk === "mild" ? "Mild — Home Care Friendly" : "Moderate — Follow First Aid & Monitor",
      urgency: entry.risk === "high" ? "Consult nearby specialist / 24×7 hospital promptly (dial 108/112 if severe)" : `Monitor carefully; visit ${specPrimary} if persisting or worsening`,
      triageNote: `MR. VAIDYA matched "${rawText.trim()}" to ${entry.name}. ${entry.med}`,
      summary: `Specific pre-report for "${rawText.trim()}" — ${entry.name}. First-line guidance: ${entry.med} Recommended specialist: ${entry.spec}.`,
      modelTitle: entry.model === "none"
        ? `Clinical Care Pathway — ${cleanTitle}`
        : `${modelLabelMap[entry.model] || "Clinical Care Reference"} — Context for ${cleanTitle}`,
      differential: [
        { name: entry.name, score: 86, note: "Direct match from your exact complaint & symptom phrasing." },
        ...negated.map((neg) => ({
          name: `${neg.charAt(0).toUpperCase() + neg.slice(1)} (Excluded by You)`,
          score: 0,
          note: `You specifically mentioned you do NOT have ${neg}.`
        })),
        { name: `Other ${specPrimary} Causes`, score: 34, note: `Confirm exact cause with ${specPrimary} exam & tests.` }
      ],
      tests: entry.tests.map((tName, i) => ({
        id: `wd_t_${i}`,
        name: tName,
        category: /x-ray|ultrasound|mri|ct|scan|echo|rhinoscopy|endoscopy/i.test(tName) ? "Imaging / Exam" : "Lab / Clinical Test",
        priority: entry.risk === "high" ? "Essential" : "Recommended",
        why: `Recommended specifically to evaluate ${cleanTitle} for your ${specPrimary}.`,
        sampleFile: tName.replace(/[^a-zA-Z0-9]+/g, "_") + ".pdf",
        biomarkers: [
          { name: tName.split("(")[0].trim(), value: "Demo Pending", pinPct: entry.risk === "high" ? 72 : 52, ref: "Lab Dependent", status: entry.risk === "high" ? "borderline" : "normal", note: "Get actual values checked at a NABL-certified lab or clinic." }
        ],
        findingNote: `Targeted evaluation for ${cleanTitle}.`
      })),
      mechanismSteps: steps,
      progressionStages: stages,
      hotspots: [
        { id: "h1", label: cleanTitle, text: `Anatomical region associated with ${cleanTitle}.` },
        { id: "h2", label: "First-Line Care", text: entry.med.slice(0, 110) },
        { id: "h3", label: "Key Specialist", text: `Consult ${entry.spec} if persistent or recurring.` },
        { id: "h4", label: "Emergency Sign", text: entry.red.slice(0, 110) }
      ],
      medicines: Array.isArray(entry.meds) && entry.meds.length
        ? entry.meds
        : [
            { name: `First-Line Care for ${cleanTitle}`, category: "Condition-Specific Guidance", rx: entry.risk === "high" ? "Urgent / Rx" : "First Aid / OTC", purpose: entry.med, dosage: "Always verify exact medication & dose for your age/weight with a licensed doctor or pharmacist.", caution: entry.red }
          ],
      doctors: [
        { initials: "SP", name: "Dr. Arvind Menon", specialty: entry.spec, hospital: "Apollo Specialist Centre", exp: "16 yrs", rating: "4.9", fee: "₹1,000", next: "Today, 5:00 PM" },
        { initials: "DR", name: "Dr. Priya Sharma", specialty: specPrimary, hospital: "Fortis / Max Clinic", exp: "13 yrs", rating: "4.8", fee: "₹900", next: "Tomorrow, 10:30 AM" },
        { initials: "MD", name: "Dr. Amit Khanna", specialty: "General Physician (MD)", hospital: "CareFirst OPD", exp: "11 yrs", rating: "4.7", fee: "₹500", next: "Today, 6:00 PM" }
      ],
      diet: {
        summary: entry.diet,
        hydration: "Stay steadily hydrated with clean water or ORS (unless your doctor advises fluid restriction).",
        meals: [
          { time: "08:00 AM", tag: "Morning", title: "Light Home Breakfast", desc: entry.diet },
          { time: "01:30 PM", tag: "Lunch", title: "Balanced Home Dal / Veg / Soft Meal", desc: "Gentle, hygienic home-cooked nutrition supporting recovery." },
          { time: "07:30 PM", tag: "Dinner", title: "Light Early Dinner", desc: "Easy to digest before restful sleep." }
        ],
        eat: [entry.diet, "Fresh clean water & vitamin-rich seasonal produce", "Simple home-cooked hygienic meals"],
        avoid: ["Street junk, deep-fried food & excessive spice", "Alcohol, smoking & unverified remedies", "Self-prescribed strong painkillers or leftover antibiotics"]
      },
      precautions: {
        dos,
        donts: [
          `Do NOT ignore red-flag signs of ${cleanTitle}.`,
          "Avoid unverified home myths or leftover prescriptions.",
          "Do not delay emergency hospital care if symptoms escalate."
        ],
        redFlags: [entry.red]
      },
      products: [
        {
          category: `Helpful Products & Brands for ${cleanTitle}`,
          purpose: `Practical home-care & monitoring aids matched specifically to ${cleanTitle}.`,
          tip: "Always buy from licensed Indian pharmacies (Apollo/MedPlus/Tata 1mg) or verified brand stores.",
          brands: brandsList
        }
      ]
    };
  }

  return { detectUniversal, applyAgeAndDuration };
})();
