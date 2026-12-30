// MR. VAIDYA — Universal Symptom Matcher, Red-Flag Triage & GPS Nearby Locator

window.MediAnalyzer = (function () {
  const URGENT_RED_FLAG_KEYWORDS = [
    "red urine", "blood in urine", "hematuria", "blood vomit", "vomiting blood",
    "coughing blood", "black stool", "chest pain", "crushing chest", "left arm pain",
    "cannot breathe", "trouble breathing", "fainting", "seizure", "paralysis",
    "slurred speech", "yellow eyes", "jaundice", "high fever 103", "104"
  ];

  function detectRedFlagKeywords(text) {
    let clean = (text || "").toLowerCase();
    // Ignore negated phrases like "no chest pain", "don't have chest pain", "chest pain nahi hai"
    clean = clean
      .replace(/\b(?:no|not|without|don'?t have|do not have|never had|denies)\s+(?:\w+\s+){0,2}(red urine|blood in urine|hematuria|blood vomit|vomiting blood|coughing blood|black stool|chest pain|crushing chest|left arm pain|cannot breathe|trouble breathing|fainting|seizure|paralysis|slurred speech|yellow eyes|jaundice)\b/g, " ")
      .replace(/\b(red urine|blood in urine|hematuria|chest pain|fainting|seizure|paralysis|jaundice)\s+(?:nahi|nahin|nhi)\b/g, " ");
    return URGENT_RED_FLAG_KEYWORDS.find((kw) => clean.includes(kw)) || null;
  }

  function getRiskLevel(condition, severity, complaintText = "") {
    const s = Number(severity);
    const highRiskCondition = condition.id === "heart" || condition.id === "lungs";
    const redFlagHit = detectRedFlagKeywords(complaintText);
    if (redFlagHit) return "high";
    if (s >= 8 || (highRiskCondition && s >= 6)) return "high";
    if (s <= 3 && !highRiskCondition) return "mild";
    if (s <= 3 && highRiskCondition) return "moderate";
    if (s <= 6) return "moderate";
    return "high";
  }

  function detectCondition(text, explicitRegionId) {
    if (window.UniversalEngine) {
      return UniversalEngine.detectUniversal(text, explicitRegionId);
    }
    return { condition: CONDITIONS.snoring, confidence: 60, matchedFallback: true, reason: "Symptom overview ready." };
  }

  function extractSnippetFromTextFile(file) {
    return new Promise((resolve) => {
      if (!file || !/\.(txt|csv|json)$/i.test(file.name)) {
        resolve(null);
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const raw = String(reader.result || "").slice(0, 220).replace(/\s+/g, " ").trim();
        resolve(raw || null);
      };
      reader.onerror = () => resolve(null);
      reader.readAsText(file);
    });
  }

  function buildQuickMapsLinks(condition, locationState) {
    const baseSpec = (condition.specialty || "General Physician").split("&")[0].trim();
    const locSuffix = locationState?.enabled
      ? (locationState.lat != null && locationState.lng != null
          ? `+near+${locationState.lat.toFixed(4)},${locationState.lng.toFixed(4)}`
          : `+in+${encodeURIComponent(`${locationState.city || ""} ${locationState.state || ""} India`.trim())}`)
      : "+near+me+India";

    return {
      emergency: `https://www.google.com/maps/search/?api=1&query=24+hour+emergency+hospital${locSuffix}`,
      specialist: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(baseSpec + " clinic")}${locSuffix}`,
      labs: `https://www.google.com/maps/search/?api=1&query=pathology+lab+ultrasound+xray+center${locSuffix}`,
      pharmacy: `https://www.google.com/maps/search/?api=1&query=medical+store+pharmacy${locSuffix}`
    };
  }

  function buildNearbyDoctors(condition, locationState, riskLevel) {
    const stateKey = (locationState?.state && INDIA_LOCATIONS[locationState.state])
      ? locationState.state
      : "Delhi NCR";
    const info = INDIA_LOCATIONS[stateKey];
    const city = locationState?.city || info.cities[0];
    const isLocated = Boolean(locationState && locationState.enabled);
    const hasGps = locationState?.lat != null && locationState?.lng != null;
    const querySpec = (condition.specialty || "General Physician").split("&")[0].trim();
    const secondarySpec = condition.specialty?.includes("&")
      ? condition.specialty.split("&")[1].trim()
      : "Internal Medicine (MD)";

    const angles = [22, 62, 106, 148, 192, 232, 274, 314, 348];

    // Expand 6 state hospitals -> 9 rich nearby options including Clinics, Diagnostic Labs & Pharmacies!
    const extraPlaces = [
      { name: `${city} ${querySpec} Specialty Clinic`, type: "clinic", fee: "₹500–₹700", dist: 1.5, emer: false, role: `${querySpec} Private Clinic`, docName: `Dr. Amit Khanna`, initials: "AK", exp: "11 yrs", rating: "4.8", next: "Walk-in · Today 5 PM" },
      { name: `Dr Lal PathLabs / Metropolis Diagnostics (${city})`, type: "lab", fee: "₹350–₹1,200", dist: 1.8, emer: false, role: "Pathology, Blood & Scan Lab", docName: "Home Collection Available", initials: "LB", exp: "NABL Cert.", rating: "4.7", next: "Open 7 AM – 9 PM" },
      { name: `Apollo Pharmacy / Jan Aushadhi Kendra (${city})`, type: "pharmacy", fee: "MRP / Generic", dist: 0.9, emer: true, role: "24×7 Chemist & Generic Meds", docName: "Licensed Pharmacist Desk", initials: "RX", exp: "24×7 Open", rating: "4.7", next: "Open Now" }
    ];

    const merged = [
      ...info.hospitals.map((h, idx) => {
        const baseDoc = INDIAN_DOCTOR_NAMES[idx % INDIAN_DOCTOR_NAMES.length];
        const condDoc = (condition.doctors || [])[idx];
        return {
          id: `doc_${idx}`,
          initials: condDoc ? condDoc.initials : baseDoc.initials,
          name: condDoc ? condDoc.name : baseDoc.name,
          specialty: idx === 5 ? `Online Video ${querySpec}` : (idx === 3 ? secondarySpec : querySpec),
          hospitalDisplay: h.name,
          cityLabel: isLocated ? `${city}, ${stateKey}` : stateKey,
          type: idx === 5 ? "video" : h.type,
          isVideo: idx === 5,
          isEmergency: h.emer,
          exp: condDoc ? condDoc.exp : baseDoc.exp,
          rating: condDoc ? condDoc.rating : baseDoc.rating,
          fee: idx === 5 ? "₹399 Video" : h.fee,
          next: idx === 5 ? "Video · In 20 mins" : (condDoc ? condDoc.next : baseDoc.next),
          langs: baseDoc.langs,
          distanceKm: h.dist,
          angleDeg: angles[idx % angles.length]
        };
      }),
      ...extraPlaces.map((p, k) => ({
        id: `extra_${k}`,
        initials: p.initials,
        name: p.docName,
        specialty: p.role,
        hospitalDisplay: p.name,
        cityLabel: isLocated ? `${city}, ${stateKey}` : stateKey,
        type: p.type,
        isVideo: false,
        isEmergency: p.emer,
        exp: p.exp,
        rating: p.rating,
        fee: p.fee,
        next: p.next,
        langs: "Hindi, English",
        distanceKm: p.dist,
        angleDeg: angles[(6 + k) % angles.length]
      }))
    ];

    // Sort strictly nearest-first so GPS/location priority shines!
    merged.sort((a, b) => a.distanceKm - b.distanceKm);

    return merged.map((item) => {
      const searchLabel = item.type === "lab"
        ? `pathology lab near`
        : item.type === "pharmacy"
        ? `24 hour pharmacy near`
        : `${item.hospitalDisplay} ${querySpec}`;

      const mapUrl = hasGps
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(searchLabel)}+${locationState.lat.toFixed(4)},${locationState.lng.toFixed(4)}`
        : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${searchLabel} ${city} ${stateKey} India`)}`;

      const badgeLabel =
        item.type === "lab" ? "Diagnostic Lab"
        : item.type === "pharmacy" ? "24×7 Pharmacy"
        : item.type === "clinic" ? "Nearby Clinic"
        : item.isVideo ? "Online Video"
        : (riskLevel === "high" && item.isEmergency) ? "24×7 Emergency"
        : item.type === "govt" ? "Govt / Affordable"
        : "Private Specialist";

      return {
        ...item,
        distanceLabel: isLocated ? `${item.distanceKm.toFixed(1)} km from you` : `${item.distanceKm.toFixed(1)} km est.`,
        emergencyTag: badgeLabel,
        mapUrl
      };
    });
  }

  function buildAnalysisSummary(state) {
    const cond = state.condition;
    const uploadedEntries = Object.entries(state.uploadedReports || {});
    const safeTests = Array.isArray(cond.tests) ? cond.tests : [];
    const totalTests = safeTests.length;
    const hasUploadedReports = uploadedEntries.length > 0 || (state.extraFiles?.length || 0) > 0;
    const homeCheckMode = Boolean(state.homeCheckMode || !hasUploadedReports);
    const complaintStr = state.complaintText || (SAMPLE_CASES.find((s) => s.id === cond.id)?.text || cond.shortName);
    const redFlagHit = detectRedFlagKeywords(complaintStr);
    const riskLevel = getRiskLevel(cond, state.severity, complaintStr);
    const uploadedCount = uploadedEntries.length + (state.extraFiles?.length || 0);

    const ratio = totalTests > 0 ? Math.min(1, uploadedEntries.length / totalTests) : 0;
    const finalConfidence = homeCheckMode
      ? (riskLevel === "mild" ? 68 : 64)
      : Math.min(94, Math.round(58 + ratio * 33 + Math.min((state.extraFiles?.length || 0) * 2, 3)));

    const analyzedReports = safeTests.map((test) => {
      const uploaded = (state.uploadedReports || {})[test.id];
      return {
        ...test,
        wasUploaded: Boolean(uploaded),
        fileName: uploaded ? uploaded.name : null,
        isSample: uploaded ? uploaded.isSample : false,
        snippet: uploaded ? uploaded.snippet : null,
        biomarkers: Array.isArray(test.biomarkers) ? test.biomarkers : []
      };
    });

    let abnormalCount = 0;
    let borderlineCount = 0;
    let normalCount = 0;

    if (!homeCheckMode) {
      analyzedReports.forEach((r) => {
        if (!r.wasUploaded) return;
        r.biomarkers.forEach((b) => {
          if (b.status === "high" || b.status === "abnormal") abnormalCount++;
          else if (b.status === "borderline") borderlineCount++;
          else normalCount++;
        });
      });
    }

    // Defensive guard — prevents crash on ANY profile!
    const baseDiff = Array.isArray(cond.differential) && cond.differential.length
      ? cond.differential
      : [{ name: cond.shortName || cond.title, score: 74, note: "Matched directly from your reported symptoms." }];

    const diff = baseDiff.map((d, idx) => ({
      ...d,
      score: d.score === 0
        ? 0
        : (idx === 0
            ? (homeCheckMode ? Math.max(58, d.score - 12) : Math.min(94, Math.max(64, Math.round(d.score - (1 - ratio) * 14))))
            : Math.max(8, Math.round(d.score + (homeCheckMode ? 4 : (1 - ratio) * 5))))
    }));

    const ageDuration = window.UniversalEngine
      ? UniversalEngine.applyAgeAndDuration(cond, state.age, state.duration, state.severity)
      : { notes: [], progDelta: 0, urgencyBoost: null, isChild: false, isSenior: false, isChronic: false };

    let urgencyText = ageDuration.urgencyBoost || cond.urgency;
    if (redFlagHit) {
      urgencyText = `Red-flag symptom ("${redFlagHit}") — see a nearby specialist / 24×7 hospital promptly`;
    } else if (riskLevel === "mild" && homeCheckMode && !ageDuration.isVeryChronic && !ageDuration.isSenior) {
      urgencyText = "Home care & watch 5–7 days (doctor visit only if worsening)";
    } else if (riskLevel === "high") {
      urgencyText = "High risk — check nearby 24×7 doctors / dial 108 or 112 if severe";
    }

    const personalizedDoctors = buildNearbyDoctors(cond, state.location, riskLevel);
    if (ageDuration.isChild && personalizedDoctors.length) {
      personalizedDoctors[0].specialty = `Pediatrician / ${personalizedDoctors[0].specialty}`;
    }

    return {
      condition: cond,
      riskLevel,
      redFlagHit,
      homeCheckMode,
      ageDuration,
      userComplaint: complaintStr,
      age: state.age,
      sex: state.sex,
      duration: state.duration,
      severity: state.severity,
      uploadedCount,
      totalTests,
      finalConfidence,
      abnormalCount,
      borderlineCount,
      normalCount,
      analyzedReports,
      extraFiles: state.extraFiles || [],
      intakeFiles: state.intakeFiles || [],
      differential: diff,
      urgencyText,
      nearbyDoctors: personalizedDoctors,
      quickMaps: buildQuickMapsLinks(cond, state.location)
    };
  }

  return {
    getRiskLevel,
    detectRedFlagKeywords,
    detectCondition,
    extractSnippetFromTextFile,
    buildQuickMapsLinks,
    buildNearbyDoctors,
    buildAnalysisSummary
  };
})();
