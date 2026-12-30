// MR. VAIDYA — Adaptive Severity Meter Labels & Dynamic Follow-Up Sub-Questions
// Ensures Asthma/Wheezing doesn't ask for "Pain", and asks targeted clarifying
// sub-questions that actively refine predictions, tests, and urgency!

window.METER_PROFILES = {
  breathing: {
    title: "Breathing Discomfort & Wheeze Severity",
    labels: ["1–3 Mild Occasional", "4–6 Noticeable Breathless", "7–8 Hard to Talk / Tight", "9–10 Severe — ER / 108!"],
    faces: { mild: "😮‍💨", mod: "😤", sig: "😰", sev: "🚨" },
    words: { mild: "Mild", mod: "Moderate", sig: "High Effort", sev: "Emergency" },
    advice: {
      mild: "Mild occasional wheeze/congestion — monitor triggers, avoid dust/smoke, skip heavy uploads if short-term.",
      mod: "Noticeable chest tightness or wheezing — pulmonary review & basic check advised if continuing.",
      sig: "Significant breathing effort — see a Pulmonologist / clinic today and monitor oxygen (SpO2).",
      sev: "Severe breathing difficulty — go to nearest 24×7 Emergency / dial 108 or 112 immediately!"
    }
  },
  snoring: {
    title: "Snoring Loudness & Sleep Disruption",
    labels: ["1–3 Light Snore", "4–6 Moderate Nightly", "7–8 Loud / Morning Tired", "9–10 Gasping / Pauses"],
    faces: { mild: "😴", mod: "😪", sig: "😫", sev: "🚨" },
    words: { mild: "Light", mod: "Moderate", sig: "Disruptive", sev: "Apnea Risk" },
    advice: {
      mild: "Light snoring — side sleeping & saline nasal care usually help with no tests needed.",
      mod: "Regular nightly snoring — try positional wedge & monitor morning tiredness.",
      sig: "Loud snoring with daytime fatigue — consider ENT exam & Home Sleep Study.",
      sev: "Breathing pauses/gasping — prompt Sleep Specialist evaluation advised."
    }
  },
  metabolic: {
    title: "Fatigue & Daily Impact Level",
    labels: ["1–3 Mild Tiredness", "4–6 Noticeable Impact", "7–8 Heavy Disruption", "9–10 Severe Weakness"],
    faces: { mild: "🙂", mod: "😕", sig: "😫", sev: "🚨" },
    words: { mild: "Mild", mod: "Moderate", sig: "High Impact", sev: "Severe" },
    advice: {
      mild: "Mild energy dip — simple lifestyle checks and routine wellness blood screen when due.",
      mod: "Noticeable daily fatigue — targeted blood panel (HbA1c / TSH / B12) helps pinpoint cause.",
      sig: "Significant weakness affecting routine — timely physician review advised.",
      sev: "Extreme weakness, dizziness, or confusion — urgent medical evaluation!"
    }
  },
  skin: {
    title: "Itch / Rash Spread / Hair-Loss Severity",
    labels: ["1–3 Mild Localized", "4–6 Noticeable Flare", "7–8 Spreading Fast", "9–10 Severe / Infected"],
    faces: { mild: "🙂", mod: "😕", sig: "😣", sev: "🚨" },
    words: { mild: "Mild", mod: "Moderate", sig: "Spreading", sev: "Urgent" },
    advice: {
      mild: "Mild localized skin/scalp issue — gentle care first; no lab upload needed.",
      mod: "Moderate flare — avoid steroid mix creams; dermatologist check helps confirm cause.",
      sig: "Spreading or stubborn flare — prompt dermatology consultation advised.",
      sev: "Face/lip swelling, pus, fever, or blistering — urgent emergency care!"
    }
  },
  fever: {
    title: "Fever Intensity & Body Weakness Level",
    labels: ["1–3 Low Grade (<100°F)", "4–6 Moderate (100–101°F)", "7–8 High (102–103°F)", "9–10 Critical (>103°F)"],
    faces: { mild: "🤒", mod: "🥵", sig: "😫", sev: "🚨" },
    words: { mild: "Low Grade", mod: "Moderate", sig: "High Fever", sev: "Critical" },
    advice: {
      mild: "Low-grade viral feel — hydrate with ORS/water & monitor temperature calmly.",
      mod: "Persistent fever — basic CBC/Dengue/Malaria check if lasting >48 hours.",
      sig: "High fever — see a physician today; avoid Aspirin/Ibuprofen if Dengue possible!",
      sev: "Critical fever >103°F, chills, or confusion — seek 24×7 Emergency immediately!"
    }
  },
  mental: {
    title: "Stress / Emotional Distress Level",
    labels: ["1–3 Mild Stress", "4–6 Moderate Overwhelm", "7–8 High Distress", "9–10 Crisis — Call 14416"],
    faces: { mild: "🙂", mod: "😟", sig: "😔", sev: "🆘" },
    words: { mild: "Mild", mod: "Moderate", sig: "High", sev: "Crisis" },
    advice: {
      mild: "Mild stress — breathing exercises, sleep hygiene & movement help noticeably.",
      mod: "Ongoing stress/low mood — talking with a psychologist or trusted doctor helps.",
      sig: "High emotional burden — professional mental health support strongly encouraged.",
      sev: "If overwhelmed or unsafe, call FREE 24×7 India Tele-MANAS helpline: 14416 or 112."
    }
  },
  bleeding: {
    title: "Bleeding Amount & Urgency Level",
    labels: ["1–3 Tiny / Minor Spot", "4–6 Repeated / Moderate", "7–8 Heavy / Hard to Stop", "9–10 Severe Emergency"],
    faces: { mild: "😐", mod: "😟", sig: "😰", sev: "🚨" },
    words: { mild: "Minor", mod: "Moderate", sig: "Heavy", sev: "Emergency" },
    advice: {
      mild: "Minor bleeding — follow first aid calmly and observe closely.",
      mod: "Repeated or moderate bleeding — get checked by a doctor & basic CBC/clotting check.",
      sig: "Heavy ongoing bleeding — visit nearest 24×7 hospital today!",
      sev: "Uncontrolled bleeding or dizziness/fainting — dial 108 / 112 IMMEDIATELY!"
    }
  },
  womens: {
    title: "Symptom / Cramp / Cycle Impact Level",
    labels: ["1–3 Mild · Home Care", "4–6 Moderate · Track", "7–8 High · OB-GYN Soon", "9–10 Severe · ER / 108"],
    faces: { mild: "🙂", mod: "😣", sig: "😫", sev: "🚨" },
    words: { mild: "Mild", mod: "Moderate", sig: "High", sev: "Urgent" },
    advice: {
      mild: "Mild cycle/comfort issue — gentle home care & tracking; no lab upload required right now.",
      mod: "Moderate symptom — warm comfort, hydration & consider a Gynecologist check if recurring.",
      sig: "Significant pelvic/breast/bleeding discomfort — schedule OB-GYN + ultrasound promptly.",
      sev: "Severe bleeding, fainting, missed-period pain, or fever — seek 24×7 OB-GYN / ER (108/112)!"
    }
  },
  pain: {
    title: "Pain / Physical Discomfort Severity",
    labels: ["1–3 Mild · Home Check", "4–6 Moderate · Monitor", "7–8 High · Tests Advised", "9–10 Severe · Urgent Care"],
    faces: { mild: "🙂", mod: "😣", sig: "😫", sev: "🚨" },
    words: { mild: "Mild", mod: "Moderate", sig: "High Pain", sev: "Severe" },
    advice: {
      mild: "Mild at-home level — lab reports are NOT necessary unless symptoms persist over 5–7 days.",
      mod: "Moderate level — reports are optional for home check, helpful if you already have labs or X-rays.",
      sig: "High pain level — recommended tests and nearby specialist review are strongly advised.",
      sev: "Severe pain — check nearest 24×7 emergency hospital or dial 108 / 112 immediately."
    }
  }
};

