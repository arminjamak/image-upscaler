# Deployment Guide

## Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `image-upscaler`
3. Description: "Browser-based AI image upscaler with Lanczos2 interpolation"
4. Set to **Public**
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

## Step 2: Push to GitHub

Run these commands in the terminal:

```bash
cd "/Users/arminjamak/image upscaler"
git remote set-url origin https://github.com/arminjamak/image-upscaler.git
git push -u origin main
```

## Step 3: Deploy to Netlify

### Option A: Using Netlify UI (Recommended)

1. Go to https://app.netlify.com
2. Click "Add new site" → "Import an existing project"
3. Choose "Deploy with GitHub"
4. Authorize Netlify to access your GitHub account
5. Select the `arminjamak/image-upscaler` repository
6. Netlify will auto-detect the settings from `netlify.toml`:
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `frontend/dist`
7. Click "Deploy site"

### Option B: Using Netlify CLI

```bash
# Install Netlify CLI (if not already installed)
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy from the project root
cd "/Users/arminjamak/image upscaler"
netlify deploy --prod
```

## Step 4: Configure Custom Domain (Optional)

1. In Netlify dashboard, go to "Domain settings"
2. Click "Add custom domain"
3. Enter your domain (e.g., `upscaler.yourdomain.com`)
4. Follow DNS configuration instructions
5. Enable HTTPS (automatic with Netlify)

## Project Structure

```
image-upscaler/
├── frontend/              # React application
│   ├── src/
│   │   ├── utils/
│   │   │   └── imageUpscaler.ts  # Core upscaling logic
│   │   ├── polymet/
│   │   │   ├── components/       # UI components
│   │   │   ├── pages/            # Page components
│   │   │   └── data/             # Data & types
│   │   └── App.tsx
│   ├── package.json
│   └── vite.config.ts
├── netlify.toml           # Netlify configuration
├── .gitignore
└── README.md
```

## Environment Variables

No environment variables are required - the app runs 100% client-side!

## Build Settings (Already in netlify.toml)

- **Base directory**: `frontend`
- **Build command**: `npm run build`
- **Publish directory**: `frontend/dist`
- **Node version**: 18

## Features

✅ 100% client-side processing (no server costs)
✅ Upscale to 4K, 8K, or 16K resolution
✅ Lanczos2 resampling for high quality
✅ Batch processing support
✅ Maintains aspect ratio
✅ Chunked processing (no browser crashes)
✅ Real-time progress tracking

## Troubleshooting

### Build fails on Netlify

- Check that Node version is 18 or higher
- Ensure all dependencies are in `package.json`
- Check build logs for specific errors

### Site loads but features don't work

- Check browser console for errors
- Ensure JavaScript is enabled
- Try clearing browser cache

### Images fail to upscale

- Check image file size (max 50MB)
- Ensure supported format (JPEG, PNG, WebP)
- Try with a smaller image first

## Performance Notes

- **4K**: ~2-3 minutes per image
- **8K**: ~5-7 minutes per image  
- **16K**: ~10-15 minutes per image

Processing time depends on:
- Original image size
- Target resolution
- Device CPU performance
- Available RAM

## Browser Compatibility

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ⚠️ Mobile browsers (may crash on large images)

## Support

For issues or questions:
- GitHub Issues: https://github.com/arminjamak/image-upscaler/issues
- Check README.md for detailed documentation
