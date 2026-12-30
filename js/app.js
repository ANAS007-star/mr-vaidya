// MR. VAIDYA — Application Controller & Multi-Step UI Engine
// "Get instant pre-report and problem before going to doctor"
// Built for Indian patients: 16+ States / 40+ Cities, 6 Doctor Options per State,
// Interactive Nearby Radar Map, Mild Home-Check Mode, ₹ Pricing, & Voice AI.

(function () {
  const state = {
    step: 1,
    maxStep: 1,
    selectedRegion: null,
    complaintText: "",
    duration: "1-3 months",
    age: 38,
    sex: "Male",
    severity: 3,
    intakeFiles: [],
    condition: CONDITIONS.knee,
    uploadedReports: {},
    extraFiles: [],
    homeCheckMode: false,
    doctorFilter: "all",
    mapMode: "street",
    selectedSubTags: [],
    allergies: [],
    customAllergy: "",
    dietPref: "Any",
    existingConditions: [],
    livePlaces: { active: false, status: "idle", items: [] },
    location: { enabled: false, state: "Delhi NCR", city: "New Delhi", lat: null, lng: null },
    analysis: null
  };

  let viewer3d = null;
  let analysisTimer = null;
  let voiceAI = null;

  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getSeverityMeta(val) {
    const n = Number(val);
    const meterKey = window.getMeterProfileKey ? getMeterProfileKey(state.condition, state.complaintText) : "pain";
    const prof = (window.METER_PROFILES && METER_PROFILES[meterKey]) || METER_PROFILES.pain;
    if (n <= 3) return { zone: "mild", word: prof.words.mild, face: prof.faces.mild, advice: prof.advice.mild, prof };
    if (n <= 6) return { zone: "moderate", word: prof.words.mod, face: prof.faces.mod, advice: prof.advice.mod, prof };
    if (n <= 8) return { zone: "significant", word: prof.words.sig, face: prof.faces.sig, advice: prof.advice.sig, prof };
    return { zone: "severe", word: prof.words.sev, face: prof.faces.sev, advice: prof.advice.sev, prof };
  }

  function applyMeterProfileLabels(prof) {
    const lbl = document.querySelector("#painMeterCard .pain-label");
    if (lbl && prof) lbl.textContent = prof.title;
    if (prof && prof.labels) {
      if ($("leg1")) $("leg1").textContent = prof.labels[0];
      if ($("leg2")) $("leg2").textContent = prof.labels[1];
      if ($("leg3")) $("leg3").textContent = prof.labels[2];
      if ($("leg4")) $("leg4").textContent = prof.labels[3];
    }
  }

  function renderSubcategoryQuestions(condition) {
    const box = $("subcatBox");
    const chipsEl = $("subcatChips");
    const promptEl = $("subcatPrompt");
    if (!box || !chipsEl || !window.getSubcategoryKey || !window.SUBCATEGORY_QUESTIONS) return;

    const txt = $("problemInput").value.trim();
    if (!txt && !state.selectedRegion) {
      box.hidden = true;
      return;
    }

    const key = getSubcategoryKey(condition, txt);
    const cfg = SUBCATEGORY_QUESTIONS[key] || SUBCATEGORY_QUESTIONS.pain;
    box.hidden = false;
    promptEl.textContent = cfg.prompt;

    chipsEl.innerHTML = cfg.options.map((opt) => {
      const active = state.selectedSubTags.includes(opt.label);
      return `<button type="button" class="subcat-chip ${active ? "active" : ""}" data-sublabel="${escapeHtml(opt.label)}" data-addrisk="${opt.addRisk}">${active ? "✓ " : "+ "}${escapeHtml(opt.label)}</button>`;
    }).join("");

    chipsEl.querySelectorAll(".subcat-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const lbl = chip.dataset.sublabel;
        const addR = Number(chip.dataset.addrisk) || 0;
        if (state.selectedSubTags.includes(lbl)) {
          state.selectedSubTags = state.selectedSubTags.filter((x) => x !== lbl);
        } else {
          state.selectedSubTags.push(lbl);
          if (addR >= 2 && state.severity < 7) setSeverityValue(7);
          else if (addR >= 3 && state.severity < 9) setSeverityValue(9);
        }
        renderSubcategoryQuestions(condition);
      });
    });
  }

  // ---------- Step Navigation ----------
  function goToStep(stepNum) {
    state.step = stepNum;
    if (stepNum > state.maxStep) state.maxStep = stepNum;

    document.querySelectorAll(".view-section").forEach((s) => s.classList.remove("active"));
    $(`view-step-${stepNum}`).classList.add("active");

    for (let i = 1; i <= 4; i++) {
      const pill = $(`stepPill${i}`);
      pill.disabled = i > state.maxStep;
      pill.classList.toggle("active", i === stepNum);
      pill.classList.toggle("done", i < stepNum);
      const conn = $(`stepConn${i}`);
      if (conn) conn.classList.toggle("done", i < stepNum);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
    if (stepNum === 4 && viewer3d) setTimeout(() => viewer3d.resize(), 40);
  }

  // ---------- Custom 10-Segment Clinical Pain Meter ----------
  function buildPainSegments() {
    const wrap = $("painSegments");
    wrap.innerHTML = "";
    for (let i = 1; i <= 10; i++) {
      const z = i <= 3 ? "z1" : i <= 6 ? "z2" : i <= 8 ? "z3" : "z4";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `pain-seg ${z}`;
      btn.dataset.val = String(i);
      btn.textContent = String(i);
      btn.setAttribute("aria-label", `Severity ${i} out of 10`);
      btn.addEventListener("click", () => setSeverityValue(i));
      wrap.appendChild(btn);
    }
  }

  function setSeverityValue(val) {
    const n = Math.max(1, Math.min(10, Number(val) || 3));
    state.severity = n;
    $("severityRange").value = String(n);

    const meta = getSeverityMeta(n);
    $("painMeterCard").dataset.zone = meta.zone;
    $("painFace").textContent = meta.face;
    $("painAdvice").textContent = meta.advice;
    $("severityReadout").innerHTML = `<strong>${n}</strong><span>/10</span><em id="severityWord">${meta.word}</em>`;
    applyMeterProfileLabels(meta.prof);

    document.querySelectorAll(".pain-seg").forEach((seg) => {
      const sv = Number(seg.dataset.val);
      seg.classList.toggle("filled", sv <= n);
      seg.classList.toggle("current", sv === n);
      seg.setAttribute("aria-pressed", String(sv === n));
    });

    const cta = $("btnToTests");
    if (cta) {
      cta.innerHTML = n <= 3
        ? `View Mild Guidance &amp; Optional Tests <span aria-hidden="true">→</span>`
        : `Ask MR. VAIDYA Which Tests I Need <span aria-hidden="true">→</span>`;
    }
  }

  // ---------- Indian State & City Dropdowns + Offline GPS Mapper ----------
  function populateStateDropdowns() {
    const states = Object.keys(INDIA_LOCATIONS);
    const options = states.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join("");
    ["intakeStateSelect", "docsStateSelect"].forEach((id) => {
      const el = $(id);
      if (el) {
        el.innerHTML = options;
        el.value = state.location.state;
      }
    });
    populateCityDropdowns(state.location.state, state.location.city);
  }

  function populateCityDropdowns(stateName, selectedCity) {
    const info = INDIA_LOCATIONS[stateName] || INDIA_LOCATIONS["Delhi NCR"];
    const cityToUse = selectedCity && info.cities.includes(selectedCity) ? selectedCity : info.cities[0];
    const options = info.cities.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
    ["intakeCitySelect", "docsCitySelect"].forEach((id) => {
      const el = $(id);
      if (el) {
        el.innerHTML = options;
        el.value = cityToUse;
      }
    });
    state.location.state = stateName;
    state.location.city = cityToUse;
  }

  function setStateCity(stateName, cityName, markEnabled = true) {
    if (!INDIA_LOCATIONS[stateName]) stateName = "Delhi NCR";
    populateCityDropdowns(stateName, cityName);
    if ($("intakeStateSelect")) $("intakeStateSelect").value = stateName;
    if ($("docsStateSelect")) $("docsStateSelect").value = stateName;
    state.location.lat = null;
    state.location.lng = null;
    state.location.localityLabel = null;
    state.livePlaces = { active: false, status: "idle", items: [] };
    if (markEnabled) state.location.enabled = true;
    syncLocationUI(`Showing nearby Indian hospitals & doctors in ${state.location.city}, ${state.location.state}.`);
  }

  function syncLocationUI(statusMsg) {
    const enabled = state.location.enabled;
    const placeText = state.location.localityLabel || `${state.location.city}, ${state.location.state}`;
    const desc = statusMsg || (enabled
      ? `Mapped real nearby hospitals, clinics & labs around ${placeText} with Google Maps directions.`
      : `Pick your Indian State & City, enter exact sector/PIN, or allow GPS for real nearby hospitals & clinics.`);

    const intakeCard = $("intakeLocationCard");
    if (intakeCard) {
      intakeCard.classList.toggle("enabled", enabled);
      $("intakeLocationTitle").textContent = enabled ? `Location Set: ${placeText}` : "Allow Location for Nearby Indian Doctors";
      $("intakeLocationDesc").textContent = desc;
      $("btnAllowLocationIntake").textContent = enabled ? "✓ GPS / Active" : "Allow GPS";
    }

    const docsBar = $("doctorsLocBar");
    if (docsBar) {
      docsBar.classList.toggle("enabled", enabled);
      $("doctorsLocTitle").textContent = enabled ? `Mapped Near ${placeText}` : `Previewing ${placeText} (Enable GPS or Switch State)`;
      $("doctorsLocSub").textContent = desc;
      $("btnAllowLocationDocs").textContent = enabled ? "✓ Update GPS" : "📍 Allow GPS";
    }

    if (state.analysis) {
      state.analysis.nearbyDoctors = MediAnalyzer.buildNearbyDoctors(state.condition, state.location, state.analysis.riskLevel);
      state.analysis.quickMaps = MediAnalyzer.buildQuickMapsLinks(state.condition, state.location);
      renderDoctorsTab();
      renderHighRiskStrip();
    }
  }

  async function fetchLiveGpsPlacesIfPossible() {
    if (!window.LivePlacesAPI || state.location.lat == null || state.location.lng == null) return;
    state.livePlaces = { active: false, status: "loading", items: [] };
    if (state.analysis && state.step === 4) renderDoctorsTab();

    const res = await LivePlacesAPI.fetchRealNearbyPlaces(state.location.lat, state.location.lng, 3500);
    if (res.ok && res.items.length) {
      state.livePlaces = { active: true, status: "live", items: res.items };
      syncLocationUI(`Found ${res.items.length} REAL hospitals, clinics, labs & pharmacies near ${state.location.localityLabel || "your location"}!`);
    } else {
      state.livePlaces = { active: false, status: "fallback", items: [] };
      if (state.analysis && state.step === 4) renderDoctorsTab();
    }
  }

  async function searchExactLocality(rawQuery) {
    const q = String(rawQuery || "").trim();
    if (!q) {
      syncLocationUI("Enter an exact area, sector, colony, or PIN code (e.g. Noida Sector 62, 201301).");
      return;
    }
    if (!window.LivePlacesAPI?.geocodeLocality) return;

    if ($("intakeLocalityInput")) $("intakeLocalityInput").value = q;
    if ($("docsLocalityInput")) $("docsLocalityInput").value = q;
    syncLocationUI(`Finding exact map coordinates for “${q}” in India…`);

    const geo = await LivePlacesAPI.geocodeLocality(q);
    if (!geo.ok) {
      syncLocationUI(`Could not locate “${q}” on OpenStreetMap — try adding city/state (e.g. “${q}, ${state.location.city}”).`);
      return;
    }

    const nearest = findNearestIndianState(geo.lat, geo.lng);
    const shortName = geo.displayName
      ? geo.displayName.split(",").slice(0, 3).map((s) => s.trim()).join(", ")
      : q;
    state.location = {
      enabled: true,
      state: nearest,
      city: state.location.city || INDIA_LOCATIONS[nearest].cities[0],
      lat: geo.lat,
      lng: geo.lng,
      localityLabel: shortName
    };
    state.mapMode = "street";
    syncLocationUI(`Zoomed to ${shortName} — fetching real nearby hospitals, clinics, labs & pharmacies…`);
    await fetchLiveGpsPlacesIfPossible();
  }

  function requestBrowserLocation(callback) {
    if (!navigator.geolocation) {
      const msg = "GPS isn't supported in this browser — pick your Indian State & City from the dropdowns.";
      syncLocationUI(msg);
      if (callback) callback(msg);
      return;
    }

    syncLocationUI("Checking your GPS location…");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const nearest = findNearestIndianState(pos.coords.latitude, pos.coords.longitude);
        const city = INDIA_LOCATIONS[nearest].cities[0];
        state.location = {
          enabled: true,
          state: nearest,
          city,
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          localityLabel: null
        };
        state.livePlaces = { active: false, status: "loading", items: [] };
        populateStateDropdowns();
        const msg = `GPS active! Searching real nearby hospitals & clinics around (${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)})…`;
        syncLocationUI(msg);
        fetchLiveGpsPlacesIfPossible();
        if (callback) callback(msg);
      },
      () => {
        state.location.enabled = true;
        const msg = `GPS permission blocked — showing ${state.location.city}, ${state.location.state}. Switch State & City anytime.`;
        syncLocationUI(msg);
        if (callback) callback(msg);
      },
      { timeout: 6000 }
    );
  }

  // ---------- Step 1: Intake ----------
  function initStep1() {
    buildPainSegments();
    setSeverityValue(state.severity);
    populateStateDropdowns();

    const sampleChips = $("sampleChips");
    sampleChips.innerHTML = SAMPLE_CASES.map((sc) =>
      `<button type="button" class="sample-chip" data-sample="${sc.id}">${escapeHtml(sc.label)}</button>`
    ).join("");

    sampleChips.addEventListener("click", (e) => {
      const btn = e.target.closest(".sample-chip");
      if (!btn) return;
      const sc = SAMPLE_CASES.find((x) => x.id === btn.dataset.sample);
      if (!sc) return;

      document.querySelectorAll(".sample-chip").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");

      $("problemInput").value = sc.text;
      setDurationValue(sc.duration);
      $("ageInput").value = sc.age;
      setSexValue(sc.sex);

      state.selectedRegion = (sc.id === "pcos_demo") ? null : sc.id;
      state.complaintText = sc.text;
      state.age = sc.age;
      state.uploadedReports = {};

      setSeverityValue(sc.severity);
      renderRegions();
      updateLiveMatchHint();
    });

    renderRegions();

    const problemEl = $("problemInput");
    ["input", "keyup", "change", "paste"].forEach((evt) => {
      problemEl.addEventListener(evt, () => {
        setTimeout(() => {
          state.complaintText = problemEl.value;
          if (state.selectedRegion && !document.querySelector(".sample-chip.active")) {
            // Let fresh free-text typing re-detect automatically
            state.selectedRegion = null;
            renderRegions();
          }
          updateLiveMatchHint();
        }, 0);
      });
    });

    $("severityRange").addEventListener("input", (e) => setSeverityValue(e.target.value));
    $("durationSelect").addEventListener("change", (e) => {
      if ($("durationCustomInput")) $("durationCustomInput").value = "";
      setDurationValue(e.target.value);
    });
    if ($("durationPills")) {
      $("durationPills").addEventListener("click", (e) => {
        const pill = e.target.closest(".dur-pill");
        if (!pill) return;
        if ($("durationCustomInput")) $("durationCustomInput").value = "";
        setDurationValue(pill.dataset.dur);
      });
    }
    if ($("durationCustomInput")) {
      $("durationCustomInput").addEventListener("input", (e) => {
        const val = e.target.value.trim();
        if (val) {
          state.duration = val;
          if ($("durationReadout")) $("durationReadout").textContent = val;
          document.querySelectorAll(".dur-pill").forEach((p) => p.classList.remove("active"));
          updateLiveMatchHint();
        }
      });
    }
    if ($("sexSymbolGrid")) {
      $("sexSymbolGrid").addEventListener("click", (e) => {
        const btn = e.target.closest(".sex-btn");
        if (!btn) return;
        setSexValue(btn.dataset.sex);
      });
    }
    $("ageInput").addEventListener("change", (e) => { state.age = Number(e.target.value) || 35; updateAgeAutoTag(); updateLiveMatchHint(); });
    $("ageInput").addEventListener("input", (e) => { state.age = Number(e.target.value) || 35; updateAgeAutoTag(); updateLiveMatchHint(); });
    $("sexSelect").addEventListener("change", (e) => setSexValue(e.target.value));

    if ($("allergyChips")) {
      $("allergyChips").addEventListener("click", (e) => {
        const chip = e.target.closest("[data-allergy]");
        if (!chip) return;
        const val = chip.dataset.allergy;
        if (state.allergies.includes(val)) state.allergies = state.allergies.filter((x) => x !== val);
        else state.allergies.push(val);
        chip.classList.toggle("active", state.allergies.includes(val));
      });
    }
    if ($("allergyCustomInput")) {
      $("allergyCustomInput").addEventListener("input", (e) => { state.customAllergy = e.target.value.trim(); });
    }
    if ($("dietPrefSelect")) {
      $("dietPrefSelect").addEventListener("change", (e) => { state.dietPref = e.target.value; });
    }
    if ($("conditionChips")) {
      $("conditionChips").addEventListener("click", (e) => {
        const chip = e.target.closest("[data-cond]");
        if (!chip) return;
        const val = chip.dataset.cond;
        if (state.existingConditions.includes(val)) state.existingConditions = state.existingConditions.filter((x) => x !== val);
        else state.existingConditions.push(val);
        chip.classList.toggle("active", state.existingConditions.includes(val));
      });
    }
    updateAgeAutoTag();

    $("btnAllowLocationIntake").addEventListener("click", () => requestBrowserLocation());
    $("intakeStateSelect").addEventListener("change", (e) => setStateCity(e.target.value, null, true));
    $("intakeCitySelect").addEventListener("change", (e) => setStateCity(state.location.state, e.target.value, true));
    if ($("btnFindLocalityIntake") && $("intakeLocalityInput")) {
      $("btnFindLocalityIntake").addEventListener("click", () => searchExactLocality($("intakeLocalityInput").value));
      $("intakeLocalityInput").addEventListener("keydown", (e) => {
        if (e.key === "Enter") { e.preventDefault(); searchExactLocality($("intakeLocalityInput").value); }
      });
    }

    $("intakeFileInput").addEventListener("change", async (e) => {
      const files = Array.from(e.target.files || []);
      for (const f of files) {
        const snippet = await MediAnalyzer.extractSnippetFromTextFile(f);
        state.intakeFiles.push({ name: f.name, size: f.size, snippet });
      }
      renderIntakeFiles();
      e.target.value = "";
    });

    $("btnDirectHomeCheck").addEventListener("click", () => {
      ensureComplaintDetected();
      state.homeCheckMode = true;
      startAnalysisSequence();
    });

    $("btnToTests").addEventListener("click", () => {
      ensureComplaintDetected();
      renderStep2();
      goToStep(2);
    });
  }

  function updateAgeAutoTag() {
    const tag = $("ageAutoTag");
    if (!tag) return;
    const n = Number(state.age) || 35;
    if (n < 18) tag.textContent = `👶 Pediatric rules ON (${n}y — No Aspirin, weight-based dosing)`;
    else if (n >= 60) tag.textContent = `🧓 Senior rules ON (${n}y — kidney/BP/fall safety & extra tests)`;
    else if (n >= 40) tag.textContent = `🧑 Preventive screening added (${n}y — BP/HbA1c/Lipid)`;
    else tag.textContent = `Adult care (${n}y) — age & allergy rules active`;
  }

  function getAllAllergies() {
    const custom = state.customAllergy ? state.customAllergy.split(",").map((s) => s.trim()).filter(Boolean) : [];
    return Array.from(new Set([...state.allergies, ...custom]));
  }

  function getSafetyAlerts() {
    const alerts = [];
    const n = Number(state.age) || 35;
    const alg = getAllAllergies();
    const conds = state.existingConditions || [];
    if (n < 18) alerts.push("Pediatric Safety (<18y): NEVER give Aspirin (Reye syndrome risk). Confirm weight-based doses with a Pediatrician.");
    if (n >= 60) alerts.push("Senior Safety (60+y): Lower initial drug doses, check kidney function (eGFR) before NSAIDs/painkillers, keep sodium gentle & prevent falls.");
    if (alg.some((a) => /penicillin/i.test(a))) alerts.push("Drug Allergy Warning: PENICILLIN allergy recorded — avoid Amoxicillin / Augmentin; inform every doctor!");
    if (alg.some((a) => /nsaid|aspirin|ibuprofen/i.test(a)) || conds.includes("Kidney Disease")) alerts.push("Painkiller Warning: Avoid Ibuprofen / Diclofenac / Aspirin (NSAIDs) due to your allergy/kidney restriction!");
    if (conds.includes("Blood Thinners")) alerts.push("Bleeding Caution: On Blood Thinners — avoid Aspirin/NSAIDs & herbal supplements that thin blood; seek ER for any heavy bleed.");
    if (conds.includes("Pregnant / Breastfeeding")) alerts.push("Pregnancy / Nursing Safety: Confirm EVERY tablet, spray & supplement with an OB-GYN first!");
    if (conds.includes("High BP")) alerts.push("High BP Restriction: Strictly avoid high-salt foods, decongestant sprays/tablets & repeated NSAIDs.");
    if (conds.includes("Diabetes")) alerts.push("Diabetes Restriction: Avoid sugary syrups, fruit juices & refined maida carbs.");
    if (alg.length) alerts.push(`Active Allergy Exclusions: ${alg.join(", ")} (avoid strictly in diet, medicines & products).`);
    if (state.dietPref && state.dietPref !== "Any") alerts.push(`Food Preference Active: ${state.dietPref} — substitute any conflicting food items below.`);
    return alerts;
  }

  function getAgeExtraTests() {
    const n = Number(state.age) || 35;
    const list = [];
    if (n >= 60) {
      list.push(
        { name: "Kidney Function (Creatinine / eGFR) & Electrolytes", why: "Senior safety check (60+y) before starting painkillers or daily medications." },
        { name: "Resting 12-Lead ECG & Blood Pressure", why: "Essential baseline cardiac check for adults aged 60+." },
        { name: "DEXA Bone Density & Vitamin B12 / D3", why: "Prevents silent osteoporosis fractures & balance weakness." }
      );
    } else if (n >= 40) {
      list.push(
        { name: "Annual Preventive Screen (BP, HbA1c & Lipid Profile)", why: "Recommended baseline screening for adults aged 40–59 in India." }
      );
    } else if (n < 18) {
      list.push(
        { name: "Pediatric Growth & Basic CBC / Iron Screen", why: "Age-safe check if fatigue, pale skin, or recurring illness persists." }
      );
    }
    return list;
  }

  function setDurationValue(val) {
    state.duration = val;
    if ($("durationSelect")) $("durationSelect").value = val;
    if ($("durationReadout")) $("durationReadout").textContent = val;
    document.querySelectorAll(".dur-pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.dur === val);
    });
    updateLiveMatchHint();
  }

  function setSexValue(val) {
    state.sex = val;
    if ($("sexSelect")) $("sexSelect").value = val;
    document.querySelectorAll(".sex-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.sex === val);
      b.setAttribute("aria-pressed", String(b.dataset.sex === val));
    });
    updateLiveMatchHint();
  }

  function ensureComplaintDetected() {
    const txt = $("problemInput").value.trim();
    const combinedText = [txt, ...state.selectedSubTags].filter(Boolean).join(", ");
    state.complaintText = combinedText;
    const detected = MediAnalyzer.detectCondition(combinedText, state.selectedRegion);
    const changed = !state.condition || state.condition.id !== detected.condition.id;
    state.condition = detected.condition;
    if (changed) state.uploadedReports = {};

    const fallbackSample = SAMPLE_CASES.find((s) => s.id === state.condition.id);
    if (!txt && fallbackSample) {
      state.complaintText = fallbackSample.text;
      $("problemInput").value = fallbackSample.text;
    }
    return detected;
  }

  function renderRegions() {
    const grid = $("regionGrid");
    grid.innerHTML = BODY_REGIONS.map((r) => `
      <button type="button" class="region-tile ${state.selectedRegion === r.id ? "active" : ""}" data-region="${r.id}">
        <span class="region-emoji">${r.emoji}</span>
        <div>
          <div class="region-name">${escapeHtml(r.name)}</div>
          <div class="region-desc">${escapeHtml(r.desc)}</div>
        </div>
      </button>
    `).join("");

    grid.querySelectorAll(".region-tile").forEach((tile) => {
      tile.addEventListener("click", () => {
        const rid = tile.dataset.region;
        state.selectedRegion = state.selectedRegion === rid ? null : rid;
        renderRegions();
        updateLiveMatchHint();
      });
    });

    const badge = $("selectedRegionBadge");
    if (state.selectedRegion) {
      const regionObj = BODY_REGIONS.find((r) => r.id === state.selectedRegion);
      badge.textContent = regionObj ? regionObj.name : "Selected";
      badge.className = "badge badge-teal";
    } else {
      badge.textContent = "Auto-detect";
      badge.className = "badge badge-slate";
    }
  }

  function updateLiveMatchHint() {
    const hint = $("liveMatchHint");
    const txt = $("problemInput").value.trim();
    if (!txt && !state.selectedRegion) {
      hint.innerHTML = "Start typing or pick a demo case above — MR. VAIDYA will detect the likely affected system in real time.";
      return;
    }
    const res = MediAnalyzer.detectCondition(txt, state.selectedRegion);
    state.condition = res.condition;
    setSeverityValue(state.severity); // Dynamically updates Pain / Breathing / Fever / Snoring meter!
    renderSubcategoryQuestions(res.condition);
    const ad = window.UniversalEngine ? UniversalEngine.applyAgeAndDuration(res.condition, state.age, state.duration, state.severity) : { notes: [] };
    hint.innerHTML = `<strong>MR. VAIDYA Live Match:</strong> ${escapeHtml(res.reason)} (${res.confidence}% match)<br/><span style="font-size:0.76rem;color:#0f766e;">${escapeHtml(ad.notes.join(" · "))}</span>`;
  }

  function renderIntakeFiles() {
    const list = $("intakeFileList");
    list.innerHTML = state.intakeFiles.map((f, i) => `
      <span class="file-pill">📄 ${escapeHtml(f.name)}
        <button type="button" data-idx="${i}" aria-label="Remove file">×</button>
      </span>
    `).join("");
    list.querySelectorAll("button").forEach((b) => {
      b.addEventListener("click", () => {
        state.intakeFiles.splice(Number(b.dataset.idx), 1);
        renderIntakeFiles();
      });
    });
    $("intakeFileText").textContent = state.intakeFiles.length
      ? `${state.intakeFiles.length} file(s) attached — click to add more`
      : "Click to attach symptom photos or notes";
  }

  // ---------- Step 2: Tests & Optional Home Check ----------
  function renderStep2() {
    const cond = state.condition;
    const risk = MediAnalyzer.getRiskLevel(cond, state.severity, state.complaintText);

    $("testsHeading").textContent = risk === "mild"
      ? `At-Home Check — Optional Tests for ${cond.system}`
      : `Recommended Tests for ${cond.system}`;
    $("testsSubheading").textContent = risk === "mild"
      ? `Your severity is Mild (${state.severity}/10). No blood tests or X-rays are required right now — skip straight to your instant pre-report!`
      : `Based on your symptoms (${state.duration}, severity ${state.severity}/10), upload any available reports below — or skip for a symptom-only pre-report.`;

    const nec = $("necessityBanner");
    if (risk === "mild") {
      nec.className = "necessity-banner mild";
      nec.innerHTML = `
        <div>
          <h3>✅ Reports Are NOT Necessary for Mild Home Checks!</h3>
          <p>Since you're checking mild symptoms at home (${state.severity}/10), you don't need to upload blood reports or X-rays. Keep these tests in mind only if pain lasts more than 5–7 days.</p>
        </div>
        <button type="button" class="btn-primary btn-sm" id="btnSkipBannerQuick">Skip Upload &amp; Get Pre-Report →</button>
      `;
      $("btnSkipBannerQuick").addEventListener("click", () => {
        state.homeCheckMode = true;
        startAnalysisSequence();
      });
    } else if (risk === "high") {
      nec.className = "necessity-banner high";
      nec.innerHTML = `
        <div>
          <h3>🚨 High-Risk / Priority Symptoms Detected (${state.severity}/10)</h3>
          <p>Enable GPS or pick your Indian State to map nearby <strong>AIIMS/Govt, Private Specialists &amp; 24×7 Emergency Hospitals</strong>. Dial <strong>108 / 112</strong> if symptoms turn severe.</p>
        </div>
        <button type="button" class="btn-outline btn-sm" id="btnLocFromStep2">${state.location.enabled ? `✓ ${escapeHtml(state.location.city)}` : "📍 Allow GPS"}</button>
      `;
      $("btnLocFromStep2").addEventListener("click", () => requestBrowserLocation(() => renderStep2()));
    } else {
      nec.className = "necessity-banner moderate";
      nec.innerHTML = `
        <div>
          <h3>💡 Tests Are Optional — Upload If You Have Them</h3>
          <p>Checking at home without reports handy? Click <strong>"Skip Upload"</strong> for an instant MR. VAIDYA pre-report, or click <strong>"Load Sample Reports"</strong> to preview lab cross-analysis.</p>
        </div>
      `;
    }

    $("aiTriageBanner").innerHTML = `
      <div class="triage-icon">🧠</div>
      <div class="triage-text">
        <h4>MR. VAIDYA Triage Insight — Possible ${escapeHtml(cond.shortName)}</h4>
        <p><strong>Your problem:</strong> "${escapeHtml(state.complaintText)}" — ${escapeHtml(cond.triageNote)}</p>
      </div>
    `;

    const grid = $("testCardsGrid");
    grid.innerHTML = cond.tests.map((test) => {
      const up = state.uploadedReports[test.id];
      const displayPriority = risk === "mild" ? "Optional (If persistent)" : test.priority;
      const priorityClass = risk === "mild" ? "badge-emerald"
        : test.priority === "Essential" ? "badge-rose"
        : test.priority === "Recommended" ? "badge-sky" : "badge-slate";

      return `
        <article class="test-card ${up ? "uploaded" : ""}" data-testid="${test.id}">
          <div class="test-card-top">
            <div>
              <h3 class="test-card-title">${escapeHtml(test.name)}</h3>
              <div class="test-meta-row" style="margin-top:6px;">
                <span class="badge badge-teal">${escapeHtml(test.category)}</span>
                <span class="badge ${priorityClass}">${escapeHtml(displayPriority)}</span>
              </div>
            </div>
            ${up ? `<span class="badge badge-emerald">✓ Ready</span>` : `<span class="badge badge-slate">Optional</span>`}
          </div>
          <p class="test-card-why">${escapeHtml(test.why)}</p>
          <div class="upload-slot">
            <div class="upload-slot-info">
              ${up
                ? `<strong>${escapeHtml(up.name)}</strong><span>${up.isSample ? "Demo Indian lab/imaging report loaded" : "Uploaded locally"}</span>`
                : `<strong>Upload ${escapeHtml(test.category)}</strong><span>Optional · PDF, JPG, PNG, TXT or CSV</span>`
              }
            </div>
            <div class="slot-actions">
              ${up
                ? `<button type="button" class="slot-btn danger" data-remove="${test.id}">Remove</button>`
                : `<button type="button" class="slot-btn" data-sample-test="${test.id}">Use Sample</button>
                   <label class="slot-btn primary">Upload
                     <input type="file" hidden accept="image/*,.pdf,.txt,.csv,.json" data-file-test="${test.id}" />
                   </label>`
              }
            </div>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-sample-test]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const t = cond.tests.find((x) => x.id === btn.dataset.sampleTest);
        if (!t) return;
        state.uploadedReports[t.id] = { name: t.sampleFile, isSample: true, snippet: null };
        state.homeCheckMode = false;
        renderStep2();
      });
    });

    grid.querySelectorAll("[data-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        delete state.uploadedReports[btn.dataset.remove];
        renderStep2();
      });
    });

    grid.querySelectorAll("[data-file-test]").forEach((input) => {
      input.addEventListener("change", async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const snippet = await MediAnalyzer.extractSnippetFromTextFile(file);
        state.uploadedReports[input.dataset.fileTest] = { name: file.name, isSample: false, snippet };
        state.homeCheckMode = false;
        renderStep2();
      });
    });

    renderExtraFiles();
    updateUploadProgress();
  }

  function renderExtraFiles() {
    const list = $("extraFileList");
    list.innerHTML = state.extraFiles.map((f, i) => `
      <span class="file-pill">📑 ${escapeHtml(f.name)}
        <button type="button" data-idx="${i}">×</button>
      </span>
    `).join("");
    list.querySelectorAll("button").forEach((b) => {
      b.addEventListener("click", () => {
        state.extraFiles.splice(Number(b.dataset.idx), 1);
        renderExtraFiles();
        updateUploadProgress();
      });
    });
  }

  function updateUploadProgress() {
    const total = state.condition.tests.length;
    const count = Object.keys(state.uploadedReports).length;
    const risk = MediAnalyzer.getRiskLevel(state.condition, state.severity, state.complaintText);
    const pct = total ? Math.round((count / total) * 100) : 0;
    const estConf = count === 0
      ? (risk === "mild" ? 68 : 61)
      : Math.min(94, Math.round(58 + (count / Math.max(1, total)) * 33 + Math.min(state.extraFiles.length * 2, 3)));

    $("uploadCountText").textContent = `${count} of ${total} optional reports uploaded`;
    $("uploadHelperSub").textContent = count === 0
      ? (risk === "mild" ? "Mild home check — no reports needed! Click Analyze anytime." : "No reports uploaded yet. Skip for symptom-based pre-report, or load sample reports.")
      : "Uploaded reports will be cross-checked against standard reference ranges.";
    $("uploadProgressFill").style.width = `${Math.max(count === 0 ? 18 : 10, pct)}%`;
    $("estConfidence").textContent = `${estConf}%`;
  }

  function initStep2Controls() {
    $("btnBackToIntake").addEventListener("click", () => goToStep(1));
    $("btnLoadSamples").addEventListener("click", () => {
      state.condition.tests.forEach((t) => {
        state.uploadedReports[t.id] = { name: t.sampleFile, isSample: true, snippet: null };
      });
      state.homeCheckMode = false;
      renderStep2();
    });

    $("extraFileInput").addEventListener("change", async (e) => {
      const files = Array.from(e.target.files || []);
      for (const f of files) {
        const snippet = await MediAnalyzer.extractSnippetFromTextFile(f);
        state.extraFiles.push({ name: f.name, snippet });
      }
      state.homeCheckMode = false;
      renderExtraFiles();
      updateUploadProgress();
      e.target.value = "";
    });

    $("btnSkipReportsAnalyze").addEventListener("click", () => {
      state.uploadedReports = {};
      state.homeCheckMode = true;
      startAnalysisSequence();
    });

    $("btnRunAnalysis").addEventListener("click", () => {
      const hasReports = Object.keys(state.uploadedReports).length > 0 || state.extraFiles.length > 0;
      state.homeCheckMode = !hasReports;
      startAnalysisSequence();
    });
  }

  // ---------- Optional Live Vercel Serverless Backend Hook ----------
  async function callVercelBackend(a) {
    if (!/^https?:$/i.test(window.location.protocol)) return;
    try {
      const resp = await fetch("/api/pre-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          complaint: a.userComplaint,
          age: a.age,
          duration: a.duration,
          severity: a.severity,
          state: state.location.state,
          city: state.location.city
        })
      });
      if (!resp.ok) return;
      const data = await resp.json();
      if (data?.ok) {
        a.backendReportId = data.reportId;
        a.liveAiSummary = data.liveAiSummary || null;
        if (state.step === 4) {
          const hero = $("reportHero");
          if (hero && data.reportId && !hero.querySelector(".backend-id-tag")) {
            const tagRow = hero.querySelector(".hero-tag-row");
            if (tagRow) {
              const sp = document.createElement("span");
              sp.className = "hero-tag backend-id-tag";
              sp.textContent = `ID: ${data.reportId}`;
              tagRow.appendChild(sp);
            }
          }
          if (data.liveAiSummary && !hero.querySelector(".live-ai-note")) {
            const note = document.createElement("div");
            note.className = "live-ai-note";
            note.style.cssText = "margin-top:8px;background:rgba(16,185,129,0.2);border:1px solid rgba(110,231,183,0.45);border-radius:10px;padding:8px 12px;font-size:0.82rem;color:#ecfdf5;";
            note.innerHTML = `<strong>Live Backend AI Summary:</strong> ${escapeHtml(data.liveAiSummary)}`;
            hero.firstElementChild.appendChild(note);
          }
        }
      }
    } catch (_) {
      // Offline / local static server fallback — silently stays local
    }
  }

  // ---------- Step 3: Live AI Analysis ----------
  async function startAnalysisSequence(onComplete) {
    state.analysis = MediAnalyzer.buildAnalysisSummary(state);
    const a = state.analysis;
    const cond = state.condition;
    goToStep(3);

    const logEl = $("analysisLog");
    logEl.innerHTML = "";
    $("analysisBarFill").style.width = "10%";
    $("analysisPercent").textContent = "10%";
    $("analysisModeEyebrow").textContent = LiveGeminiAI?.hasKey()
      ? "MR. VAIDYA — LIVE GEMINI AI ANALYSIS"
      : (a.homeCheckMode ? "MR. VAIDYA — Instant Pre-Report (At-Home)" : "MR. VAIDYA — Full Report Cross-Analysis");
    $("analysisHeadline").textContent = LiveGeminiAI?.hasKey()
      ? `Thinking live with Gemini AI about "${a.userComplaint}"…`
      : (a.homeCheckMode ? `Preparing instant pre-report for ${cond.shortName}...` : `Analyzing ${a.uploadedCount} reports for ${cond.shortName}...`);

    // Try real Live Gemini AI (direct key OR deployed Vercel backend — skip localhost Python 501!)
    let liveResult = null;
    const isLocalStatic = /^(127\.0\.0\.1|localhost)$/i.test(window.location.hostname);
    if (window.LiveGeminiAI && (LiveGeminiAI.hasKey() || (!isLocalStatic && /^https?:$/i.test(window.location.protocol)))) {
      const waitRow = document.createElement("div");
      waitRow.className = "log-item";
      waitRow.innerHTML = `<span class="log-dot">✨</span><span>${LiveGeminiAI.hasKey() ? "Querying Live Gemini AI for exact clinical guidance…" : "Checking Vercel backend /api/pre-report…"}</span>`;
      logEl.appendChild(waitRow);
      liveResult = await LiveGeminiAI.generateFullPreReport({
        complaint: a.userComplaint,
        age: state.age,
        sex: state.sex,
        duration: state.duration,
        severity: state.severity,
        subTags: state.selectedSubTags,
        allergies: getAllAllergies(),
        dietPref: state.dietPref,
        existingConditions: state.existingConditions,
        state: state.location.state,
        city: state.location.city
      });
      if (liveResult?.ok && liveResult.data) {
        state.condition = liveResult.data;
        state.analysis = MediAnalyzer.buildAnalysisSummary(state);
        state.analysis.aiSource = liveResult.source;
        state.analysis.backendReportId = liveResult.reportId || null;
        if (liveResult.data.riskLevelOverride) state.analysis.riskLevel = liveResult.data.riskLevelOverride;
        if (liveResult.data.aiConfidence) state.analysis.finalConfidence = liveResult.data.aiConfidence;
      } else if (liveResult?.error) {
        state.analysis.aiError = liveResult.error;
      } else if (liveResult?.reportId) {
        state.analysis.backendReportId = liveResult.reportId;
      }
    }

    const activeA = state.analysis;
    const activeCond = state.condition;

    const steps = activeA.homeCheckMode
      ? [
          { pct: 32, warn: false, text: `Parsed problem: "${activeA.userComplaint}" (${state.duration}, age ${state.age}, ${state.sex})` },
          { pct: 58, warn: activeA.riskLevel === "high", text: `Matched: ${activeCond.shortName} · Risk: ${activeA.riskLevel.toUpperCase()}${activeA.aiSource ? ` (via ${activeA.aiSource})` : ""}` },
          { pct: 84, warn: false, text: `Prepared exact tests, generic medicines, diet & precautions for ${activeCond.shortName}` },
          { pct: 100, warn: false, text: `Ready! Nearby clinics/hospitals mapped around ${state.location.city}, ${state.location.state}.` }
        ]
      : [
          { pct: 25, warn: false, text: `Parsed problem: "${activeA.userComplaint}" (${state.duration}, age ${state.age}, ${state.sex})` },
          { pct: 62, warn: false, text: `Evaluated uploaded reports & matched ${activeCond.shortName}` },
          { pct: 88, warn: false, text: `Mapped nearby Indian clinics, hospitals, labs & pharmacies in ${state.location.city}` },
          { pct: 100, warn: false, text: "Pre-report ready!" }
        ];

    if (analysisTimer) clearInterval(analysisTimer);
    let idx = 0;

    const pushNext = () => {
      if (idx >= steps.length) {
        clearInterval(analysisTimer);
        setTimeout(() => {
          try {
            renderStep4();
          } catch (err) {
            console.error("renderStep4 error:", err);
            const row = document.createElement("div");
            row.className = "log-item";
            row.innerHTML = `<span class="log-dot warn">!</span><span>Minor display warning handled: ${escapeHtml(err?.message || String(err))}</span>`;
            logEl.appendChild(row);
          } finally {
            goToStep(4);
            if (onComplete) {
              try { onComplete(); } catch (_) {}
            }
          }
        }, 280);
        return;
      }
      const s = steps[idx++];
      $("analysisBarFill").style.width = `${s.pct}%`;
      $("analysisPercent").textContent = `${s.pct}%`;
      const row = document.createElement("div");
      row.className = "log-item";
      row.innerHTML = `<span class="log-dot ${s.warn ? "warn" : ""}">${s.warn ? "!" : "✓"}</span><span>${escapeHtml(s.text)}</span>`;
      logEl.appendChild(row);
      logEl.scrollTop = logEl.scrollHeight;
    };

    pushNext();
    analysisTimer = setInterval(pushNext, 320);
  }

  function renderLiveOsmMap() {
    const info = INDIA_LOCATIONS[state.location.state] || INDIA_LOCATIONS["Delhi NCR"];
    const hasExact = state.location.lat != null && state.location.lng != null;
    const lat = hasExact ? state.location.lat : info.lat;
    const lng = hasExact ? state.location.lng : info.lng;
    const delta = hasExact ? 0.016 : 0.035;
    const bbox = `${(lng - delta).toFixed(4)},${(lat - delta * 0.72).toFixed(4)},${(lng + delta).toFixed(4)},${(lat + delta * 0.72).toFixed(4)}`;
    const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat.toFixed(4)},${lng.toFixed(4)}`;
    const wrap = $("liveOsmMapWrap");
    const label = state.location.localityLabel || `${state.location.city}, ${state.location.state}`;
    if (wrap) {
      wrap.innerHTML = `<iframe title="Live map centered at ${escapeHtml(label)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${src}"></iframe>`;
    }
    const streetBtn = $("btnMapModeStreet");
    const radarBtn = $("btnMapModeRadar");
    if (streetBtn && radarBtn) {
      streetBtn.classList.toggle("active", state.mapMode === "street");
      radarBtn.classList.toggle("active", state.mapMode === "radar");
    }
    if (wrap && $("radarMapWrap")) {
      wrap.hidden = state.mapMode !== "street";
      $("radarMapWrap").hidden = state.mapMode !== "radar";
    }
  }

  // ---------- Interactive SVG Radar Map ----------
  function renderRadarMap(docs) {
    const cx = 180;
    const cy = 118;
    const maxR = 88;
    const placeText = `${state.location.city}, ${state.location.state}`;
    $("radarMapTitle").textContent = state.location.lat != null
      ? `Nearby Map — ${placeText} (GPS ${state.location.lat.toFixed(2)}, ${state.location.lng.toFixed(2)})`
      : `Nearby Map — ${placeText}`;
    if ($("radarCountBadge")) $("radarCountBadge").textContent = `${docs.length} Mapped`;

    const pinsSvg = docs.map((d, idx) => {
      const distNorm = Math.min(1, d.distanceKm / 7.0);
      const rad = 28 + distNorm * (maxR - 26);
      const ang = (d.angleDeg * Math.PI) / 180;
      const px = cx + Math.cos(ang) * rad;
      const py = cy + Math.sin(ang) * rad * 0.88;
      const color = d.isEmergency && state.analysis.riskLevel === "high" ? "#f43f5e"
        : d.type === "govt" ? "#38bdf8" : "#14b8a6";

      return `
        <g class="radar-pin" data-docid="${d.id}" transform="translate(${px.toFixed(1)}, ${py.toFixed(1)})">
          <line x1="0" y1="0" x2="${(cx - px).toFixed(1)}" y2="${(cy - py).toFixed(1)}" stroke="rgba(94,234,212,0.18)" stroke-dasharray="3 3" />
          <circle class="pin-bg" r="11" fill="${color}" stroke="#ffffff" stroke-width="1.8" />
          <text text-anchor="middle" dy="3.5" fill="#fff" font-size="10" font-weight="800">${idx + 1}</text>
          <text x="14" dy="3.5" fill="#e2e8f0" font-size="9.5" font-weight="700">${d.distanceKm.toFixed(1)} km</text>
        </g>
      `;
    }).join("");

    $("radarMapWrap").innerHTML = `
      <svg viewBox="0 0 360 236" role="img" aria-label="Interactive distance map showing nearby hospitals around ${escapeHtml(placeText)}">
        <circle cx="${cx}" cy="${cy}" r="32" fill="none" stroke="rgba(94,234,212,0.18)" />
        <circle cx="${cx}" cy="${cy}" r="60" fill="none" stroke="rgba(94,234,212,0.14)" />
        <circle cx="${cx}" cy="${cy}" r="88" fill="none" stroke="rgba(94,234,212,0.12)" stroke-dasharray="4 4" />
        <text x="${cx - 98}" y="${cy - 76}" fill="rgba(148,163,184,0.72)" font-size="9">~5–7 km ring</text>
        <text x="${cx - 98}" y="${cy + 88}" fill="rgba(148,163,184,0.72)" font-size="9">~2–3 km ring</text>
        ${pinsSvg}
        <g transform="translate(${cx}, ${cy})">
          <circle r="16" fill="rgba(56,189,248,0.22)" />
          <circle r="7.5" fill="#0ea5e9" stroke="#fff" stroke-width="2.2" />
          <text y="22" text-anchor="middle" fill="#99f6e4" font-size="10" font-weight="800">YOU</text>
        </g>
      </svg>
    `;

    $("radarMapWrap").querySelectorAll(".radar-pin").forEach((pin) => {
      pin.addEventListener("click", () => {
        const card = document.querySelector(`.doc-card[data-docid="${pin.dataset.docid}"]`);
        document.querySelectorAll(".doc-card").forEach((c) => c.classList.remove("highlighted"));
        if (card) {
          card.classList.add("highlighted");
          card.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });
  }

  // ---------- High Risk Strip & Doctors Tab ----------
  function renderHighRiskStrip() {
    const strip = $("highRiskAlertStrip");
    const a = state.analysis;
    if (!a || a.riskLevel !== "high") {
      strip.hidden = true;
      return;
    }
    strip.hidden = false;
    strip.innerHTML = `
      <div>
        <strong>🚨 High-Risk Assessment — Nearby Specialist Review Recommended (Dial 108 / 112 in Emergency)</strong>
        <p>${state.location.enabled
          ? `Showing closest hospitals, clinics &amp; 24×7 emergency centers near <strong>${escapeHtml(state.location.localityLabel || `${state.location.city}, ${state.location.state}`)}</strong>.`
          : "Pick your Indian State/City, enter exact sector/PIN, or allow GPS to map nearest best specialists and 24×7 emergency hospitals."}</p>
      </div>
      <div class="high-risk-btns">
        ${!state.location.enabled ? `<button type="button" class="btn-primary btn-sm" id="btnHighRiskAllowLoc">📍 Allow GPS</button>` : ""}
        <button type="button" class="btn-outline btn-sm" id="btnJumpNearbyDocs">Open Nearby Map →</button>
      </div>
    `;

    const allowBtn = $("btnHighRiskAllowLoc");
    if (allowBtn) allowBtn.addEventListener("click", () => requestBrowserLocation(() => activateReportTab("doctors")));
    $("btnJumpNearbyDocs").addEventListener("click", () => activateReportTab("doctors"));
  }

  function renderDoctorsTab() {
    const a = state.analysis;
    const c = a.condition;
    const placeText = state.location.localityLabel || `${state.location.city}, ${state.location.state}`;
    $("doctorSpecialtyNote").textContent = `Recommended specialty: ${c.specialty} · Showing real nearby options around ${placeText}.`;

    const docsBar = $("doctorsLocBar");
    docsBar.classList.toggle("enabled", state.location.enabled);
    $("doctorsLocTitle").textContent = state.location.enabled ? `Mapped Near ${placeText}` : `Previewing ${placeText}`;
    $("btnAllowLocationDocs").textContent = state.location.enabled ? "✓ Update GPS" : "📍 Allow GPS";

    // Quick Maps buttons (uses exact locality if searched!)
    const qmLoc = encodeURIComponent(placeText);
    const qmSpec = encodeURIComponent(`${c.specialty} near ${placeText}`);
    const qm = a.quickMaps;
    $("quickMapsGrid").innerHTML = `
      <a class="qmap-btn urgent" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`24 hour emergency hospital near ${placeText}`)}" target="_blank" rel="noopener">🚑 24×7 Emergency</a>
      <a class="qmap-btn" href="https://www.google.com/maps/search/?api=1&query=${qmSpec}" target="_blank" rel="noopener">👨‍⚕️ Specialists Map</a>
      <a class="qmap-btn" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`diagnostic lab blood test xray near ${placeText}`)}" target="_blank" rel="noopener">🧪 X-Ray / Blood Labs</a>
      <a class="qmap-btn" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`24 hour medical store pharmacy near ${placeText}`)}" target="_blank" rel="noopener">💊 Medical Stores</a>
    `;
    void qm; void qmLoc;

    // Honest Live Data Source Banner
    const liveBanner = $("livePlacesBanner");
    const useLive = state.livePlaces.active && state.livePlaces.items.length > 0;
    const allDocs = useLive ? state.livePlaces.items : a.nearbyDoctors;

    if (liveBanner) {
      liveBanner.hidden = false;
      if (state.livePlaces.status === "loading") {
        liveBanner.className = "live-data-banner fallback";
        liveBanner.innerHTML = `<span>⏳ Searching real-time hospitals, clinics, labs &amp; pharmacies near your GPS via OpenStreetMap…</span>`;
      } else if (useLive) {
        liveBanner.className = "live-data-banner live";
        liveBanner.innerHTML = `<span>🟢 <strong>LIVE GPS RESULTS:</strong> Showing <strong>${allDocs.length} real nearby hospitals, clinics, labs &amp; pharmacies</strong> from OpenStreetMap around your GPS!</span>`;
      } else {
        liveBanner.className = "live-data-banner fallback";
        liveBanner.innerHTML = `<span>🟡 <strong>Regional Reference Directory:</strong> Live GPS street-lookup was unavailable/offline — tap <strong>Allow GPS</strong> (or any Google Maps button above) to see 100% real-time ratings, phone numbers &amp; open hours near you.</span>`;
      }
    }

    // Filter doctors, clinics, labs & pharmacies
    const filtered = allDocs.filter((d) => {
      if (state.doctorFilter === "clinic") return d.type === "clinic";
      if (state.doctorFilter === "govt") return d.type === "govt";
      if (state.doctorFilter === "private") return d.type === "private";
      if (state.doctorFilter === "emergency") return d.isEmergency;
      if (state.doctorFilter === "lab") return d.type === "lab";
      if (state.doctorFilter === "pharmacy") return d.type === "pharmacy";
      if (state.doctorFilter === "video") return d.isVideo;
      return true;
    });

    renderLiveOsmMap();
    renderRadarMap(filtered);

    document.querySelectorAll("#doctorFilterRow .filter-chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.dfilter === state.doctorFilter);
      if (chip.dataset.dfilter === "all") chip.textContent = `All (${allDocs.length})`;
    });

    $("doctorsGrid").innerHTML = filtered.length ? filtered.map((d, idx) => `
      <article class="card doc-card" data-docid="${d.id}">
        <div class="doc-head">
          <div class="doc-avatar">${idx + 1}</div>
          <div>
            <h3 class="doc-name">${escapeHtml(d.name)}</h3>
            <div class="doc-spec">${escapeHtml(d.specialty)}</div>
            <div class="doc-hosp">${escapeHtml(d.hospitalDisplay)}</div>
            <div class="doc-dist-row">
              <span class="badge badge-teal">📍 ${escapeHtml(d.distanceLabel)}</span>
              <span class="badge ${d.emergencyTag.includes("24") ? "badge-rose" : d.type === "govt" ? "badge-sky" : "badge-emerald"}">${escapeHtml(d.emergencyTag)}</span>
            </div>
            <div class="doc-langs">🗣️ ${escapeHtml(d.langs)}</div>
          </div>
        </div>
        <div class="doc-meta">
          <div><span>Experience</span><strong>${escapeHtml(d.exp)}</strong></div>
          <div><span>Rating</span><strong>${escapeHtml(d.rating)} ★</strong></div>
          <div><span>Consultation Fee</span><strong>${escapeHtml(d.fee)}</strong></div>
          <div><span>Next Available</span><strong>${escapeHtml(d.next)}</strong></div>
        </div>
        <div class="doc-actions-pair">
          ${d.isLiveReal
            ? (d.phone
                ? `<a href="tel:${escapeHtml(d.phone)}" class="doc-call-link">📞 Call</a>`
                : `<a href="${escapeHtml(d.mapUrl)}" target="_blank" rel="noopener" class="btn-primary btn-sm" style="text-decoration:none;text-align:center;">📍 Directions</a>`)
            : `<button type="button" class="btn-primary btn-sm" data-book-docid="${d.id}">${d.type === "lab" || d.type === "pharmacy" ? "Save Location" : "Demo Booking"}</button>`
          }
          <a href="${escapeHtml(d.mapUrl)}" target="_blank" rel="noopener" class="doc-map-link">🗺️ Map</a>
        </div>
      </article>
    `).join("") : `<div class="card" style="grid-column:1 / -1;text-align:center;padding:22px;"><strong>No “${escapeHtml(state.doctorFilter)}” entries in this exact 3.5 km radius.</strong><p class="muted-text" style="margin:6px 0 0;">Tap <strong>All (${allDocs.length})</strong> above, search a wider locality name, or use the live Google Maps buttons for ${escapeHtml(placeText)}.</p></div>`;

    $("doctorsGrid").querySelectorAll("[data-book-docid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const doc = allDocs.find((x) => x.id === btn.dataset.bookDocid);
        if (doc) openBookingModal(doc);
      });
    });
  }

  // ---------- Step 4: Full Pre-Report & 3D Studio ----------
  function renderStep4() {
    const a = state.analysis;
    const c = a.condition;
    const modeLabel = a.homeCheckMode ? "At-Home Pre-Report (No Labs Uploaded)" : "Full Report Cross-Analysis";

    $("reportHero").innerHTML = `
      <div>
        <div class="hero-tag-row">
          <span class="hero-tag ${a.riskLevel === "high" ? "severity-high" : a.riskLevel === "mild" ? "" : "severity-mod"}">${escapeHtml(a.riskLevel === "mild" ? "Mild — Home Care Friendly" : c.severityLabel)}</span>
          <span class="hero-tag">${escapeHtml(modeLabel)}</span>
          <span class="hero-tag">Age ${a.age}y · ${escapeHtml(a.duration)} · Severity ${a.severity}/10</span>
        </div>
        <h1>${escapeHtml(c.title)}</h1>
        <p style="margin-bottom:8px;color:#99f6e4;font-weight:600;font-size:0.88rem;">Your reported problem: “${escapeHtml(a.userComplaint)}”</p>
        <p>${escapeHtml(c.summary)}</p>
        ${a.ageDuration?.notes?.length ? `<div style="margin-top:10px;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.22);border-radius:10px;padding:8px 12px;font-size:0.81rem;color:#f1f5f9;"><strong>Age &amp; Duration Guidance:</strong> ${escapeHtml(a.ageDuration.notes.join(" "))}</div>` : ""}
        ${a.aiSource
          ? `<div style="margin-top:8px;font-size:0.78rem;color:#6ee7b7;font-weight:700;">✨ Generated live by ${escapeHtml(a.aiSource)}</div>`
          : `<div style="margin-top:8px;background:rgba(251,191,36,0.18);border:1px solid rgba(252,211,77,0.45);border-radius:10px;padding:7px 11px;font-size:0.79rem;color:#fef3c7;"><strong>Offline Rules Mode:</strong> ${a.aiError ? `Live AI error: ${escapeHtml(a.aiError)} · ` : ""}For 100% accurate custom answers on <strong>ANY disease</strong>, tap <strong>✨ Live AI</strong> in the top bar and paste a free Gemini API key.</div>`
        }
      </div>
      <div class="hero-metrics">
        <div class="metric-glass"><span>AI Match</span><strong>${a.finalConfidence}%</strong></div>
        <div class="metric-glass"><span>Reports Checked</span><strong>${a.homeCheckMode ? "Home Mode" : `${a.uploadedCount} / ${a.totalTests}`}</strong></div>
        <div class="metric-glass"><span>${a.homeCheckMode ? "Risk Level" : "Flagged Markers"}</span><strong>${a.homeCheckMode ? a.riskLevel.toUpperCase() : (a.abnormalCount + a.borderlineCount)}</strong></div>
        <div class="metric-glass"><span>Recommended Action</span><strong style="font-size:0.84rem;line-height:1.25;">${escapeHtml(a.urgencyText)}</strong></div>
      </div>
    `;

    renderHighRiskStrip();

    // Honest Visual Panel: show 3D model ONLY when exact matching mesh exists; NEVER show wrong organ (e.g. Lungs for Testicles)!
    const noExact3D = c.modelId === "none";
    const stageEl = $("canvasStage");
    const hDiag = $("honestDiagramPanel");
    const timelineEl = document.querySelector(".timeline-box");
    const togglesEl = document.querySelector(".viewer-toggles");

    if (noExact3D) {
      $("modelTitle").textContent = `Clinical Care Pathway — ${c.shortName}`;
      if (stageEl) stageEl.hidden = true;
      if (timelineEl) timelineEl.hidden = true;
      if (togglesEl) togglesEl.hidden = true;
      if (hDiag) {
        hDiag.hidden = false;
        hDiag.innerHTML = `
          <div>
            <span class="badge badge-teal" style="margin-bottom:8px;">Honest Clinical Pathway View</span>
            <h3 style="margin:0;color:#fff;">No fake unrelated 3D organ shown for “${escapeHtml(c.shortName)}”</h3>
            <p style="margin:4px 0 0;color:#cbd5e1;font-size:0.84rem;">Because we don't have a dedicated 3D mesh for this exact body part yet, here is your structured clinical flow instead of a wrong organ diagram.</p>
          </div>
          <div class="hdiag-flow">
            <div class="hdiag-node"><span>Your Problem</span><strong>${escapeHtml(a.userComplaint)}</strong></div>
            <div class="hdiag-node"><span>Best Specialist</span><strong>${escapeHtml(c.specialty)}</strong></div>
            <div class="hdiag-node"><span>Priority Test</span><strong>${escapeHtml(c.tests?.[0]?.name || "Doctor Clinical Exam")}</strong></div>
            <div class="hdiag-node urgent"><span>Watch Red Flag</span><strong>${escapeHtml((c.precautions?.redFlags?.[0] || "Dial 108/112 if severe").slice(0, 95))}</strong></div>
          </div>
        `;
      }
    } else {
      if (stageEl) stageEl.hidden = false;
      if (timelineEl) timelineEl.hidden = false;
      if (togglesEl) togglesEl.hidden = false;
      if (hDiag) hDiag.hidden = true;
      $("modelTitle").textContent = c.modelTitle;
      if (!viewer3d) {
        viewer3d = new Anatomy3DViewer.Viewer($("anatomyCanvas"), $("hotspotTooltip"));
        viewer3d.onProgressChange = (p, playing) => {
          $("progressionSlider").value = Math.round(p * 100);
          updateProgressionCaption(p);
          $("btnPlayTimeline").textContent = playing ? "⏸ Pause Animation" : '▶ Play "How It Happens"';
        };
        viewer3d.onEffectChange = (meta, isRelief) => {
          const eb = $("effectBadge");
          const rb = $("btnToggleRelief");
          if (eb) {
            eb.textContent = isRelief ? meta.reliefBadge : meta.badge;
            eb.classList.toggle("relief-on", Boolean(isRelief));
          }
          if (rb) {
            rb.textContent = isRelief ? `✓ ${meta.reliefBtn.replace(/^[^\s]+\s/, "")} ON` : meta.reliefBtn;
            rb.classList.toggle("active", Boolean(isRelief));
          }
        };
      }
      const baseProg = a.riskLevel === "mild" ? 0.30 : a.riskLevel === "moderate" ? 0.56 : 0.72;
      const initialProg = Math.min(0.88, baseProg + (a.ageDuration?.progDelta || 0));
      viewer3d.setModel(c, a.userComplaint);
      viewer3d.setProgress(initialProg);
      $("progressionSlider").value = Math.round(initialProg * 100);
      updateProgressionCaption(initialProg);
      $("btnPlayTimeline").textContent = '▶ Play "How It Happens"';
      document.querySelectorAll(".preset-btn").forEach((b) => b.classList.toggle("active", b.dataset.preset === "front"));
    }

    $("mechanismSteps").innerHTML = (Array.isArray(c.mechanismSteps) ? c.mechanismSteps : []).map((m) => `
      <li><div><strong>${escapeHtml(m?.title || "Step")}</strong>${escapeHtml(m?.desc || "")}</div></li>
    `).join("");

    $("diffList").innerHTML = (Array.isArray(a.differential) ? a.differential : []).map((d, i) => `
      <div class="diff-item ${i > 0 ? "secondary" : ""}">
        <div class="diff-item-top"><span>${escapeHtml(d?.name || "Condition")}</span><span>${Number(d?.score) || 0}%</span></div>
        <div class="diff-bar"><div class="diff-bar-fill" style="width:${Math.max(0, Math.min(100, Number(d?.score) || 0))}%"></div></div>
        <div class="diff-note">${escapeHtml(d?.note || "")}</div>
      </div>
    `).join("");

    $("snapshotGrid").innerHTML = `
      <div class="snap-box"><span>Check Mode</span><strong>${a.homeCheckMode ? "At-Home (No Labs)" : "Lab + Imaging"}</strong></div>
      <div class="snap-box"><span>Pain / Severity</span><strong>${a.severity} / 10</strong></div>
      <div class="snap-box"><span>Duration</span><strong>${escapeHtml(a.duration)}</strong></div>
      <div class="snap-box"><span>Location Mapped</span><strong>${escapeHtml(state.location.localityLabel || state.location.city)}</strong></div>
    `;

    // Questions to Ask Your Doctor Checklist (high value right before visiting a doctor!)
    const dqList = $("doctorQuestionsList");
    if (dqList) {
      const algText = getAllAllergies().length ? ` (I am allergic to: ${getAllAllergies().join(", ")})` : "";
      const defaultQs = [
        `Could my “${a.userComplaint}” (${a.duration}) be caused by ${c.shortName} or another overlapping issue like ${a.differential?.[1]?.name || "an allergy/infection"}?`,
        `Do I need ${c.tests?.[0]?.name || "any specific blood test or scan"} right now, or can we monitor safely first?`,
        `Which medicines/dose are safest for age ${a.age}y${algText}, and how long should I take them?`,
        `What exact warning signs mean I should come back earlier or go to 24×7 emergency?`
      ];
      const qs = Array.isArray(c.questionsForDoctor) && c.questionsForDoctor.length ? c.questionsForDoctor : defaultQs;
      dqList.innerHTML = qs.map((q) => `<li>${escapeHtml(q)}</li>`).join("");
    }

    // Tab 2: Tests & Findings
    if (a.homeCheckMode) {
      $("reportsPanelHeading").textContent = "Optional Future Tests (No Reports Required Right Now)";
      $("reportsPanelSub").textContent = "You ran an at-home symptom pre-report with no uploads, so MR. VAIDYA did NOT assume fake lab numbers. Consider these only if symptoms persist >5–7 days.";
      $("reportsBreakdownContainer").innerHTML = `
        <div class="necessity-banner mild" style="margin-bottom:16px;">
          <div>
            <h3>🏠 Symptom-Based Pre-Report Ready</h3>
            <p>Want deeper biomarker analysis later? Upload real lab/X-ray reports anytime before visiting your doctor.</p>
          </div>
          <button type="button" class="btn-teal-soft btn-sm" id="btnUploadLaterFromTab">Upload Reports Later</button>
        </div>
        <div class="test-cards-grid">
          ${c.tests.map((t) => `
            <div class="card">
              <div class="test-card-top">
                <h3 class="test-card-title">${escapeHtml(t.name)}</h3>
                <span class="badge badge-slate">Optional</span>
              </div>
              <p class="test-card-why" style="margin-top:6px;"><strong>When to consider:</strong> ${escapeHtml(t.why)}</p>
            </div>
          `).join("")}
          ${getAgeExtraTests().map((at) => `
            <div class="card" style="border-color:#99f6e4;background:#f0fdfa;">
              <div class="test-card-top">
                <h3 class="test-card-title">${escapeHtml(at.name)}</h3>
                <span class="badge badge-teal">Age ${a.age}y</span>
              </div>
              <p class="test-card-why" style="margin-top:6px;"><strong>Age-based screening:</strong> ${escapeHtml(at.why)}</p>
            </div>
          `).join("")}
        </div>
      `;
      $("btnUploadLaterFromTab").addEventListener("click", () => { renderStep2(); goToStep(2); });
    } else {
      $("reportsPanelHeading").textContent = "Analyzed Blood Tests, Imaging & Clinical Reports";
      $("reportsPanelSub").textContent = "Each uploaded report's biomarker and imaging observation is cross-checked against standard adult reference ranges.";
      const shownReports = a.analyzedReports.filter((r) => r.wasUploaded);
      $("reportsBreakdownContainer").innerHTML = shownReports.map((r) => `
        <div class="card report-section-card">
          <div class="report-card-head">
            <div>
              <h3>${escapeHtml(r.name)}</h3>
              <span class="muted-text">${escapeHtml(r.category)} ${r.fileName ? `· File: <strong>${escapeHtml(r.fileName)}</strong>` : ""}</span>
            </div>
            <span class="badge ${r.isSample ? "badge-sky" : "badge-emerald"}">${r.isSample ? "Demo Report Data" : "Uploaded Report"}</span>
          </div>
          ${r.snippet ? `<div class="ai-finding-note" style="margin-top:0;margin-bottom:10px;"><strong>Extracted Text Snippet:</strong> "${escapeHtml(r.snippet)}..."</div>` : ""}
          <div style="overflow-x:auto;">
            <table class="biomarker-table">
              <thead><tr><th>Biomarker / Observation</th><th>Result</th><th>Reference Range</th><th>Position</th><th>Status</th><th>Clinical Note</th></tr></thead>
              <tbody>
                ${r.biomarkers.map((b) => `
                  <tr>
                    <td><strong>${escapeHtml(b.name)}</strong></td>
                    <td><strong>${escapeHtml(b.value)}</strong></td>
                    <td>${escapeHtml(b.ref)}</td>
                    <td><div class="range-gauge"><div class="range-pin" style="left:${b.pinPct}%"></div></div></td>
                    <td><span class="status-dot status-${b.status}">${b.status.toUpperCase()}</span></td>
                    <td>${escapeHtml(b.note)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
          <div class="ai-finding-note"><strong>MR. VAIDYA Synthesis:</strong> ${escapeHtml(r.findingNote)}</div>
        </div>
      `).join("");
    }

    // Tab 3: Medicines (with personalized Allergy, Age & Condition Safety Banner!)
    const safetyAlerts = getSafetyAlerts();
    const safetyHtml = safetyAlerts.length
      ? `<div class="allergy-alert-banner" style="grid-column:1 / -1;"><strong>🛡️ Personalized Safety Warnings (${a.age}y · ${escapeHtml(state.dietPref)}):</strong><ul style="margin:6px 0 0;padding-left:18px;">${safetyAlerts.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul></div>`
      : "";
    const safeMeds = Array.isArray(c.medicines) ? c.medicines : [];
    $("medicinesGrid").innerHTML = safetyHtml + safeMeds.map((m) => {
      const rxText = String(m?.rx || "Doctor Guided");
      return `
      <article class="card med-card">
        <div class="med-top">
          <div><h3 class="med-name">${escapeHtml(m?.name || "Option")}</h3><div class="med-sub">${escapeHtml(m?.category || "Supportive Care")}</div></div>
          <span class="badge ${rxText.includes("OTC") ? "badge-emerald" : "badge-amber"}">${escapeHtml(rxText)}</span>
        </div>
        <div class="med-detail-grid">
          <div><strong>Why it helps:</strong> ${escapeHtml(m?.purpose || "")}</div>
          <div><strong>Typical guidance:</strong> ${escapeHtml(m?.dosage || "Confirm with doctor.")}</div>
        </div>
        <div class="med-caution"><strong>⚠ Safety check:</strong> ${escapeHtml(m?.caution || "Verify allergies with doctor.")}</div>
      </article>
    `;
    }).join("");

    // Tab 4: Nearby Doctors & Radar Map
    renderDoctorsTab();

    // Tab 5: Diet Chart (respects Food Preference & Allergies!)
    const activeAllergies = getAllAllergies();
    const dietBadges = [
      state.dietPref !== "Any" ? `Preference: ${state.dietPref}` : null,
      activeAllergies.length ? `Avoid Allergens: ${activeAllergies.join(", ")}` : null,
      a.age >= 60 ? "Senior 60+: Soft, easy-to-digest & low-sodium focus" : null,
      state.existingConditions.includes("High BP") ? "Low Sodium (<5g salt/day)" : null,
      state.existingConditions.includes("Diabetes") ? "Low-GI Sugar-Free Focus" : null
    ].filter(Boolean);
    const dietObj = c.diet || { summary: "Balanced hygienic home food.", hydration: "2.5 L water daily.", meals: [], eat: [], avoid: [] };
    $("dietSummaryNote").innerHTML = `${escapeHtml(dietObj.summary || "")}${dietBadges.length ? `<br/><span style="display:inline-block;margin-top:6px;padding:4px 10px;border-radius:999px;background:#fff1f2;border:1px solid #fda4af;color:#9f1239;font-size:0.78rem;font-weight:700;">🛡️ ${escapeHtml(dietBadges.join(" · "))}</span>` : ""}`;
    $("mealTimeline").innerHTML = (Array.isArray(dietObj.meals) ? dietObj.meals : []).map((m) => `
      <div class="meal-row">
        <div class="meal-time">${escapeHtml(m?.time || "Meal")}<span>${escapeHtml(m?.tag || "")}</span></div>
        <div class="meal-body"><strong>${escapeHtml(m?.title || "")}</strong><p>${escapeHtml(m?.desc || "")}</p></div>
      </div>
    `).join("");
    $("foodsEatList").innerHTML = (Array.isArray(dietObj.eat) ? dietObj.eat : []).map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    $("foodsAvoidList").innerHTML = (Array.isArray(dietObj.avoid) ? dietObj.avoid : []).map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    $("hydrationNote").textContent = dietObj.hydration || "Stay steadily hydrated with clean water.";

    // Tab 6: Precautions (adds Senior / Pediatric / Condition extras!)
    const precObj = c.precautions || { dos: [], donts: [], redFlags: ["Dial 108/112 for emergencies."] };
    const extraDos = [];
    if (a.age >= 60) extraDos.push("Senior safety (60+y): Keep room well-lit at night, wear non-slip footwear & bring a complete list of all regular medicines to your doctor.");
    if (a.age < 18) extraDos.push("Child/Teen care: Always monitor temperature/hydration with a parent or guardian.");
    if (state.existingConditions.includes("Blood Thinners")) extraDos.push("Check promptly with your physician for any unusual bruising, nosebleeds, or dark stools while on blood thinners.");
    const extraDonts = activeAllergies.map((al) => `STRICTLY AVOID your recorded allergen: ${al} (check medicine labels & food packets).`);
    $("precautionsDo").innerHTML = [...extraDos, ...(Array.isArray(precObj.dos) ? precObj.dos : [])].map((x) => `<li>${escapeHtml(x)}</li>`).join("");
    $("precautionsDont").innerHTML = [...extraDonts, ...(Array.isArray(precObj.donts) ? precObj.donts : [])].map((x) => `<li>${escapeHtml(x)}</li>`).join("");
    $("redFlagsGrid").innerHTML = (Array.isArray(precObj.redFlags) ? precObj.redFlags : ["Dial 108/112 for emergencies."]).map((x) => `<div class="red-flag-item">⚠ ${escapeHtml(x)}</div>`).join("");

    // Tab 7: Products & Indian Brands (₹ INR)
    const safeProducts = Array.isArray(c.products) ? c.products : [];
    $("productsContainer").innerHTML = safeProducts.length ? safeProducts.map((pg) => {
      const brands = Array.isArray(pg?.brands) ? pg.brands : [];
      return `
      <div class="card product-group-card">
        <div class="product-group-head">
          <div><h3>${escapeHtml(pg?.category || "Supportive Products")}</h3><p class="muted-text">${escapeHtml(pg?.purpose || "")}</p></div>
          <span class="badge badge-teal">${brands.length} Brands (India ₹)</span>
        </div>
        <div class="brand-cards-grid">
          ${brands.map((b) => `
            <div class="brand-card ${b?.top ? "top-pick" : ""}">
              ${b?.top ? `<span class="top-pick-ribbon">Top Brand Pick</span>` : ""}
              <div class="brand-name">${escapeHtml(b?.brand || "Brand")}</div>
              <div class="brand-model">${escapeHtml(b?.model || "")}</div>
              <div class="brand-rating-row">
                <span class="stars">${escapeHtml(b?.rating || "4.6 ★")}</span>
                <span class="brand-price">${escapeHtml(b?.price || "₹—")}</span>
              </div>
              <p class="brand-why">${escapeHtml(b?.why || "")}</p>
              <div class="brand-tags">${(Array.isArray(b?.tags) ? b.tags : ["India Available"]).map((tag) => `<span class="badge badge-slate">${escapeHtml(tag)}</span>`).join("")}</div>
            </div>
          `).join("")}
        </div>
        <div class="buying-tip"><strong>💡 What to check before buying:</strong> ${escapeHtml(pg?.tip || "Buy from licensed pharmacies.")}</div>
      </div>
    `;
    }).join("") : `<div class="card"><p class="muted-text">No specific product needed right now — focus on hydration, rest, and doctor advice.</p></div>`;

    activateReportTab("overview");
  }

  function updateProgressionCaption(p) {
    const pct = Math.round(p * 100);
    const stages = Array.isArray(state.condition?.progressionStages) && state.condition.progressionStages.length
      ? state.condition.progressionStages
      : [{ upto: 100, label: "Active Finding", badge: "Current", caption: state.condition?.summary || "" }];
    const match = stages.find((st) => pct <= st.upto) || stages[stages.length - 1];
    $("timelineStageLabel").textContent = match.label;
    $("stageBadge").textContent = match.badge;
    $("progressionCaption").textContent = match.caption;
  }

  function activateReportTab(tabName) {
    document.querySelectorAll(".rtab").forEach((t) => t.classList.toggle("active", t.dataset.tab === tabName));
    document.querySelectorAll(".rtab-panel").forEach((p) => p.classList.toggle("active", p.id === `panel-${tabName}`));
    if (tabName === "overview" && viewer3d) setTimeout(() => viewer3d.resize(), 30);
  }

  function initStep4Controls() {
    document.querySelectorAll(".rtab").forEach((tab) => {
      tab.addEventListener("click", () => activateReportTab(tab.dataset.tab));
    });

    $("btnAllowLocationDocs").addEventListener("click", () => requestBrowserLocation());
    $("docsStateSelect").addEventListener("change", (e) => setStateCity(e.target.value, null, true));
    $("docsCitySelect").addEventListener("change", (e) => setStateCity(state.location.state, e.target.value, true));
    if ($("btnFindLocalityDocs") && $("docsLocalityInput")) {
      $("btnFindLocalityDocs").addEventListener("click", () => searchExactLocality($("docsLocalityInput").value));
      $("docsLocalityInput").addEventListener("keydown", (e) => {
        if (e.key === "Enter") { e.preventDefault(); searchExactLocality($("docsLocalityInput").value); }
      });
    }

    $("doctorFilterRow").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-dfilter]");
      if (!chip) return;
      state.doctorFilter = chip.dataset.dfilter;
      if (state.analysis) renderDoctorsTab();
    });

    $("btnMapModeStreet").addEventListener("click", () => {
      state.mapMode = "street";
      renderLiveOsmMap();
    });
    $("btnMapModeRadar").addEventListener("click", () => {
      state.mapMode = "radar";
      renderLiveOsmMap();
    });

    $("btnReadOverviewAloud").addEventListener("click", () => {
      if (voiceAI) { voiceAI.open(); voiceAI.readSection("diagnosis"); }
    });

    document.querySelectorAll("[data-read-section]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (voiceAI) { voiceAI.open(); voiceAI.readSection(btn.dataset.readSection); }
      });
    });

    $("progressionSlider").addEventListener("input", (e) => {
      const p = Number(e.target.value) / 100;
      if (viewer3d) { viewer3d.setPlaying(false); viewer3d.setProgress(p); }
      $("btnPlayTimeline").textContent = '▶ Play "How It Happens"';
      updateProgressionCaption(p);
    });

    $("btnPlayTimeline").addEventListener("click", () => {
      if (!viewer3d) return;
      const next = !viewer3d.playing;
      viewer3d.setPlaying(next);
      $("btnPlayTimeline").textContent = next ? "⏸ Pause Animation" : '▶ Play "How It Happens"';
    });

    if ($("btnToggleRelief")) {
      $("btnToggleRelief").addEventListener("click", () => {
        if (!viewer3d) return;
        viewer3d.setReliefMode(!viewer3d.reliefMode);
      });
    }
    document.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!viewer3d) return;
        document.querySelectorAll(".preset-btn").forEach((b) => b.classList.toggle("active", b === btn));
        viewer3d.setViewPreset(btn.dataset.preset);
      });
    });
    if ($("btnTourNext")) {
      $("btnTourNext").addEventListener("click", () => { if (viewer3d) viewer3d.tourNext(1); });
    }
    $("btnToggleXray").addEventListener("click", (e) => { if (viewer3d) { viewer3d.showXray = !viewer3d.showXray; e.target.classList.toggle("active", viewer3d.showXray); } });
    $("btnToggleLabels").addEventListener("click", (e) => { if (viewer3d) { viewer3d.showLabels = !viewer3d.showLabels; e.target.classList.toggle("active", viewer3d.showLabels); if (!viewer3d.showLabels) viewer3d.hideTooltip(); } });
    $("btnToggleAuto").addEventListener("click", (e) => { if (viewer3d) { viewer3d.autoOrbit = !viewer3d.autoOrbit; e.target.classList.toggle("active", viewer3d.autoOrbit); } });
    $("btnResetView").addEventListener("click", () => {
      if (viewer3d) viewer3d.resetView();
      document.querySelectorAll(".preset-btn").forEach((b) => b.classList.toggle("active", b.dataset.preset === "front"));
    });
    $("btnZoomIn").addEventListener("click", () => { if (viewer3d) viewer3d.targetZoom = Math.min(1.72, viewer3d.targetZoom + 0.16); });
    $("btnZoomOut").addEventListener("click", () => { if (viewer3d) viewer3d.targetZoom = Math.max(0.72, viewer3d.targetZoom - 0.16); });

    $("btnPrintReport").addEventListener("click", () => window.print());
    $("btnReuploadReports").addEventListener("click", () => { renderStep2(); goToStep(2); });
    $("btnStartAnother").addEventListener("click", resetAll);
  }

  // ---------- Booking Modal ----------
  function openBookingModal(doc) {
    $("bookingTitle").textContent = `Book with ${doc.name}`;
    $("bookingDoctorMeta").textContent = `${doc.specialty} · ${doc.hospitalDisplay} · ${doc.fee}`;
    $("bookingConfirmation").hidden = true;
    $("bookingForm").hidden = false;
    $("bookDate").value = new Date(Date.now() + 86400000).toISOString().split("T")[0];
    $("bookingModal").hidden = false;
  }

  function initModal() {
    $("closeBookingModal").addEventListener("click", () => $("bookingModal").hidden = true);
    $("bookingModal").addEventListener("click", (e) => { if (e.target.id === "bookingModal") $("bookingModal").hidden = true; });
    $("bookingForm").addEventListener("submit", (e) => {
      e.preventDefault();
      $("bookingForm").hidden = true;
      const conf = $("bookingConfirmation");
      conf.hidden = false;
      conf.innerHTML = `<strong>✅ Demo Appointment Requested!</strong><br/>Mode: ${escapeHtml($("bookMode").value)}<br/>Date: ${escapeHtml($("bookDate").value)} at ${escapeHtml($("bookSlot").value)}<br/><span style="font-size:0.78rem;">Your MR. VAIDYA pre-report &amp; 3D snapshot are attached to the preview summary.</span>`;
    });
  }

  // ---------- Voice AI Bridge ----------
  function buildReadableText(section) {
    if (!state.analysis) return "";
    const a = state.analysis;
    const c = a.condition;
    if (section === "diagnosis") {
      return `MR. VAIDYA pre-report complete. Likely problem: ${c.shortName}. Mode: ${a.homeCheckMode ? "At-home symptom check with no reports required" : "Full report cross-analysis"}. Confidence ${a.finalConfidence} percent. Risk level ${a.riskLevel}. ${c.summary} Next action: ${a.urgencyText}.`;
    }
    if (section === "medicines") {
      return `Suggested educational medicine options for ${c.shortName}: ` +
        c.medicines.map((m) => `${m.name}, ${m.rx}. Purpose: ${m.purpose}`).join(" ");
    }
    if (section === "questions") {
      const qs = Array.from(document.querySelectorAll("#doctorQuestionsList li")).map((li) => li.textContent.trim()).filter(Boolean);
      return qs.length
        ? `Questions to ask your doctor: ${qs.join(" ")}`
        : `Ask your doctor what tests are essential, which medicines are safest for age ${a.age}, and which red flags need urgent care.`;
    }
    if (section === "doctors") {
      const place = state.location.localityLabel || `${state.location.city}, ${state.location.state}`;
      if (state.livePlaces.active && state.livePlaces.items.length) {
        return `Showing real nearby places around ${place}: ` +
          state.livePlaces.items.slice(0, 4).map((d) => `${d.name}, ${d.distanceLabel}${d.phone ? `, phone ${d.phone}` : ""}.`).join(" ");
      }
      return `Showing regional reference directory near ${place} (enable GPS or search exact sector for live OpenStreetMap places): ` +
        a.nearbyDoctors.slice(0, 3).map((d) => `${d.name} at ${d.hospitalDisplay}, ${d.distanceLabel}.`).join(" ");
    }
    if (section === "diet") {
      return `Daily diet chart: ${c.diet.summary} Eat: ${c.diet.eat.slice(0, 3).join(", ")}. Avoid: ${c.diet.avoid.slice(0, 3).join(", ")}. ${c.diet.hydration}`;
    }
    if (section === "precautions") {
      return `Key do's: ${c.precautions.dos.slice(0, 2).join(" ")} Key don'ts: ${c.precautions.donts.slice(0, 2).join(" ")} In India, dial 108 or 112 for emergencies.`;
    }
    if (section === "products") {
      return `Top recommended products and brands in India: ` +
        c.products.map((pg) => `For ${pg.category}, top pick is ${pg.brands[0].brand} ${pg.brands[0].model}, around ${pg.brands[0].price}.`).join(" ");
    }
    return "";
  }

  function initVoiceAssistant() {
    voiceAI = new MediVoiceAI.VoiceAssistant({
      goToStep,
      resetAll,
      hasAnalysis: () => Boolean(state.analysis),
      setSymptomsText: (txt) => { state.complaintText = txt; $("problemInput").value = txt; updateLiveMatchHint(); },
      detectAndFocus: () => {
        state.selectedRegion = null;
        const det = ensureComplaintDetected();
        state.selectedRegion = det.condition.id;
        renderRegions();
        return det;
      },
      setSeverity: (val) => setSeverityValue(val),
      getCurrentRisk: () => MediAnalyzer.getRiskLevel(state.condition, state.severity, state.complaintText),
      requestLocation: (cb) => requestBrowserLocation(cb),
      setStateCity: (st, ct) => setStateCity(st, ct, true),
      runHomeCheckNow: (cb) => { ensureComplaintDetected(); state.uploadedReports = {}; state.homeCheckMode = true; startAnalysisSequence(cb); },
      runWithSamplesAndRead: (cb) => {
        ensureComplaintDetected();
        state.condition.tests.forEach((t) => { state.uploadedReports[t.id] = { name: t.sampleFile, isSample: true, snippet: null }; });
        state.homeCheckMode = false;
        startAnalysisSequence(cb);
      },
      focusTabForSection: (sec) => {
        if (state.step === 4) {
          const map = { diagnosis: "overview", medicines: "medicines", doctors: "doctors", diet: "diet", precautions: "precautions", products: "products" };
          if (map[sec]) activateReportTab(map[sec]);
        }
      },
      getReadableText: buildReadableText
    });
  }

  function resetAll() {
    state.selectedRegion = null;
    state.complaintText = "";
    state.uploadedReports = {};
    state.extraFiles = [];
    state.intakeFiles = [];
    state.homeCheckMode = false;
    state.doctorFilter = "all";
    state.selectedSubTags = [];
    state.allergies = [];
    state.customAllergy = "";
    state.dietPref = "Any";
    state.existingConditions = [];
    document.querySelectorAll(".safe-chip.active").forEach((c) => c.classList.remove("active"));
    if ($("allergyCustomInput")) $("allergyCustomInput").value = "";
    if ($("dietPrefSelect")) $("dietPrefSelect").value = "Any";
    if ($("subcatBox")) $("subcatBox").hidden = true;
    state.maxStep = 1;
    state.analysis = null;
    $("problemInput").value = "";
    document.querySelectorAll(".sample-chip").forEach((c) => c.classList.remove("active"));
    if ($("durationCustomInput")) $("durationCustomInput").value = "";
    setDurationValue("1-3 months");
    setSexValue("Male");
    setSeverityValue(3);
    renderIntakeFiles();
    renderRegions();
    updateLiveMatchHint();
    goToStep(1);
  }

  function initGlobal() {
    $("brandHome").addEventListener("click", () => goToStep(1));
    $("btnNewCase").addEventListener("click", resetAll);
    for (let i = 1; i <= 4; i++) {
      $(`stepPill${i}`).addEventListener("click", () => { if (i <= state.maxStep) goToStep(i); });
    }
  }

  // Check if user already had text typed on initial load
  function bootStep1Text() {
    const val = $("problemInput").value.trim();
    if (val) {
      state.complaintText = val;
      updateLiveMatchHint();
    }
  }

  function initAiKeyModal() {
    const btn = $("btnOpenAiKey");
    const modal = $("aiKeyModal");
    const status = $("aiKeyStatus");
    const input = $("geminiKeyInput");
    if (!btn || !modal) return;

    const refreshBtn = () => {
      const has = window.LiveGeminiAI?.hasKey();
      btn.classList.toggle("connected", Boolean(has));
      btn.textContent = has ? "✨ Live AI ON" : "✨ Live AI";
      if (status) {
        status.innerHTML = has
          ? "<strong>✅ Live Gemini AI Connected!</strong> Every symptom, negation, follow-up, and voice question will use your newest enabled Gemini model."
          : "<strong>Offline Mode Active.</strong> Paste a free Gemini key above to unlock real-time AI for literally ANY disease on Earth.";
      }
    };

    refreshBtn();
    btn.addEventListener("click", () => {
      input.value = LiveGeminiAI?.getApiKey() || "";
      refreshBtn();
      modal.hidden = false;
    });
    $("closeAiKeyModal").addEventListener("click", () => modal.hidden = true);
    modal.addEventListener("click", (e) => { if (e.target.id === "aiKeyModal") modal.hidden = true; });
    $("aiKeyForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const key = input.value.trim();
      if (!key) {
        status.innerHTML = "<strong>Please paste your Gemini API key first.</strong>";
        return;
      }
      status.innerHTML = "⏳ Testing your Gemini key live…";
      const check = await LiveGeminiAI.testKey(key);
      if (check.ok) {
        LiveGeminiAI.setApiKey(key);
        refreshBtn();
        status.innerHTML = `<strong>✅ Connected (${escapeHtml(check.model)})!</strong> Now every disease &amp; voice question uses real live AI.`;
        setTimeout(() => modal.hidden = true, 900);
      } else {
        status.innerHTML = `<strong>❌ Key test failed:</strong> ${escapeHtml(check.error)}`;
      }
    });
    $("btnClearAiKey").addEventListener("click", () => {
      LiveGeminiAI.setApiKey("");
      input.value = "";
      refreshBtn();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initGlobal();
    initStep1();
    initStep2Controls();
    initStep4Controls();
    initModal();
    initAiKeyModal();
    initVoiceAssistant();
    bootStep1Text();
  });
})();
