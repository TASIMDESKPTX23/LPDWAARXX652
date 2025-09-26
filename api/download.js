export default async function handler(req, res) {
  const { code } = req.query;
  const apiKey = "YOUR_JSONBIN_API_KEY";
  const binId = "YOUR_BIN_ID";

  const fetchBin = await fetch(`https://api.jsonbin.io/v3/b/${binId}/latest`, {
    headers: { "X-Master-Key": apiKey }
  });
  const binData = await fetchBin.json();

  const match = binData.record.files.find(f => f.code === code);
  if (!match) return res.status(404).send("Invalid code");

  const nowIST = new Date(Date.now() + 5.5 * 60 * 60 * 1000);
  const expiry = new Date(match.expires);

  if (match.expires && nowIST > expiry) {
    return res.status(403).send("Code expired");
  }

  res.redirect(match.url);
}
