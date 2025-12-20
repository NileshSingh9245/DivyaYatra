# Deployment Guide - Divya Yatra

Complete step-by-step guide to deploy Divya Yatra to production.

## Overview

This guide covers:

1. Supabase setup and configuration
2. Database deployment
3. Frontend deployment to Vercel
4. Post-deployment configuration
5. Testing and verification

---

## Part 1: Supabase Setup

### Step 1: Create Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Click "Start your project"
3. Sign up or login
4. Click "New Project"
5. Fill in details:

   - **Name**: divya-yatra (or your choice)
   - **Database Password**: Generate a strong password (SAVE THIS!)
   - **Region**: Choose closest to your users (e.g., Southeast Asia for India)
   - **Pricing Plan**: Free

6. Click "Create new project"
7. Wait 2-3 minutes for project to initialize

### Step 2: Get API Credentials

1. In your Supabase project dashboard
2. Click Settings (gear icon) → API
3. Copy these values:

   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon/public key**: `eyJhbGc...` (long string)

4. **SAVE THESE** - You'll need them later

### Step 3: Execute Database Schema

1. In Supabase Dashboard, go to **SQL Editor**
2. Open `DATABASE_SCHEMA.md` from the project
3. Copy Section 1 (UUID Extension)
4. Paste in SQL Editor
5. Click **RUN**
6. Repeat for ALL sections (1-11) in order

**Important**: Execute each section separately, don't paste everything at once.

### Step 4: Verify Database Tables

1. Go to **Table Editor** in Supabase
2. You should see these tables:

   - profiles
   - site_settings
   - trips
   - itinerary
   - pickup_points
   - bookings
   - messages

3. Click each table to verify structure

### Step 5: Create Storage Buckets

Already done via SQL in schema, verify:

1. Go to **Storage** in Supabase
2. Check buckets exist:
   - payment-proofs
   - trip-images
   - site-assets
   - avatars

---

## Part 2: Frontend Deployment

### Step 1: Prepare Code

1. Ensure all code is committed to Git:

```bash
git add .
git commit -m "Ready for deployment"
```

2. Push to GitHub:

```bash
git push origin main
```

### Step 2: Deploy to Vercel

#### Option A: Using Vercel CLI

1. Install Vercel CLI:

```bash
npm i -g vercel
```

2. Login:

```bash
vercel login
```

3. Deploy:

```bash
vercel
```

4. Follow prompts:

   - Link to existing project? **N**
   - Project name: **divya-yatra**
   - Directory: **./ ** (current directory)
   - Override settings? **N**

5. Add environment variables:

```bash
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
```

6. Deploy to production:

```bash
vercel --prod
```

#### Option B: Using Vercel Dashboard

