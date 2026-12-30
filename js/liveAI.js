// MR. VAIDYA — REAL Live Gemini AI Brain (Supports BOTH new AQ. Auth Keys & legacy AIza Keys!)
// Uses official "x-goog-api-key" HTTP header required by Google AI Studio AQ. keys.

window.LiveGeminiAI = (function () {
  const STORAGE_KEY = "mr_vaidya_gemini_key";
  const MODEL_KEY = "mr_vaidya_gemini_model";
  const MODELS_LIST_KEY = "mr_vaidya_gemini_models_list";
  const DEFAULT_MODELS = ["gemini-2.5-flash", "gemini-2.5-flash-lite", "gemini-2.0-flash"];
  const deadModels = new Set();

  function markDeadModel(model) {
    deadModels.add(model);
    try {
      const savedList = JSON.parse(localStorage.getItem(MODELS_LIST_KEY) || "[]");
      if (Array.isArray(savedList)) {
        const filtered = savedList.filter((m) => m !== model);
        localStorage.setItem(MODELS_LIST_KEY, JSON.stringify(filtered));
      }
      if (localStorage.getItem(MODEL_KEY) === model) localStorage.removeItem(MODEL_KEY);
    } catch (_) {}
  }

  function getApiKey() {
    try { return (localStorage.getItem(STORAGE_KEY) || "").trim(); } catch (_) { return ""; }
  }

  function setApiKey(key) {
    try {
      const clean = (key || "").trim();
      if (clean) localStorage.setItem(STORAGE_KEY, clean);
      else {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(MODEL_KEY);
        localStorage.removeItem(MODELS_LIST_KEY);
      }
    } catch (_) {}
  }

  function getPreferredModels() {
    try {
      const saved = localStorage.getItem(MODEL_KEY);
      const savedList = JSON.parse(localStorage.getItem(MODELS_LIST_KEY) || "[]");
      const merged = [
        ...(saved ? [saved] : []),
        ...(Array.isArray(savedList) ? savedList : []),
        ...DEFAULT_MODELS
      ];
      return Array.from(new Set(merged)).filter(Boolean);
    } catch (_) {}
    return DEFAULT_MODELS;
  }

  async function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

  async function discoverModels(apiKey) {
    try {
      let res = await fetch("/api/models", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ apiKey })
      });
      if (!res.ok && res.status === 404) {
        // Fallback for Vercel serverless backend (/api/gemini supports listModels: true)
        res = await fetch("/api/gemini", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ apiKey, listModels: true })
        });
      }
      if (!res.ok) return [];
      const data = await res.json();
      const list = Array.isArray(data?.models) ? data.models : [];
      const names = list
        .filter((m) => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes("generateContent"))
        .map((m) => String(m.name || "").replace(/^models\//, ""))
        .filter((n) => n && n.includes("gemini")
          && !/embedding|imagen|tts|veo|robotics|computer-use|audio|live|learnlm|aqa/i.test(n)
          && !deadModels.has(n));
      // Prioritize stable newest flash models first (skip preview/exp behind stable!)
      names.sort((a, b) => {
        const score = (m) => (m.includes("flash") ? 0 : 2) + (/preview|exp/i.test(m) ? 1 : 0);
        const diff = score(a) - score(b);
        if (diff !== 0) return diff;
        return b.localeCompare(a);
      });
      return names;
    } catch (_) {
      return [];
    }
  }

  function hasKey() {
    return Boolean(getApiKey());
  }

  async function callGemini(model, apiKey, payload) {
    const cleanModel = String(model || "gemini-2.5-flash").replace(/^models\//, "");
    if (/^https?:$/i.test(window.location.protocol)) {
      const res = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: cleanModel, apiKey, payload })
      });
      return res;
    }
    return await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${cleanModel}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify(payload)
      }
    );
  }

  async function testKey(key) {
    const k = (key || getApiKey()).trim();
    if (!k) return { ok: false, error: "Please paste your Gemini API key first." };
    let lastErr = "Could not reach Gemini API.";

    // Auto-discover the exact live models enabled on THIS key first!
    const discovered = await discoverModels(k);
    const candidates = discovered.length ? discovered.slice(0, 6) : getPreferredModels();

    for (const model of candidates) {
      try {
        const res = await callGemini(model, k, {
          contents: [{ parts: [{ text: "Reply OK" }] }]
        });
        if (res.ok) {
          try {
            localStorage.setItem(MODEL_KEY, model);
            if (discovered.length) localStorage.setItem(MODELS_LIST_KEY, JSON.stringify(discovered.slice(0, 10)));
          } catch (_) {}
          return { ok: true, model, availableCount: discovered.length };
        }
        const txt = await res.text().catch(() => "");
        lastErr = `HTTP ${res.status} on ${model}: ${txt.slice(0, 180)}`;
        if (res.status === 401) {
          return { ok: false, error: "Auth error (401): wait 60s for new AQ. key or check copy." };
        }
        if (res.status === 400 || res.status === 403) {
          return { ok: false, error: `Key rejected (${res.status}): ${txt.slice(0, 160)}` };
        }
      } catch (e) {
        return { ok: false, error: e?.message || "Network error reaching Gemini proxy." };
      }
    }
    return { ok: false, error: lastErr };
  }

  async function transcribeAudio(base64Audio, mimeType, lang) {
    const apiKey = getApiKey();
    if (!apiKey) return { ok: false, error: "Connect your Gemini API key in ✨ Live AI first." };
    const hint = lang === "hi-IN" ? "Hindi or Hinglish" : "Indian English or Hinglish";
    let lastErr = "Gemini audio transcription failed.";

    const candidates = getPreferredModels().filter((m) => !deadModels.has(m));
    for (const model of candidates) {
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const res = await callGemini(model, apiKey, {
            contents: [{
              parts: [
                { text: `Transcribe ONLY the exact words spoken in this audio (${hint}). Return plain text only, no quotes, no extra commentary. If silent, return EMPTY.` },
                { inlineData: { mimeType: mimeType || "audio/webm", data: base64Audio } }
              ]
            }]
          });
          if (res.ok) {
            const data = await res.json();
            const txt = (data?.candidates?.[0]?.content?.parts?.[0]?.text || "").trim();
            if (txt && txt.toUpperCase() !== "EMPTY") return { ok: true, text: txt, model };
            return { ok: false, error: "No clear speech detected — speak closer after the beep." };
          }
          if (res.status === 404) { markDeadModel(model); break; }
          if (res.status === 503 && attempt === 0) { await sleep(900); continue; }
          const errTxt = await res.text().catch(() => "");
          lastErr = `HTTP ${res.status}: ${errTxt.slice(0, 120)}`;
          break;
        } catch (e) {
          return { ok: false, error: e?.message || "Network error" };
        }
      }
    }
    return { ok: false, error: lastErr };
  }

  async function generateFullPreReport({ complaint, age, sex, duration, severity, subTags, allergies, dietPref, existingConditions, state, city }) {
    const allergyStr = allergies?.length ? allergies.join(", ") : "none reported";
    const condStr = existingConditions?.length ? existingConditions.join(", ") : "none reported";
    const prompt = `You are MR. VAIDYA, a careful, medically accurate Indian healthcare pre-report assistant (educational — NOT a substitute for a licensed doctor).
Patient:
- Complaint: "${complaint}"
- Extra selected symptoms: ${subTags?.length ? subTags.join(", ") : "none"}
- Age: ${age} (${age >= 60 ? "SENIOR / ELDERLY — include low-sodium, bone/kidney safety, fall precautions & eGFR/ECG/Bone screening!" : age < 18 ? "CHILD/TEEN — NO Aspirin, pediatric weight-based dosing caution!" : age >= 40 ? "MIDDLE-AGED — add preventive BP/HbA1c/Lipid check where relevant" : "YOUNG ADULT"}), Sex/Gender: ${sex}
- Duration: ${duration}
- Severity: ${severity}/10
- KNOWN ALLERGIES (STRICTLY EXCLUDE FROM DIET, MEDICINES & PRODUCTS!): ${allergyStr}
- FOOD PREFERENCE (STRICTLY FOLLOW!): ${dietPref || "Any"}
- EXISTING CONDITIONS (ADJUST DRUG & DIET SAFETY!): ${condStr}
- Location: ${city}, ${state}, India

IMPORTANT RULES:
1. Respect ALL negations! (e.g. "I have wheezing but I don't have asthma" -> DO NOT diagnose Asthma; mark Asthma score 0 as excluded.)
2. STRICTLY avoid every allergen listed in KNOWN ALLERGIES across diet, meals, medicines, and products! Follow ${dietPref || "Any"} diet strictly (e.g. no fish/eggs for Vegetarian, no dairy for Vegan/Lactose, no onion/garlic/root veg for Jain).
3. Respect age & existing-condition restrictions (e.g. seniors 60+ and kidney issues: warn strongly against NSAIDs/heavy salt; pregnant/nursing: flag medication safety; blood thinners: bleeding precautions; diabetes: low-GI sugar-free diet).
4. Provide respectful, inclusive, gender-appropriate healthcare for ALL genders.
5. Choose "modelId" ONLY if the organ EXACTLY matches one of:
   ["snoring","headache","skin","eye","ear","tooth","kidney","liver","thyroid","knee","heart","spine","lungs","pancreas","stomach"]
   Otherwise use "none" (NEVER return an unrelated 3D organ!).
6. Give a DEEP, DOCTOR-READY pre-report that saves time & helps the patient prepare BEFORE seeing a doctor:
   - Include 4–5 specific relevant tests/scans (with age-appropriate screening & exact parameters).
   - Include 3–4 realistic generic medicine/therapy options (if allergy/sinus/wheezing/cough applies, explicitly include saline/medication nebulizer respules + nasal spray + antihistamine notes with Rx/OTC safety warnings!).
   - Include 3–4 ranked differential diagnoses explaining overlapping links (e.g., Allergy -> Sinusitis -> Post-nasal drip -> Chest cough/wheeze).
   - Include 4 crisp "questionsForDoctor" the patient can ask at the clinic.
   - Include realistic INR (₹) supportive products/brands (e.g., Omron/Dr. Trust nebulizers for sinus/allergy/breathing).

Return STRICT JSON ONLY (no markdown fences) matching this schema:
{
  "title": "Exact concise clinical assessment title",
  "shortName": "Short name",
  "system": "Medical specialty / organ system",
  "specialty": "Exact Indian specialist to consult",
  "riskLevel": "mild" | "moderate" | "high",
  "severityLabel": "Short risk badge label",
  "urgency": "Clear next step timeframe",
  "confidence": 78,
  "modelId": "exact match from list OR none",
  "modelTitle": "Clear visual title",
  "triageNote": "2 crisp sentences explaining likely cause & respecting negations",
  "summary": "2-3 crisp patient-friendly sentences",
  "questionsForDoctor": ["4 smart questions the patient should ask the doctor"],
  "mechanismSteps": [
    { "title": "Step title", "desc": "Plain language explanation" }
  ],
  "differential": [
    { "name": "Likely condition", "score": 78, "note": "Why it fits" },
    { "name": "Alternative / Excluded condition", "score": 0, "note": "Why lower or excluded by user" }
  ],
  "tests": [
    { "id": "ai_t1", "name": "Exact relevant test/scan", "category": "Lab or Imaging", "priority": "Essential" | "Recommended" | "Optional", "why": "Specific reason", "sampleFile": "Test_Report.pdf", "biomarkers": [{ "name": "Key parameter", "value": "Lab Pending", "pinPct": 50, "ref": "Normal range", "status": "normal", "note": "Check with doctor/lab" }], "findingNote": "Summary note" }
  ],
  "medicines": [
    { "name": "Generic drug class / option", "category": "Role", "rx": "OTC" | "Rx Required" | "Doctor Guided", "purpose": "How it helps", "dosage": "Safe general timing note", "caution": "Key allergy/safety warning" }
  ],
  "diet": {
    "summary": "Condition-specific Indian diet summary",
    "hydration": "Fluid target",
    "meals": [
      { "time": "08:00 AM", "tag": "Breakfast", "title": "Indian meal", "desc": "Why it helps" },
      { "time": "01:30 PM", "tag": "Lunch", "title": "Indian meal", "desc": "Why it helps" },
      { "time": "07:30 PM", "tag": "Dinner", "title": "Indian meal", "desc": "Why it helps" }
    ],
    "eat": ["3-5 helpful foods"],
    "avoid": ["3-5 foods/habits to avoid"]
  },
  "precautions": {
    "dos": ["3-4 specific practical do's"],
    "donts": ["3-4 specific don'ts"],
    "redFlags": ["2-4 emergency signs specific to THIS disease"]
  },
  "products": [
    {
      "category": "Supportive product category for THIS condition",
      "purpose": "Why it helps",
      "tip": "Buying tip",
      "brands": [
        { "brand": "Trusted India brand", "model": "Product name", "rating": "4.7 ★", "price": "₹...", "top": true, "why": "Specific reason", "tags": ["India Available"] }
      ]
    }
  ]
}`;

    const apiKey = getApiKey();
    if (apiKey) {
      let lastErr = "Gemini API request failed.";
      let list = getPreferredModels().filter((m) => !deadModels.has(m));
      if (list.length <= 2) {
        const fresh = await discoverModels(apiKey);
        if (fresh.length) {
          list = fresh.slice(0, 8);
          try { localStorage.setItem(MODELS_LIST_KEY, JSON.stringify(list)); } catch (_) {}
        }
      }
      for (const model of list) {
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            const res = await callGemini(model, apiKey, {
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: { responseMimeType: "application/json", temperature: 0.2 }
            });
            if (res.ok) {
              const data = await res.json();
              const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
              const cleaned = raw.replace(/^```json\s*/i, "").replace(/```\s*$/i, "").trim();
              const parsed = JSON.parse(cleaned);
              if (parsed && parsed.title) {
                try { localStorage.setItem(MODEL_KEY, model); } catch (_) {}
                return { ok: true, source: model, data: normalizeAiCondition(parsed) };
              }
            } else {
              if (res.status === 404) { markDeadModel(model); break; }
              const errTxt = await res.text().catch(() => "");
              lastErr = `HTTP ${res.status} (${model}): ${errTxt.slice(0, 140)}`;
              // Retry once on brief 503 overload!
              if (res.status === 503 && attempt === 0) {
                await sleep(1100);
                continue;
              }
              break;
            }
          } catch (err) {
            lastErr = err?.message || "Network error";
            break;
          }
        }
      }
      return { ok: false, error: lastErr };
    }

    const isLocalStatic = /^(127\.0\.0\.1|localhost)$/i.test(window.location.hostname);
    if (!isLocalStatic && /^https?:$/i.test(window.location.protocol)) {
      try {
        const resp = await fetch("/api/pre-report", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ complaint, age, sex, duration, severity, subTags, allergies, dietPref, existingConditions, state, city, wantFullJson: true })
        });
        if (resp.ok) {
          const data = await resp.json();
          if (data?.fullAiJson && data.fullAiJson.title) {
            return { ok: true, source: "vercel-gemini", reportId: data.reportId, data: normalizeAiCondition(data.fullAiJson) };
          }
          if (data?.reportId) {
            return { ok: false, reportId: data.reportId, liveAiSummary: data.liveAiSummary || null };
          }
        }
      } catch (_) {}
    }

    return { ok: false };
  }

  async function chatReply({ userMessage, contextSummary, lang }) {
    const apiKey = getApiKey();
    if (!apiKey) return null;
    const langNote = lang === "hi-IN" ? "Reply clearly in natural Hindi/Hinglish (2-3 short spoken sentences)." : "Reply clearly in friendly Indian English (2-3 short spoken sentences).";
    const prompt = `You are MR. VAIDYA, a calm voice-first Indian healthcare guide (NOT a doctor). ${langNote}
Current patient context: ${contextSummary || "No active case yet."}
User said: "${userMessage}"
Answer accurately, respect negations, suggest the right specialist/red flag if urgent (108/112), and avoid markdown formatting since it will be read aloud.`;
    for (const model of getPreferredModels().filter((m) => !deadModels.has(m))) {
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const res = await callGemini(model, apiKey, {
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.35 }
          });
          if (res.ok) {
            const data = await res.json();
            const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
            if (txt) return txt;
          }
          if (res.status === 404) { markDeadModel(model); break; }
          if (res.status === 503 && attempt === 0) { await sleep(900); continue; }
          break;
        } catch (_) { break; }
      }
    }
    return null;
  }

  function normalizeAiCondition(p) {
    const validModels = new Set(["snoring","headache","skin","eye","ear","tooth","kidney","liver","thyroid","knee","heart","spine","lungs","pancreas","stomach"]);
    const modelId = validModels.has(p.modelId) ? p.modelId : "none";
    return {
      id: modelId,
      modelId,
      title: p.title || "AI Clinical Pre-Report",
      shortName: p.shortName || p.title || "Pre-Report",
      system: p.system || "Clinical Care",
      specialty: p.specialty || "General Physician (MD)",
      severityLabel: p.severityLabel || "AI Assessment",
      riskLevelOverride: p.riskLevel || null,
      aiConfidence: p.confidence || 84,
      urgency: p.urgency || "Consult a licensed Indian physician",
      modelTitle: modelId === "none" ? `Clinical Care Pathway — ${p.shortName || p.title}` : (p.modelTitle || `3D ${modelId} Model`),
      triageNote: p.triageNote || p.summary || "",
      summary: p.summary || "",
      questionsForDoctor: Array.isArray(p.questionsForDoctor) ? p.questionsForDoctor : [],
      mechanismSteps: Array.isArray(p.mechanismSteps) && p.mechanismSteps.length ? p.mechanismSteps : [{ title: "Assessment", desc: p.summary || "" }],
      progressionStages: [
        { upto: 25, label: "Stage 0: Baseline", badge: "Normal", caption: "Calm baseline status." },
        { upto: 50, label: "Stage 1: Early Symptoms", badge: "Early", caption: "Early presentation — monitor closely." },
        { upto: 78, label: "Stage 2: Active Finding", badge: "Current", caption: p.summary || "" },
        { upto: 100, label: "Stage 3: Escalation", badge: "Urgent", caption: p.precautions?.redFlags?.[0] || "Seek prompt medical care." }
      ],
      hotspots: [
        { id: "h1", label: p.shortName || "Primary Area", text: (p.summary || "").slice(0, 110) },
        { id: "h2", label: "Specialist", text: p.specialty || "Consult doctor" },
        { id: "h3", label: "Warning Sign", text: p.precautions?.redFlags?.[0] || "Dial 108/112 if severe" },
        { id: "h4", label: "Next Step", text: p.urgency || "Clinic review" }
      ],
      differential: (Array.isArray(p.differential) && p.differential.length ? p.differential : [{ name: p.title || "AI Assessment", score: 82, note: "Generated from live AI clinical reasoning." }]).map((d) => ({
        name: String(d?.name || p.title || "Possible Cause"),
        score: Number.isFinite(Number(d?.score)) ? Math.max(0, Math.min(100, Math.round(Number(d.score)))) : 50,
        note: String(d?.note || "")
      })),
      tests: (Array.isArray(p.tests) ? p.tests : []).map((t, i) => ({
        id: String(t?.id || `ai_t_${i}`),
        name: String(t?.name || `Recommended Test ${i + 1}`),
        category: String(t?.category || "Lab / Exam"),
        priority: String(t?.priority || "Recommended"),
        why: String(t?.why || "Helps your doctor confirm the exact cause."),
        sampleFile: String(t?.sampleFile || `Report_${i + 1}.pdf`),
        biomarkers: (Array.isArray(t?.biomarkers) ? t.biomarkers : []).map((b) => ({
          name: String(b?.name || "Parameter"),
          value: String(b?.value || "Pending"),
          pinPct: Number.isFinite(Number(b?.pinPct)) ? Math.max(5, Math.min(95, Number(b.pinPct))) : 50,
          ref: String(b?.ref || "Lab Range"),
          status: ["normal", "borderline", "high", "abnormal"].includes(String(b?.status || "").toLowerCase()) ? String(b.status).toLowerCase() : "normal",
          note: String(b?.note || "Verify with doctor/lab")
        })),
        findingNote: String(t?.findingNote || "")
      })),
      medicines: (Array.isArray(p.medicines) ? p.medicines : []).map((m) => ({
        name: String(m?.name || "Doctor-Guided Option"),
        category: String(m?.category || "Supportive Care"),
        rx: String(m?.rx || "Doctor Guided"),
        purpose: String(m?.purpose || "Helps relieve symptoms safely."),
        dosage: String(m?.dosage || "Confirm exact dose with a licensed doctor."),
        caution: String(m?.caution || "Check allergies & existing conditions before taking.")
      })),
      doctors: [
        { initials: "SP", name: p.specialty || "Specialist", hospital: "Nearby Hospital", exp: "Senior", rating: "4.8", fee: "₹600–₹1,200", next: "Check Live Map" }
      ],
      diet: {
        summary: String(p.diet?.summary || "Balanced hygienic home food."),
        hydration: String(p.diet?.hydration || "2.5 L water daily (unless fluid-restricted)."),
        meals: (Array.isArray(p.diet?.meals) ? p.diet.meals : []).map((m) => ({
          time: String(m?.time || "Meal"),
          tag: String(m?.tag || "Daily"),
          title: String(m?.title || "Light home meal"),
          desc: String(m?.desc || "")
        })),
        eat: Array.isArray(p.diet?.eat) ? p.diet.eat.map(String) : [],
        avoid: Array.isArray(p.diet?.avoid) ? p.diet.avoid.map(String) : []
      },
      precautions: {
        dos: Array.isArray(p.precautions?.dos) ? p.precautions.dos.map(String) : [],
        donts: Array.isArray(p.precautions?.donts) ? p.precautions.donts.map(String) : [],
        redFlags: Array.isArray(p.precautions?.redFlags) && p.precautions.redFlags.length ? p.precautions.redFlags.map(String) : ["Dial 108/112 for emergencies."]
      },
      products: (Array.isArray(p.products) ? p.products : []).map((pg) => ({
        category: String(pg?.category || "Supportive Care"),
        purpose: String(pg?.purpose || "Helps daily comfort & recovery."),
        tip: String(pg?.tip || "Buy from licensed pharmacies or official brand stores."),
        brands: (Array.isArray(pg?.brands) ? pg.brands : []).map((b, bi) => ({
          brand: String(b?.brand || "Trusted Brand"),
          model: String(b?.model || ""),
          rating: String(b?.rating || "4.6 ★"),
          price: String(b?.price || "₹—"),
          top: Boolean(b?.top ?? bi === 0),
          why: String(b?.why || ""),
          tags: Array.isArray(b?.tags) ? b.tags.map(String) : ["India Available"]
        }))
      }))
    };
  }

  return { getApiKey, setApiKey, hasKey, testKey, transcribeAudio, generateFullPreReport, chatReply };
})();
