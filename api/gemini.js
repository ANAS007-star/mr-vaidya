// Vercel Serverless Proxy — /api/gemini (Zero-CORS, supports AQ. & AIza keys!)
export default async function handler(req, res) {
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST" });

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const apiKey = (process.env.GEMINI_API_KEY || body.apiKey || "").trim();
    if (!apiKey) return res.status(400).json({ error: "Missing Gemini API key." });

    if (body.listModels) {
      const mRes = await fetch("https://generativelanguage.googleapis.com/v1beta/models", {
        method: "GET",
        headers: { "x-goog-api-key": apiKey }
      });
      const mTxt = await mRes.text();
      return res.status(mRes.status).setHeader("Content-Type", "application/json").send(mTxt);
    }

    const model = (body.model || "gemini-2.5-flash").trim().replace(/^models\//, "");
    const payload = body.payload || {};

    const apiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify(payload)
      }
    );
    const text = await apiRes.text();
    res.status(apiRes.status).setHeader("Content-Type", "application/json").send(text);
  } catch (err) {
    res.status(502).json({ error: err?.message || "Gemini proxy error" });
  }
}
