# 🚀 Quick Setup Guide

Follow these steps to get your password-protected file download website up and running in minutes!

## Step 1: Create JSONBin.io Account (2 minutes)

1. Go to [https://jsonbin.io](https://jsonbin.io)
2. Click "Sign Up" (it's free!)
3. Verify your email
4. Log in to your dashboard

## Step 2: Create a Bin (1 minute)

1. Click "Create Bin" button
2. Replace the default content with:
   ```json
   {
     "files": []
   }
   ```
3. Click "Create"
4. **Copy the Bin ID** from the URL (looks like: `6xxxxxxxxxxxxxxxxxxxxx`)
5. Go to "Account" → "API Keys"
6. **Copy your Master Key** (starts with `$2b$10$...`)

## Step 3: Set Up Environment Variables (1 minute)

Create a `.env` file in the project root:

```env
JSONBIN_API_KEY=$2b$10$your_actual_api_key_here
JSONBIN_BIN_ID=6xxxxxxxxxxxxxxxxxxxxx
ADMIN_PASSWORD=YourSecurePassword123
```

Replace with your actual values!

## Step 4: Deploy to Vercel (3 minutes)

### Option A: Using Vercel CLI (Recommended)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Follow the prompts:
   - Link to existing project? → No (first time)
   - Project name? → (choose a name)
   - Directory? → `./` (press Enter)

4. Add environment variables in Vercel Dashboard:
   - Go to your project → Settings → Environment Variables
   - Add all three variables from your `.env` file

5. Redeploy:
   ```bash
   vercel --prod
   ```

### Option B: Using Vercel Dashboard

1. Go to [https://vercel.com](https://vercel.com)
2. Click "Add New" → "Project"
3. Import your Git repository (or upload files)
4. Add environment variables:
   - `JSONBIN_API_KEY`
   - `JSONBIN_BIN_ID`
   - `ADMIN_PASSWORD`
5. Click "Deploy"

## Step 5: Test Your Website (2 minutes)

### Test Upload (Admin)

1. Visit `https://your-project.vercel.app/admin`
2. Enter your admin password
3. Fill in the form:
   - **File Name**: Test Document
   - **URL**: https://mega.nz/your-test-file
   - **Password**: Click "Generate" or enter 12 digits
4. Click "Upload File"
5. **Copy the password** shown in the success message

### Test Download (User)

1. Visit `https://your-project.vercel.app`
2. Enter the 12-digit password
3. Click "Access File"
4. You should be redirected to your cloud service link!

## 🎉 You're Done!

Your password-protected file download website is now live!

## 📋 Quick Reference

### URLs
- **Download Page**: `https://your-project.vercel.app/`
- **Admin Panel**: `https://your-project.vercel.app/admin`

### Important Notes
- Files expire automatically after 7 days
- Each password must be unique (12 digits)
- Passwords are numeric only (0-9)
- Admin password is required for uploads

## 🔧 Common Issues

### "Failed to fetch data from storage"
- Check your `JSONBIN_API_KEY` is correct
- Verify your `JSONBIN_BIN_ID` is correct
- Make sure the bin exists in your JSONBin account

### "Invalid admin password"
- Check the `ADMIN_PASSWORD` environment variable in Vercel
- Make sure there are no extra spaces
- Redeploy after changing environment variables

### Files not redirecting
- Ensure you're using direct download links from cloud services
- Test the cloud service link directly in your browser first
- Some services require specific link formats

## 🌐 Supported Cloud Services

Get direct download links from:

- **Mega.nz**: Right-click file → "Get link"
- **MediaFire**: Click "Share" → Copy link
- **Google Drive**: Right-click → "Get link" → Set to "Anyone with the link"
- **Dropbox**: Share → Copy link
- **OneDrive**: Share → Copy link

## 💡 Tips

1. **Generate Strong Passwords**: Use the "Generate" button in the admin panel
2. **Keep Track**: Save passwords in a secure location
3. **Test Links**: Always test cloud service links before uploading
4. **Monitor Expiration**: Files expire after 7 days - plan accordingly
5. **Backup**: Keep a backup of your JSONBin data

## 📞 Need Help?

Check the main README.md for detailed documentation and troubleshooting.

---

Happy file sharing! 🎊