window.SUBCATEGORY_QUESTIONS = {
  breathing: {
    prompt: "Help MR. VAIDYA narrow down your chest / breathing problem (select all that apply):",
    options: [
      { id: "phlegm", label: "Yellow/green phlegm", boost: "infection", addRisk: 1 },
      { id: "fever", label: "Fever or chills", boost: "infection", addRisk: 1 },
      { id: "dust", label: "Triggered by dust / smoke / cold air", boost: "allergy", addRisk: 0 },
      { id: "night_cough", label: "Worse at night or early morning", boost: "allergy", addRisk: 0 },
      { id: "smoking", label: "History of smoking / vaping", boost: "bronchitis", addRisk: 1 },
      { id: "stairs_chest", label: "Pressure/tightness on stairs", boost: "cardiac", addRisk: 2 },
      { id: "low_spo2", label: "Trouble speaking full sentences", boost: "emergency", addRisk: 3 }
    ]
  },
  snoring: {
    prompt: "Quick ENT check — which applies to you?",
    options: [
      { id: "blocked_nose", label: "Blocked / stuffy nose", boost: "sinus", addRisk: 0 },
      { id: "gasping", label: "Waking up gasping / breathing pauses", boost: "apnea", addRisk: 2 },
      { id: "bleed", label: "Blood from nose (nosebleed)", boost: "nosebleed", addRisk: 1 },
      { id: "dry_throat", label: "Dry throat in morning", boost: "snore", addRisk: 0 },
      { id: "day_sleepy", label: "Heavy daytime sleepiness", boost: "apnea", addRisk: 1 }
    ]
  },
  kidney: {
    prompt: "Narrow down your urinary / kidney symptoms:",
    options: [
      { id: "burning_pee", label: "Burning while urinating", boost: "uti", addRisk: 1 },
      { id: "red_pee", label: "Visible red / pink urine", boost: "hematuria", addRisk: 2 },
      { id: "side_pain", label: "Sharp side-to-groin pain", boost: "stone", addRisk: 1 },
      { id: "fever_chills", label: "Fever or chills", boost: "infection", addRisk: 2 },
      { id: "low_water", label: "Dark urine / low water intake", boost: "dehydration", addRisk: 0 }
    ]
  },
  stomach: {
    prompt: "Which digestive symptom fits best?",
    options: [
      { id: "burning", label: "Chest / throat burning after food", boost: "gerd", addRisk: 0 },
      { id: "loose", label: "Loose motions / vomiting", boost: "gastro", addRisk: 1 },
      { id: "right_lower", label: "Sharp lower-right belly pain", boost: "appendix", addRisk: 3 },
      { id: "constip", label: "Hard stools / straining", boost: "piles", addRisk: 0 },
      { id: "blood_stool", label: "Blood in stool or black stool", boost: "bleed", addRisk: 2 }
    ]
  },
  skin: {
    prompt: "Tell us more about your skin / hair issue:",
    options: [
      { id: "ring", label: "Ring-shaped itchy patch", boost: "fungal", addRisk: 0 },
      { id: "acne", label: "Oily pimples / blackheads", boost: "acne", addRisk: 0 },
      { id: "hair", label: "Excess hair shedding / dandruff", boost: "hairfall", addRisk: 0 },
      { id: "hives", label: "Sudden raised allergy hives", boost: "allergy", addRisk: 1 },
      { id: "pus", label: "Warm, swollen, pus or fever", boost: "infection", addRisk: 2 }
    ]
  },
  headache: {
    prompt: "What type of head / nerve symptom is it?",
    options: [
      { id: "oneside", label: "One-sided throbbing", boost: "migraine", addRisk: 0 },
      { id: "screens", label: "After long phone/laptop work", boost: "tension", addRisk: 0 },
      { id: "spinning", label: "Room feels like spinning", boost: "vertigo", addRisk: 1 },
      { id: "fever_neck", label: "High fever + stiff neck", boost: "emergency", addRisk: 3 },
      { id: "sudden_worst", label: "Sudden worst-ever pain", boost: "emergency", addRisk: 3 }
    ]
  },
  womens: {
    prompt: "Quick OB-GYN / cycle details (select all that apply):",
    options: [
      { id: "late_period", label: "Missed / irregular period", boost: "pcos", addRisk: 1 },
      { id: "heavy_bleed", label: "Heavy bleeding / large clots", boost: "heavy", addRisk: 2 },
      { id: "discharge", label: "Itching or unusual discharge", boost: "yeast", addRisk: 0 },
      { id: "cramps", label: "Lower belly / period cramps", boost: "cramps", addRisk: 0 },
      { id: "breast_lump", label: "Breast pain or lump", boost: "breast", addRisk: 2 },
      { id: "hot_flash", label: "Hot flashes / night sweats", boost: "menopause", addRisk: 0 },
      { id: "preg_risk", label: "Possible pregnancy / dizzy", boost: "ectopic", addRisk: 3 }
    ]
  },
  pain: {
    prompt: "Quick details about your discomfort:",
    options: [
      { id: "morning", label: "Stiffness in morning", boost: "joint", addRisk: 0 },
      { id: "injury", label: "Started after fall / lifting", boost: "injury", addRisk: 1 },
      { id: "tingling", label: "Numbness or tingling", boost: "nerve", addRisk: 1 },
      { id: "swelling", label: "Visible swelling / redness / heat", boost: "inflam", addRisk: 1 },
      { id: "cant_move", label: "Cannot bear weight / move", boost: "urgent", addRisk: 2 }
    ]
  }
};

