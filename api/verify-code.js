// Vercel serverless function: checks a Corte Pro access code.
// Valid codes live ONLY in the Vercel environment variable CP_ACCESS_CODES
// (comma-separated), never in the app's public code.
export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const code = String((req.query && req.query.code) || "").trim().toUpperCase();
  const codes = String(process.env.CP_ACCESS_CODES || "")
    .split(",")
    .map((c) => c.trim().toUpperCase())
    .filter(Boolean);
  if (codes.length === 0) {
    // Not configured yet — don't lock anyone out
    return res.status(503).json({ valid: null, error: "not_configured" });
  }
  // Small delay slows down anyone trying to guess codes
  setTimeout(() => res.status(200).json({ valid: code.length > 0 && codes.includes(code) }), 400);
}
