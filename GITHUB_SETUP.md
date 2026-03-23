# GitHub Setup Guide

This guide will help you push your ChildConnect project to GitHub.

## Step 1: Prepare Your Repository

### 1.1 Initialize Git (if not already done)
```bash
git init
```

### 1.2 Stage All Changes
```bash
# Add all files to staging
git add .

# Or add files individually
git add .
git add public/
git add src/
git add package.json
git add README.md
git add .gitignore
```

### 1.3 Commit Your Changes
```bash
git commit -m "Initial commit: ChildConnect - Missing Child Recovery Platform

- Complete React app with PWA support
- Supabase integration for backend
- WhatsApp sharing feature (English/Kannada)
- Responsive design optimized for mobile
- Offline support with service worker
- Case management dashboard
- Gallery and detail views
- Authentication system"
```

## Step 2: Create GitHub Repository

### Option A: Create via GitHub Website
1. Go to [GitHub.com](https://github.com)
2. Click the **+** icon in the top right
3. Select **New repository**
4. Repository name: `childconnect` (or your preferred name)
5. Description: "Missing Child Recovery Platform - PWA built with React"
6. **DO NOT** initialize with README, .gitignore, or license (we already have these)
7. Choose **Public** or **Private**
8. Click **Create repository**

### Option B: Create via GitHub CLI (if installed)
```bash
gh repo create childconnect --public --description "Missing Child Recovery Platform - PWA built with React"
```

## Step 3: Connect Local Repository to GitHub

### 3.1 Add Remote Repository
Replace `YOUR_USERNAME` with your GitHub username:

```bash
git remote add origin https://github.com/YOUR_USERNAME/childconnect.git
```

Or if using SSH:
```bash
git remote add origin git@github.com:YOUR_USERNAME/childconnect.git
```

### 3.2 Verify Remote
```bash
git remote -v
```
Should show:
```
origin  https://github.com/YOUR_USERNAME/childconnect.git (fetch)
origin  https://github.com/YOUR_USERNAME/childconnect.git (push)
```

## Step 4: Push to GitHub

### 4.1 Push to Main Branch
```bash
# First push
git push -u origin master

# Or if your default branch is 'main'
git branch -M main
git push -u origin main
```

### 4.2 If Push Fails (Authentication)
If you get authentication errors:
1. **Personal Access Token** (recommended):
   - Go to GitHub Settings > Developer settings > Personal access tokens > Tokens (classic)
   - Generate new token with `repo` scope
   - Use token as password when pushing

2. **SSH Key**:
   - Generate SSH key: `ssh-keygen -t ed25519 -C "your_email@example.com"`
   - Add to GitHub: Settings > SSH and GPG keys > New SSH key
   - Use SSH URL for remote

## Step 5: Set Up Repository Settings

### 5.1 Add Topics
Go to repository Settings > Topics and add:
- `react`
- `pwa`
- `supabase`
- `missing-children`
- `child-safety`
- `progressive-web-app`

### 5.2 Add Repository Description
Update the repository description on GitHub:
"Missing Child Recovery Platform - PWA built with React, Supabase, and Tailwind CSS. Helps communities find missing children with WhatsApp sharing and offline support."

### 5.3 Add GitHub Topics
In the repository page, click "Add topics" and add:
- `react`
- `pwa`
- `progressive-web-app`
- `supabase`
- `tailwindcss`
- `missing-children`
- `child-safety`

## Step 6: Optional - Add Badges

Add these badges to the top of your README.md (after the logo):

```markdown
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/react-19.2.0-blue.svg)
![Supabase](https://img.shields.io/badge/supabase-2.78.0-green.svg)
![PWA](https://img.shields.io/badge/PWA-enabled-purple.svg)
```

## Step 7: Continuous Deployment (Optional)

### Deploy to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Import your repository
4. Add environment variables:
   - `REACT_APP_SUPABASE_URL`
   - `REACT_APP_SUPABASE_ANON_KEY`
5. Deploy

### Deploy to Netlify
1. Go to [netlify.com](https://netlify.com)
2. Sign in with GitHub
3. New site from Git
4. Select your repository
5. Build command: `npm run build`
6. Publish directory: `build`
7. Add environment variables in Site settings

## Troubleshooting

### Issue: "Authentication failed"
**Solution**: Use Personal Access Token instead of password

### Issue: "Remote origin already exists"
**Solution**: 
```bash
git remote remove origin
git remote add origin YOUR_NEW_URL
```

### Issue: "Updates were rejected"
**Solution**: 
```bash
git pull origin master --allow-unrelated-histories
git push origin master
```

### Issue: Large file errors
**Solution**: Ensure `.gitignore` includes:
- `node_modules/`
- `build/`
- `.env`

## Next Steps

1. ✅ Code is on GitHub
2. ✅ README is comprehensive
3. ✅ .gitignore is configured
4. 🔄 Set up CI/CD (optional)
5. 🔄 Add license file (optional)
6. 🔄 Enable GitHub Pages (optional)
7. 🔄 Set up issue templates (optional)

## Useful Git Commands

```bash
# Check status
git status

# View commit history
git log --oneline

# Create and switch to new branch
git checkout -b feature/new-feature

# Push new branch
git push -u origin feature/new-feature

# View remote
git remote -v

# Update remote URL
git remote set-url origin NEW_URL
```

---

**Your repository is now ready on GitHub! 🎉**

