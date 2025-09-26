export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).send("Only POST allowed");

  const { code, url, expires } = req.body;
  const apiKey = "YOUR_JSONBIN_API_KEY";
  const binId = "YOUR_BIN_ID";

  const fetchBin = await fetch(`https://api.jsonbin.io/v3/b/${binId}/latest`, {
    headers: { "X-Master-Key": apiKey }
  });
  const binData = await fetchBin.json();

  binData.record.files.push({ code, url, expires });

  await fetch(`https://api.jsonbin.io/v3/b/${binId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "X-Master-Key": apiKey
    },
    body: JSON.stringify(binData.record)
  });

  res.status(200).json({ success: true });
}

