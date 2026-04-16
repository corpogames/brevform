module.exports = async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).end();

  try {
    const response = await fetch(
      "https://api.brevo.com/v3/contacts/lists?limit=50&offset=0",
      {
        headers: {
          "api-key": process.env.BREVO_API_KEY,
          "Accept": "application/json",
        },
      }
    );
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
