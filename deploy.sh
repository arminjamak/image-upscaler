#!/bin/bash

echo "🚀 Image Upscaler Deployment Script"
echo "===================================="
echo ""

# Check if repository exists on GitHub
echo "📝 Step 1: Create GitHub repository"
echo "Please create a repository at: https://github.com/new"
echo "Repository name: image-upscaler"
echo "Make it PUBLIC and DO NOT initialize with any files"
echo ""
read -p "Press Enter once you've created the repository..."

# Push to GitHub
echo ""
echo "📤 Step 2: Pushing to GitHub..."
git remote set-url origin https://github.com/arminjamak/image-upscaler.git 2>/dev/null || git remote add origin https://github.com/arminjamak/image-upscaler.git
git push -u origin main

if [ $? -eq 0 ]; then
    echo "✅ Successfully pushed to GitHub!"
else
    echo "❌ Failed to push to GitHub. Please check your credentials."
    exit 1
fi

# Netlify deployment
echo ""
echo "🌐 Step 3: Deploy to Netlify"
echo ""
echo "Option 1 - Netlify UI (Recommended):"
echo "  1. Go to https://app.netlify.com"
echo "  2. Click 'Add new site' → 'Import an existing project'"
echo "  3. Choose GitHub and select 'arminjamak/image-upscaler'"
echo "  4. Settings will be auto-detected from netlify.toml"
echo "  5. Click 'Deploy site'"
echo ""
echo "Option 2 - Netlify CLI:"
echo "  Run: netlify deploy --prod"
echo ""
echo "✅ Deployment setup complete!"
echo ""
echo "📚 For detailed instructions, see DEPLOYMENT.md"
