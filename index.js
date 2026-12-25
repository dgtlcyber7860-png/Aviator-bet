// Vercel serverless backend. Set the environment variables listed in README.md.
const PAYMENT_API_URL = process.env.PAYMENT_API_URL || "https://fampai.online/api/create";
const PAYMENT_API_KEY = process.env.PAYMENT_API_KEY;

module.exports = async (req, res) => {
  // Basic same-origin CORS policy; browser requests should come from this deployment.
  res.setHeader("Cache-Control", "no-store");

  const path = (req.url || "").split("?")[0];

  if (path === "/api/create-payment") {
    if (req.method !== "GET") {
      res.setHeader("Allow", "GET");
      return res.status(405).json({ success: false, message: "Method not allowed" });
    }
    const amount = Number(req.query && req.query.amount);
    if (!Number.isFinite(amount) || amount <= 0 || amount > 100000) {
      return res.status(400).json({ success: false, message: "Invalid payment amount" });
    }
    if (!PAYMENT_API_KEY) {
      return res.status(500).json({ success: false, message: "Payment service is not configured" });
    }
    try {
      const upstream = new URL(PAYMENT_API_URL);
      upstream.searchParams.set("amount", String(amount));
      upstream.searchParams.set("api_key", PAYMENT_API_KEY);
      const response = await fetch(upstream.toString(), { method: "GET" });
      const body = await response.text();
      let data;
      try { data = JSON.parse(body); } catch (_) { data = { message: body }; }
      return res.status(response.status).json(data);
    } catch (error) {
      return res.status(502).json({ success: false, message: "Payment provider request failed" });
    }
  }


  return res.status(404).json({ success: false, message: "Not found" });
};