1. Go to [https://vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure:

   - **Framework Preset**: Next.js
   - **Root Directory**: ./
   - **Build Command**: (leave default)
   - **Output Directory**: (leave default)

5. Add Environment Variables:

   - Click "Environment Variables"
   - Add:

     ```
     Name: NEXT_PUBLIC_SUPABASE_URL
     Value: https://xxxxx.supabase.co

     Name: NEXT_PUBLIC_SUPABASE_ANON_KEY
     Value: eyJhbGc...
     ```

6. Click "Deploy"
7. Wait 2-5 minutes for build

### Step 3: Get Your URL

After deployment:

- Vercel provides a URL: `https://divya-yatra.vercel.app`
- Or your custom domain if configured

---

## Part 3: Post-Deployment Setup

### Step 1: Create Admin User

1. Visit your deployed site
2. Click "Register"
3. Create account with your email
4. Go to Supabase SQL Editor
5. Run:

```sql
UPDATE profiles
SET role = 'admin'
WHERE id = (
  SELECT id FROM auth.users
  WHERE email = 'your-actual-email@example.com'
);
```

6. Logout and login again
7. You should now see "Admin Dashboard"

### Step 2: Configure Site Settings

1. Login as admin
2. Go to Admin Dashboard → Website Manager
3. Update:

   - Hero title and subtitle
   - About content
   - Contact information
   - SEO title and description

4. Save changes

### Step 3: Upload Payment QR Code

1. Go to Admin Dashboard → Payment Manager
2. Upload your UPI payment QR code
3. Add payment instructions
4. Save

### Step 4: Create First Trip

1. Go to Admin Dashboard → Trip Manager
2. Click "Create Trip"
3. Fill in sample trip details:

   - Title: "Test Pilgrimage"
   - Place: "Test Location"
   - Dates: Next month
   - Price: 10000
   - Seats: 10

4. Create the trip
5. Verify it appears on homepage

---

## Part 4: Testing

### Test Public Site

- [ ] Homepage loads correctly
- [ ] Navigation works
- [ ] Trips page shows your test trip
- [ ] Trip details page displays
- [ ] About page renders
- [ ] Contact page shows info
- [ ] All pages are mobile responsive

### Test Authentication

- [ ] Register new test user
- [ ] Login works
- [ ] Logout works
- [ ] User dashboard accessible
- [ ] Redirects work for protected routes

### Test Booking Flow

1. Login as regular user (not admin)
2. Go to Trips → Select a trip
3. Click "Book Now"
4. Fill booking form
5. Upload fake payment screenshot
6. Submit booking
7. Verify shows "Pending" in user dashboard

### Test Admin Functions

1. Login as admin
2. Go to Booking Manager
3. Find test booking
4. View details
5. Approve booking
6. Verify:
   - Seats deducted
   - Status changed to approved
   - User can see in their dashboard

---

## Part 5: Production Readiness

### Security Checklist

- [ ] Environment variables set in Vercel
- [ ] Supabase RLS policies active
- [ ] Storage bucket policies configured
- [ ] Admin account secured with strong password
- [ ] API keys not exposed in client code

### Performance Checklist

- [ ] Images optimized (<500KB each)
- [ ] Database indexes created (from schema)
- [ ] Realtime enabled for messages
- [ ] Caching configured

### Content Checklist

- [ ] All placeholder text replaced
- [ ] Real contact information added
- [ ] Payment QR code uploaded
- [ ] At least one real trip created
- [ ] SEO metadata configured
- [ ] Favicon added

---

## Part 6: Custom Domain (Optional)

### Adding Custom Domain to Vercel

1. Buy domain from any provider (GoDaddy, Namecheap, etc.)
2. In Vercel Dashboard:

   - Go to your project
   - Settings → Domains
   - Add your domain: `divyayatra.com`

3. Add DNS records (from your domain provider):

   ```
   Type: A
   Name: @
   Value: 76.76.21.21

   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

4. Wait 24-48 hours for DNS propagation
5. Vercel auto-configures SSL certificate

---

## Troubleshooting

### Build Fails on Vercel

**Check**:

- All dependencies in package.json
- No TypeScript errors
- Environment variables set
- Build logs for specific error

**Fix**:

```bash
# Run build locally first
npm run build

# Fix any errors
# Commit and push
git push origin main
```

### Database Connection Error

**Check**:

- Supabase URL correct
- Anon key correct
- No extra spaces in env variables
- Supabase project is active

**Fix**:

- Verify credentials in Vercel settings
- Re-deploy after updating

### Admin Access Not Working

**Check**:

- SQL to update role ran successfully
- Used correct email
- Cleared browser cache

**Fix**:

```sql
-- Check current role
SELECT * FROM profiles WHERE email = 'your@email.com';

-- Update if needed
UPDATE profiles SET role = 'admin' WHERE email = 'your@email.com';
```

### Images Not Loading

**Check**:

- Images uploaded to Supabase Storage
- Bucket is public
- URLs correct

**Fix**:

- Re-upload images
- Check bucket policies
- Use correct public URLs

---

## Monitoring & Maintenance

### Daily Checks

1. Visit site to ensure it's up
2. Check pending bookings
3. Monitor Supabase dashboard for errors

### Weekly Tasks

1. Review analytics (if configured)
2. Check database size (free tier limit)
3. Backup important data
4. Test critical user flows

### Monthly Tasks

1. Update dependencies:

```bash
npm update
npm audit fix
```

2. Review and archive old trips
3. Clean up old payment proofs
4. Review user feedback

---

## Scaling Considerations

### When to Upgrade

**Free Tier Limits**:

- Supabase: 500MB database, 1GB storage
- Vercel: 100GB bandwidth

**Signs you need to upgrade**:

- Database approaching 400MB
- Consistent high traffic
- Need more file storage
- Want faster builds

### Upgrade Path

1. Supabase Pro ($25/month):

   - 8GB database
   - 100GB storage
   - Better performance

2. Vercel Pro ($20/month):
   - Unlimited bandwidth
   - More builds
   - Analytics included

---

## Support

### Getting Help

1. Check error logs:

   - Vercel: Function logs
   - Supabase: Logs & API sections

2. Common issues documented in README
3. Review this guide again
4. Check official documentation:
   - [Next.js Docs](https://nextjs.org/docs)
   - [Supabase Docs](https://supabase.com/docs)
   - [Vercel Docs](https://vercel.com/docs)

---

## Backup Strategy

### Regular Backups

**Database**:

1. Supabase Dashboard → Database → Backups
2. Free tier: Daily automatic backups (7 days retention)
3. Export important tables manually

**Export SQL**:

```bash
# From Supabase SQL Editor
SELECT * FROM trips;
-- Copy results

-- Or use pg_dump (Pro tier)
```

**Code**:

- Keep Git repository updated
- Tag releases: `git tag v1.0.0`

---

## Conclusion

🎉 **Congratulations!** Your Divya Yatra platform is now live!

**Next Steps**:

1. Share with potential users
2. Gather feedback
3. Iterate and improve
4. Add more trips
5. Grow your pilgrimage business

---

**Remember**: Start small, test everything, and scale as you grow!

---

_Last Updated: December 2024_
