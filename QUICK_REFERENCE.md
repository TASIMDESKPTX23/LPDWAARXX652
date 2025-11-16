# 🚀 Quick Reference Card

## 📋 Essential URLs

| Page | URL | Purpose |
|------|-----|---------|
| **Download** | `/` or `/download.html` | Users enter password to download |
| **Admin** | `/admin` or `/upload.html` | Upload and manage files |

---

## 🔑 Environment Variables

```env
JSONBIN_API_KEY=your_api_key_here
JSONBIN_BIN_ID=your_bin_id_here
ADMIN_PASSWORD=your_admin_password_here
```

**Where to set**:
- Local: `.env` file
- Vercel: Project Settings → Environment Variables

---

## 📝 API Endpoints

### GET `/api/download?password={12-digit-password}`
**Purpose**: Validate password and get file URL

**Success Response**:
```json
{
  "success": true,
  "url": "https://mega.nz/...",
  "fileName": "Document.pdf",
  "expiresAt": "2025-11-23T01:49:56.000Z"
}
```

**Error Response**:
```json
{
  "error": "Invalid password. No file found."
}
```

---

### POST `/api/upload`
**Purpose**: Upload new file with password

**Request Body**:
```json
{
  "fileName": "My Document",
  "url": "https://mega.nz/...",
  "password": "123456789012",
  "adminPassword": "your_admin_password"
}
```

**Success Response**:
```json
{
  "success": true,
  "message": "File uploaded successfully",
  "password": "123456789012",
  "expiresAt": "2025-11-23T01:49:56.000Z"
}
```

---

## 🎯 Common Tasks

### Deploy to Vercel
```bash
vercel
```

### Deploy to Production
```bash
vercel --prod
```

### Test API Logic
```bash
node test-api.js
```

### View Logs
```bash
vercel logs
```

---

## 🔧 Configuration Changes

### Change Expiration Time
**File**: `api/upload.js` (line 32)
```javascript
// Change 7 to desired days
const expirationDate = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
```

### Change Password Length
**Files**: `api/download.js` and `api/upload.js`
```javascript
// Change 12 to desired length
if (!password || !/^\d{12}$/.test(password)) {
```

### Change Colors
**Files**: `public/download.html` and `public/upload.html`
- Download: `from-blue-500 to-indigo-600`
- Admin: `from-purple-500 to-pink-600`

---

## 🐛 Troubleshooting

| Error | Solution |
|-------|----------|
| "Failed to fetch data" | Check JSONBIN_API_KEY and JSONBIN_BIN_ID |
| "Invalid admin password" | Verify ADMIN_PASSWORD in Vercel |
| "Code expired" | File uploaded >7 days ago, re-upload |
| Files not redirecting | Check cloud service link is valid |

---

## 📊 JSONBin Data Structure

```json
{
  "files": [
    {
      "password": "123456789012",
      "url": "https://mega.nz/file/abc123",
      "fileName": "Document.pdf",
      "createdAt": "2025-11-16T01:49:56.000Z",
      "expires": "2025-11-23T01:49:56.000Z"
    }
  ]
}
```

---

## ☁️ Cloud Service Links

| Service | How to Get Link |
|---------|----------------|
| **Mega** | Right-click → "Get link" |
| **MediaFire** | Click "Share" → Copy link |
| **Google Drive** | Right-click → "Get link" → "Anyone with link" |
| **Dropbox** | Share → Copy link |
| **OneDrive** | Share → Copy link |

---

## 🎨 UI Components

### Download Page
- Lock icon
- Password input (12 digits, numbers only)
- Character counter
- Submit button with loading state
- Error/success messages

### Admin Page
- Upload icon
- Admin password input
- File name input
- Cloud URL input
- Password input with generator
- Submit button with loading state
- Error/success messages

---

## 📈 Limits (Free Tier)

| Service | Limit |
|---------|-------|
| **Vercel Bandwidth** | 100 GB/month |
| **Vercel Requests** | Unlimited |
| **JSONBin Requests** | 10,000/month |
| **JSONBin Storage** | 100 KB/bin |
| **File Size** | Unlimited (on cloud) |

---

## ✅ Pre-Deployment Checklist

- [ ] JSONBin account created
- [ ] Bin created with `{"files": []}`
- [ ] API Key copied
- [ ] Bin ID copied
- [ ] `.env` file created
- [ ] Environment variables set
- [ ] Test script run successfully
- [ ] Vercel CLI installed
- [ ] Ready to deploy!

---

## 🚀 Deployment Steps

1. `vercel` - Deploy to preview
2. Add environment variables in Vercel Dashboard
3. `vercel --prod` - Deploy to production
4. Test upload at `/admin`
5. Test download at `/`
6. Share with users!

---

## 📞 Quick Help

**Setup Issues**: Read `SETUP_GUIDE.md`
**Feature Details**: Read `FEATURES.md`
**Full Documentation**: Read `README.md`
**Project Overview**: Read `PROJECT_SUMMARY.md`

---

## 🎯 User Flow Summary

### Upload (Admin)
```
/admin → Auth → Fill Form → Generate Password → Submit → Share Password
```

### Download (User)
```
/ → Enter Password → Validate → Redirect → Download
```

---

## 🔒 Security Checklist

- ✅ 12-digit passwords
- ✅ Admin authentication
- ✅ 7-day expiration
- ✅ Input validation
- ✅ No file storage on server
- ✅ HTTPS encryption
- ✅ Environment variables for secrets

---

## 💡 Pro Tips

1. **Test cloud links** before uploading
2. **Use password generator** for security
3. **Keep track of passwords** in secure location
4. **Monitor expiration dates** (7 days)
5. **Check Vercel logs** for debugging
6. **Backup JSONBin data** regularly

---

**Need more help?** Check the full documentation files!

📚 **Documentation**:
- `README.md` - Complete guide
- `SETUP_GUIDE.md` - Setup instructions
- `FEATURES.md` - Feature details
- `PROJECT_SUMMARY.md` - Overview

🧪 **Testing**:
- `test-api.js` - Run API tests

⚙️ **Configuration**:
- `.env.example` - Environment template
- `vercel.json` - Vercel config
- `package.json` - Node config

---

**Happy file sharing! 🎉**
