// Vercel Serverless Function — Health Check
export default function handler(req, res) {
  return res.status(200).json({
    ok: true,
    service: "MR. VAIDYA Backend API",
    tagline: "Get instant pre-report and problem before going to doctor",
    emergencyHelplineIndia: "108 / 112",
    timestamp: new Date().toISOString()
  });
}
