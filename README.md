# MR. VAIDYA

> **Get instant pre-report and problem before going to doctor.**

An India-focused, zero-build-step interactive healthcare pre-report web app with real-time **3D anatomical & relief animations**, **optional mild home-check mode**, **hyper-local Indian maps** (OpenStreetMap Nominatim + Overpass), **hands-free Voice AI (`EN-IN` / `HI-IN`)**, and optional **Live Gemini AI** via a zero-CORS backend proxy.

## Key Features

- **All-Gender & Inclusive Intake** — Biological sex symbols (`♀ ♂ ⚧ ⚥ ○`), age-based restrictions (pediatric / 40+ / 60+ senior safety), duration picker, food preferences (`Vegetarian`, `Vegan`, `Jain`, etc.), drug/food allergies & existing conditions.
- **Negation-Aware Symptom Matching** — Understands phrases like `"wheezing but I don't have asthma"` or `"no chest pain"` without false-positive diagnosis or red flags.
- **Interactive 3D Anatomy & Relief Studio (`?v=13`)** — 16 interactive views including **dedicated Sinus / Allergy / Post-Nasal Drip / Nebulizer Mist**, smooth flick inertia, pinch/scroll zoom, `Front / Side / Top / Close` camera presets, `Show Relief` simulation, and clickable hotspot guided tour (`Prev / Next`).
- **Doctor-Ready Pre-Report** — Differential diagnoses, tests & findings, generic medicine guidance, Indian diet chart, precautions, red flags, `₹` INR product brands, and **`Questions to Ask Your Doctor`** checklist.
- **Hyper-Local Real Indian Places** — Search exact sectors/colonies/PIN codes (e.g., *Noida Sector 62*, *Dwarka Sec 12*, *201301*) for real OpenStreetMap hospitals, clinics, dentists, labs & pharmacies with Haversine distance, phone links & Google Maps directions.
- **Hands-Free Voice AI** — Designed for blind/low-vision users with WebAudio chimes, barge-in, auto-silence submit, Hindi/English toggle, and direct `MediaRecorder` → Gemini audio transcription fallback.

## Run on Localhost

Requires **Python 3** (no `npm install` or build step needed):

```bash
python server.py
```

Then open: **http://127.0.0.1:8765**

The local server serves static files with `Cache-Control: no-store` and proxies `POST /api/gemini` and `POST /api/models` cleanly with `x-goog-api-key`.

## Deploy to Vercel (with Serverless Backend)

See [DEPLOY_VERCEL.md](./DEPLOY_VERCEL.md). Serverless endpoints under `/api/`:

- `GET /api/health` — Backend status check
- `GET /api/doctors?state=Delhi%20NCR` — Indian state hospital directory
- `POST /api/gemini` — Zero-CORS Gemini proxy (supports `listModels: true` & server-side `GEMINI_API_KEY`)
- `POST /api/pre-report` — Full pre-report serverless API

Add `GEMINI_API_KEY` in **Vercel → Settings → Environment Variables** to enable server-side Live Gemini AI without exposing any key in browser JS.

## Medical Disclaimer

MR. VAIDYA is an educational awareness prototype only — **not** a substitute for a licensed Indian doctor. For medical emergencies in India, dial **108** or **112** (and **14416** Tele-MANAS for mental health support).
