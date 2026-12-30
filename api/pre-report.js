// MR. VAIDYA — Vercel Serverless Backend (Unlimited AI Pre-Report API)
// POST /api/pre-report
// Works zero-config without an API key; add GEMINI_API_KEY in Vercel
// Environment Variables to unlock unlimited AI analysis for ANY disease on Earth!

export default async function handler(req, res) {
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST with JSON body." });

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const complaint = String(body.complaint || "").trim();
    const age = Number(body.age) || 35;
    const sex = String(body.sex || "Not specified");
    const duration = String(body.duration || "1-3 months");
    const severity = Number(body.severity) || 3;
    const subTags = Array.isArray(body.subTags) ? body.subTags : [];
    const allergies = Array.isArray(body.allergies) ? body.allergies : [];
    const dietPref = String(body.dietPref || "Any");
    const existingConditions = Array.isArray(body.existingConditions) ? body.existingConditions : [];
    const state = String(body.state || "Delhi NCR");
    const city = String(body.city || "New Delhi");

    if (!complaint) return res.status(400).json({ error: "Missing complaint text." });

    const reportId = "VAIDYA-" + Math.random().toString(36).slice(2, 7).toUpperCase();
    const needsUrgentCare = severity >= 8;
    const homeCheckAllowed = severity <= 3;

    let liveAiSummary = null;
    let structuredAi = null;

    if (process.env.GEMINI_API_KEY) {
      try {
        const prompt = `You are MR. VAIDYA, an Indian educational healthcare pre-report assistant (NOT a licensed doctor).
Patient: Age ${age}, Sex/Gender: ${sex}, Location: ${city}, ${state}, India.
Problem: "${complaint}". Extra symptoms: ${subTags.length ? subTags.join(", ") : "none"}.
Duration: ${duration}. Severity: ${severity}/10.
Allergies (STRICTLY AVOID): ${allergies.length ? allergies.join(", ") : "none"}.
Diet preference: ${dietPref}. Existing conditions: ${existingConditions.length ? existingConditions.join(", ") : "none"}.
Respect ALL negations (e.g. "no asthma" -> exclude asthma with score 0).
Choose "modelId" ONLY if exact match in ["snoring","headache","skin","eye","ear","tooth","kidney","liver","thyroid","knee","heart","spine","lungs","pancreas","stomach"], else "none".
Return STRICT JSON (no markdown fences) with keys:
{
  "title": "concise clinical name",
  "shortName": "short name",
  "system": "organ system",
  "specialty": "exact Indian specialist",
  "riskLevel": "mild" | "moderate" | "high",
  "severityLabel": "short badge",
  "urgency": "timeframe",
  "confidence": 78,
  "modelId": "exact match OR none",
  "triageNote": "2 crisp sentences respecting negations",
  "summary": "2 calm sentences explaining what is likely happening",
  "questionsForDoctor": ["4 smart questions to ask the doctor"],
  "mechanismSteps": [{ "title": "step", "desc": "plain explanation" }],
  "differential": [{ "name": "condition", "score": 78, "note": "why" }],
  "tests": [{ "id": "ai_t1", "name": "test/scan", "category": "Lab or Imaging", "priority": "Recommended", "why": "reason", "sampleFile": "Report.pdf", "biomarkers": [{ "name": "marker", "value": "Pending", "pinPct": 50, "ref": "Normal", "status": "normal", "note": "Check lab" }], "findingNote": "note" }],
  "medicines": [{ "name": "generic option", "category": "role", "rx": "OTC" | "Rx Required" | "Doctor Guided", "purpose": "why", "dosage": "general note", "caution": "allergy/safety warning" }],
  "diet": { "summary": "summary", "hydration": "fluid target", "meals": [{ "time": "08:00 AM", "tag": "Breakfast", "title": "meal", "desc": "why" }], "eat": ["foods"], "avoid": ["foods"] },
  "precautions": { "dos": ["do's"], "donts": ["don'ts"], "redFlags": ["when to dial 108/112"] },
  "products": [{ "category": "category", "purpose": "why", "tip": "buying tip", "brands": [{ "brand": "India brand", "model": "product", "rating": "4.7 ★", "price": "₹...", "top": true, "why": "why", "tags": ["India"] }] }]
}`;
        const apiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-goog-api-key": process.env.GEMINI_API_KEY
            },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: { responseMimeType: "application/json", temperature: 0.2 }
            })
          }
        );
        if (apiRes.ok) {
          const data = await apiRes.json();
          const rawTxt = (data?.candidates?.[0]?.content?.parts?.[0]?.text || "")
            .replace(/^```json\s*/i, "").replace(/```\s*$/i, "").trim();
          try {
            structuredAi = JSON.parse(rawTxt);
            liveAiSummary = structuredAi.summary || rawTxt;
          } catch (_) {
            liveAiSummary = rawTxt || null;
          }
        }
      } catch (_) {
        liveAiSummary = null;
      }
    }

    return res.status(200).json({
      ok: true,
      reportId,
      receivedAt: new Date().toISOString(),
      patient: { age, duration, severity, city, state },
      complaint,
      triage: { homeCheckAllowed, needsUrgentCare, emergencyHelpline: "108 / 112" },
      aiProvider: structuredAi ? "gemini-unlimited" : (liveAiSummary ? "gemini-live" : "mr-vaidya-world-engine"),
      fullAiJson: structuredAi,
      structuredAi,
      liveAiSummary,
      disclaimer: "Educational pre-report only — consult a licensed Indian doctor."
    });
  } catch (err) {
    return res.status(500).json({ error: "Server error generating pre-report." });
  }
}
