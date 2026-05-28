// Vercel serverless function — proxies shas.org PDF to avoid CORS
export default async function handler(req, res) {
  const { masechta, daf, amud } = req.query;

  if (!masechta || !daf) {
    return res.status(400).json({ error: "Missing params" });
  }

  const url = `https://www.shas.org/daf-pdf/api/?masechta=${masechta}&daf=${daf}&amud=${amud || "a"}`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`shas.org returned ${response.status}`);

    const buffer = await response.arrayBuffer();
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Cache-Control", "public, max-age=86400"); // cache 24h
    res.send(Buffer.from(buffer));
  } catch (err) {
    res.status(502).json({ error: "Failed to fetch PDF", detail: err.message });
  }
}
