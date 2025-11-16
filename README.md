# 🔐 Password-Protected File Download Website

A secure, modern web application for sharing files with password protection and automatic 7-day expiration. Files are hosted on free cloud services (Mega, MediaFire, Google Drive, etc.) and accessed via password-protected links.

## ✨ Features

- **🔒 12-Digit Password Protection**: Each file is protected with a unique 12-digit password
- **⏰ Auto-Expiration**: Files automatically expire 7 days after upload
- **☁️ Cloud Service Integration**: Supports Mega, MediaFire, Google Drive, Dropbox, OneDrive, and more
- **👨‍💼 Admin Panel**: Easy-to-use interface for uploading and managing files
- **🎨 Modern UI**: Beautiful, responsive design with Tailwind CSS
- **⚡ Fast & Secure**: Built on Vercel serverless functions
- **📱 Mobile Friendly**: Works perfectly on all devices

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- A [Vercel](https://vercel.com) account (free)
- A [JSONBin.io](https://jsonbin.io) account (free)

### Setup Instructions

1. **Clone or Download this repository**

2. **Set up JSONBin.io**:
   - Go to [jsonbin.io](https://jsonbin.io) and create a free account
   - Create a new bin with this initial content:
     ```json
     {
       "files": []
     }
     ```
   - Copy your API Key (from Account Settings)
   - Copy your Bin ID (from the bin URL)

3. **Configure Environment Variables**:
   
   Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your credentials:
   ```env
   JSONBIN_API_KEY=your_actual_api_key
   JSONBIN_BIN_ID=your_actual_bin_id
   ADMIN_PASSWORD=your_secure_password
   ```

4. **Install Vercel CLI** (if not already installed):
   ```bash
   npm install -g vercel
   ```

5. **Deploy to Vercel**:
   ```bash
   vercel
   ```
   
   Follow the prompts:
   - Link to existing project or create new one
   - Set up environment variables when prompted
   - Deploy!

6. **Add Environment Variables to Vercel**:
   - Go to your project on Vercel Dashboard
   - Navigate to Settings → Environment Variables
   - Add the three variables from your `.env` file:
     - `JSONBIN_API_KEY`
     - `JSONBIN_BIN_ID`
     - `ADMIN_PASSWORD`

## 📖 Usage

### For Users (Downloading Files)

1. Visit your deployed website (e.g., `https://your-project.vercel.app`)
2. Enter the 12-digit password provided to you
3. Click "Access File"
4. You'll be redirected to the cloud service to download your file

### For Admins (Uploading Files)

1. Visit the admin panel at `/admin` (e.g., `https://your-project.vercel.app/admin`)
2. Enter your admin password
3. Fill in the form:
   - **File Name**: A descriptive name for the file
   - **Cloud Service URL**: The direct download link from Mega, MediaFire, etc.
   - **Password**: Enter a 12-digit password or click generate
4. Click "Upload File"
5. Share the password with your intended recipient

**Note**: Files automatically expire 7 days after upload.

## 🌐 Supported Cloud Services

This application works with any cloud service that provides direct download links:

- ☁️ **Mega.nz**
- 📁 **MediaFire**
- 🔷 **Google Drive** (with proper sharing settings)
- 📦 **Dropbox**
- 📘 **OneDrive**
- 🗂️ **WeTransfer**
- And many more!

### How to Get Cloud Service Links

#### Mega.nz
1. Upload your file to Mega
2. Right-click the file → "Get link"
3. Copy the link

#### MediaFire
1. Upload your file to MediaFire
2. Click "Share" → "Copy link"
3. Use the direct download link

#### Google Drive
1. Upload your file to Google Drive
2. Right-click → "Get link"
3. Set permissions to "Anyone with the link"
4. Copy the link

## 🏗️ Project Structure

```
/vercel/sandbox/
├── api/
│   ├── download.js      # Handles password validation and file access
│   └── upload.js        # Handles file uploads and password creation
├── public/
│   ├── download.html    # User-facing download page
│   └── upload.html      # Admin upload interface
├── .env.example         # Environment variables template
├── package.json         # Project configuration
├── vercel.json          # Vercel deployment configuration
└── README.md           # This file
```

## 🔧 API Endpoints

### GET `/api/download?password={12-digit-password}`

Validates password and returns file URL.

**Response (Success)**:
```json
{
  "success": true,
  "url": "https://mega.nz/...",
  "fileName": "Document.pdf",
  "expiresAt": "2025-11-23T12:00:00.000Z"
}
```

**Response (Error)**:
```json
{
  "error": "Invalid password. No file found."
}
```

### POST `/api/upload`

Creates a new password-protected file entry.

**Request Body**:
```json
{
  "fileName": "My Document",
  "url": "https://mega.nz/...",
  "password": "123456789012",
  "adminPassword": "your_admin_password"
}
```

**Response (Success)**:
```json
{
  "success": true,
  "message": "File uploaded successfully",
  "password": "123456789012",
  "expiresAt": "2025-11-23T12:00:00.000Z"
}
```

## 🔒 Security Features

- ✅ 12-digit numeric passwords only
- ✅ Admin authentication required for uploads
- ✅ Automatic expiration after 7 days
- ✅ No file storage on server (uses cloud services)
- ✅ Password uniqueness validation
- ✅ Input sanitization and validation
- ✅ HTTPS encryption (via Vercel)

## 🎨 Customization

### Change Expiration Time

Edit `api/upload.js`, line 32:
```javascript
// Change 7 to your desired number of days
const expirationDate = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
```

### Change Password Length

Edit both `api/download.js` and `api/upload.js`:
```javascript
// Change 12 to your desired length
if (!password || !/^\d{12}$/.test(password)) {
```

Also update the HTML files to match the new length.

### Customize Colors

The UI uses Tailwind CSS. Edit the gradient colors in the HTML files:
- `from-blue-500 to-indigo-600` (Download page)
- `from-purple-500 to-pink-600` (Upload page)

## 🐛 Troubleshooting

### "Failed to fetch data from storage"
- Check your `JSONBIN_API_KEY` is correct
- Verify your `JSONBIN_BIN_ID` is correct
- Ensure the bin exists and is accessible

### "Invalid admin password"
- Verify `ADMIN_PASSWORD` environment variable is set correctly in Vercel
- Make sure you're using the same password in the upload form

### "This download link has expired"
- The file was uploaded more than 7 days ago
- Contact the admin to re-upload the file

### Files not redirecting
- Ensure the cloud service URL is a direct download link
- Check that the cloud service link hasn't expired
- Verify the link is publicly accessible

## 📝 License

MIT License - Feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

## 📧 Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

Made with ❤️ for secure file sharing
