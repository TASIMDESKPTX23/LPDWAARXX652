export default async function handler(req, res) {
  try {
    if (req.method !== "POST") {
      return res.status(405).json({ error: "Only POST method allowed" });
    }

    const { password, url, fileName, adminPassword } = req.body;

    // Validate admin password (you should set this in environment variables)
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";
    if (adminPassword !== ADMIN_PASSWORD) {
      return res.status(401).json({ error: "Invalid admin password" });
    }

    // Validate password format (12 digits)
    if (!password || !/^\d{12}$/.test(password)) {
      return res.status(400).json({ 
        error: "Password must be exactly 12 digits" 
      });
    }

    // Validate URL
    if (!url || !url.startsWith("http")) {
      return res.status(400).json({ 
        error: "Please provide a valid URL" 
      });
    }

    // Calculate expiration date (7 days from now)
    const now = new Date();
    const expirationDate = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

    // JSONBin.io configuration
    const apiKey = process.env.JSONBIN_API_KEY || "YOUR_JSONBIN_API_KEY";
    const binId = process.env.JSONBIN_BIN_ID || "YOUR_BIN_ID";

    // Fetch existing data
    const fetchBin = await fetch(`https://api.jsonbin.io/v3/b/${binId}/latest`, {
      headers: { "X-Master-Key": apiKey }
    });

    let binData;
    if (fetchBin.ok) {
      binData = await fetchBin.json();
      if (!binData.record.files) {
        binData.record.files = [];
      }
    } else {
      // Initialize if bin doesn't exist
      binData = { record: { files: [] } };
    }

    // Check if password already exists
    const existingFile = binData.record.files.find(f => f.password === password);
    if (existingFile) {
      return res.status(409).json({ 
        error: "This password is already in use. Please choose a different one." 
      });
    }

    // Add new file entry
    const newFile = {
      password,
      url,
      fileName: fileName || "File",
      createdAt: now.toISOString(),
      expires: expirationDate.toISOString()
    };

    binData.record.files.push(newFile);

    // Update JSONBin
    const updateResponse = await fetch(`https://api.jsonbin.io/v3/b/${binId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "X-Master-Key": apiKey
      },
      body: JSON.stringify(binData.record)
    });

    if (!updateResponse.ok) {
      return res.status(500).json({ error: "Failed to save data" });
    }

    res.status(200).json({ 
      success: true, 
      message: "File uploaded successfully",
      password,
      expiresAt: expirationDate.toISOString()
    });

  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ error: "An error occurred. Please try again." });
  }
}
