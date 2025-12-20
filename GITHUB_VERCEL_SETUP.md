# Git and GitHub Setup Guide

## Step 1: Initialize Git Repository

Run these commands in your terminal:

```powershell
# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Divya Yatra pilgrimage platform"
```

## Step 2: Create GitHub Repository

1. Go to [GitHub.com](https://github.com)
2. Click the **"+"** icon → **"New repository"**
3. Fill in details:
   - **Repository name**: `divya-yatra`
   - **Description**: "Pilgrimage tour & travel management platform for holy places"
   - **Visibility**: Private or Public (your choice)
   - **DO NOT** initialize with README, .gitignore, or license
4. Click **"Create repository"**

## Step 3: Connect Local to GitHub

Copy the commands from GitHub (they'll look like this):

```powershell
git remote add origin https://github.com/YOUR_USERNAME/divya-yatra.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Step 4: Verify Push

Check your GitHub repository page - you should see all your files!

## Step 5: Deploy to Vercel

### Method 1: Through Vercel Dashboard (Easiest)

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click **"Add New Project"**
4. Select your `divya-yatra` repository
5. Configure:

   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./`
   - **Build Command**: (leave default)
   - **Output Directory**: (leave default)

6. **Add Environment Variables**:
   Click "Environment Variables" and add:

   ```
   NEXT_PUBLIC_SUPABASE_URL = your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY = your_supabase_anon_key
   ```

7. Click **"Deploy"**
8. Wait 2-3 minutes for deployment

### Method 2: Using Vercel CLI

```powershell
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Follow prompts, then deploy to production
vercel --prod
```

## Step 6: Post-Deployment

1. **Get your URL**: Vercel will provide a URL like `https://divya-yatra.vercel.app`
2. **Test the site**: Visit the URL and verify everything works
3. **Update Supabase**: In Supabase Dashboard → Authentication → URL Configuration:
   - Add your Vercel URL to **Site URL**
   - Add to **Redirect URLs**: `https://your-url.vercel.app/auth/callback`

## Common Issues

### Build Fails

- Check build logs in Vercel dashboard
- Ensure no TypeScript errors: `npm run build` locally
- Verify all dependencies in package.json

### Environment Variables Not Working

- Ensure they're added in Vercel dashboard
- Redeploy after adding variables
- Check spelling and format

### Supabase Connection Error

- Verify environment variables are correct
- Ensure no extra spaces in values
- Check Supabase project is active

## Automatic Deployments

After initial setup, Vercel will automatically deploy:

- **Every push to main branch** → Production
- **Every pull request** → Preview deployment

## What to Tell Users

"Visit https://your-url.vercel.app to see the live site!"

---

Ready to deploy? Run the commands above!
