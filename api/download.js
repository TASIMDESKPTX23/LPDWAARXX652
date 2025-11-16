export default async function handler(req, res) {
  try {
    const { password } = req.query;

    // Validate password format (12 digits)
    if (!password || !/^\d{12}$/.test(password)) {
      return res.status(400).json({ 
        error: "Invalid password format. Please enter a 12-digit password." 
      });
    }

    // JSONBin.io configuration
    const apiKey = process.env.JSONBIN_API_KEY || "YOUR_JSONBIN_API_KEY";
    const binId = process.env.JSONBIN_BIN_ID || "YOUR_BIN_ID";

    // Fetch data from JSONBin
    const fetchBin = await fetch(`https://api.jsonbin.io/v3/b/${binId}/latest`, {
      headers: { "X-Master-Key": apiKey }
    });

    if (!fetchBin.ok) {
      return res.status(500).json({ error: "Failed to fetch data from storage" });
    }

    const binData = await fetchBin.json();

    // Find matching file by password
    const match = binData.record.files.find(f => f.password === password);
    
    if (!match) {
      return res.status(404).json({ error: "Invalid password. No file found." });
    }

    // Check expiration
    const now = new Date();
    const expiry = new Date(match.expires);

    if (expiry < now) {
      return res.status(403).json({ 
        error: "This download link has expired. Please contact the administrator." 
      });
    }

    // Return the download URL for redirection
    res.status(200).json({ 
      success: true, 
      url: match.url,
      fileName: match.fileName || "File",
      expiresAt: match.expires
    });

  } catch (error) {
    console.error("Download error:", error);
    res.status(500).json({ error: "An error occurred. Please try again." });
  }
}
