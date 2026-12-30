# Deploying MR. VAIDYA on Vercel (with Serverless Backend)

Your folder is now **100% Vercel-ready**, including a live Node.js serverless backend under `/api/`:
- `GET /api/health` — Backend status check
- `GET /api/doctors?state=Uttar%20Pradesh` — Indian state hospital API
- `POST /api/pre-report` — Pre-report backend endpoint (optionally connects to live **Gemini AI** if you add `GEMINI_API_KEY`!)

---

## Method 1: Easiest (GitHub → Vercel Dashboard, Zero CLI)

1. Go to [github.com](https://github.com) and click **New Repository** → name it `mr-vaidya`.
2. Upload ALL files & folders from:
   `C:\Users\Anas Ali\.gemini\antigravity\scratch\medivision-3d`
   *(make sure `index.html`, `vercel.json`, `package.json`, `css/`, `js/`, and `api/` are inside the root of the repo).*
3. Go to [vercel.com](https://vercel.com) → **Sign up / Log in with GitHub** (Free Hobby plan).
4. Click **Add New… → Project** → select your `mr-vaidya` repository.
5. Leave Framework Preset as **Other** and click **Deploy**.
6. Wait ~20 seconds → Vercel gives you a **public HTTPS link** like:
   `https://mr-vaidya.vercel.app`
   Send that link to your friend! **Voice AI Mic (`en-IN` / `hi-IN`) + GPS location** both work cleanly on HTTPS!

---

## Method 2: One-Command CLI (Requires Node.js installed)

If you install [Node.js LTS](https://nodejs.org), run inside `medivision-3d`:
```bash
npx vercel --prod
```
Follow the login prompt and Vercel prints your live URL immediately.

---

## Optional: Turn On Live Gemini AI Inside Your Vercel Backend

1. Open your project on **Vercel Dashboard → Settings → Environment Variables**.
2. Add:
   - **Name:** `GEMINI_API_KEY`
   - **Value:** *(your API key from Google AI Studio)*
3. Click **Redeploy**.
   Your `/api/pre-report` and `/api/gemini` endpoints will automatically use your server-side `GEMINI_API_KEY` (`gemini-2.5-flash` + automatic live model discovery)!
   *(Your API key stays strictly hidden on the server — never exposed in frontend JS.)*