window.getMeterProfileKey = function (condition, text = "") {
  const t = (text || "").toLowerCase();
  const id = (condition?.modelId || condition?.id || "").toLowerCase();
  const title = (condition?.title || "").toLowerCase();

  if (/period|pcos|pcod|vaginal|yeast|discharge|menopause|pregnan|breast|pelvic|ovarian|fibroid|endometriosis|hot flash/.test(t + " " + title)) return "womens";
  if (/nosebleed|bleed|blood|hemorrhoid|piles|cut wound/.test(t + " " + title)) return "bleeding";
  if (/dengue|malaria|typhoid|chickenpox|chikungunya|fever/.test(t + " " + title)) return "fever";
  if (/anxiety|depression|panic|insomnia|stress|mood/.test(t + " " + title)) return "mental";
  if (id === "lungs" || /wheez|asthma|bronchitis|copd|breath|cough/.test(t + " " + title)) return "breathing";
  if (id === "snoring" || /snor|apnea|sinus/.test(t + " " + title)) return "snoring";
  if (id === "skin" || /rash|acne|itch|hair fall|dandruff|eczema|fungal/.test(t + " " + title)) return "skin";
  if (id === "pancreas" || id === "thyroid" || id === "liver" || /diabetes|sugar|thyroid|anemia|fatigue|weakness/.test(t + " " + title)) return "metabolic";
  return "pain";
};

window.getSubcategoryKey = function (condition, text = "") {
  const t = (text || "").toLowerCase();
  const id = (condition?.modelId || condition?.id || "").toLowerCase();
  const title = (condition?.title || "").toLowerCase();

  if (/period|pcos|pcod|vaginal|yeast|discharge|menopause|pregnan|breast|pelvic|ovarian|fibroid|endometriosis/.test(t + " " + title)) return "womens";
  if (id === "lungs" || /wheez|asthma|bronchitis|breath|chest congestion/.test(t + " " + title)) return "breathing";
  if (id === "snoring" || /snor|nose|sinus|throat/.test(t + " " + title)) return "snoring";
  if (id === "kidney" || /urine|kidney|uti|stone/.test(t + " " + title)) return "kidney";
  if (id === "stomach" || /stomach|acid|reflux|loose|constip|piles|appendix|belly/.test(t + " " + title)) return "stomach";
  if (id === "skin" || /skin|rash|itch|acne|hair/.test(t + " " + title)) return "skin";
  if (id === "headache" || /head|migraine|vertigo|dizzy/.test(t + " " + title)) return "headache";
  return "pain";
};
