# Deployment Guide

Complete guide for deploying the Employee Management System to production.

## Deployment Platforms

This guide covers deploying to:
- Vercel (Recommended, easiest for React)
- Netlify
- GitHub Pages
- Traditional hosting (cPanel, etc.)

---

## Pre-Deployment Checklist

- [ ] All features tested locally
- [ ] No console errors
- [ ] `.env.local` file is in `.gitignore`
- [ ] Environment variables documented
- [ ] Supabase RLS policies configured
- [ ] Database backups enabled
- [ ] Example `.env` file created (`.env.example`)
- [ ] README and documentation complete
- [ ] No hardcoded sensitive data in code

---

## Option 1: Deploy to Vercel (Recommended)

Vercel specializes in React/Vite apps and offers free tier.

### Step 1: Prepare Repository

```bash
# Initialize git if not already done
git init
git add .
git commit -m "Initial commit: Employee Management System"

# Push to GitHub
git remote add origin https://github.com/YOUR_USERNAME/employee-management.git
git branch -M main
git push -u origin main
```

### Step 2: Sign Up on Vercel

1. Go to https://vercel.com
2. Click "Sign Up" → "Continue with GitHub"
3. Authorize Vercel to access GitHub
4. Create Vercel account

### Step 3: Create New Project

1. In Vercel dashboard, click "New Project"
2. Select your GitHub repository
3. Click "Import"

### Step 4: Configure Environment Variables

1. ProjectSettings → Environment Variables
2. Add your variables:
   - **VITE_SUPABASE_URL:** `https://your-project.supabase.co`
   - **VITE_SUPABASE_ANON_KEY:** Your anon key
3. Click "Add"

### Step 5: Deploy

1. Click "Deploy"
2. Wait for build and deployment (2-3 minutes)
3. Get your live URL! 🎉

### Step 6: Verify Deployment

1. Visit your Vercel URL
2. Test login/registration
3. Test adding employees
4. Check browser console for errors

---

## Option 2: Deploy to Netlify

### Step 1: Connect GitHub

1. Go to https://netlify.com
2. Click "Sign up" → Connect with GitHub
3. Authorize Netlify
4. Create account

### Step 2: Import Project

1. Click "New site from Git"
2. Select GitHub
3. Find and select your repository
4. Click "Connect"

### Step 3: Configure Build Settings

Build command:
```
npm install && npm run build
```

Publish directory:
```
dist
```

Environment variables:
- Key: `VITE_SUPABASE_URL`
- Value: `https://your-project.supabase.co`
- Add another:
- Key: `VITE_SUPABASE_ANON_KEY`
- Value: Your anon key

### Step 4: Deploy

Click "Deploy site" and wait for build.

### Step 5: Custom Domain (Optional)

1. Go to Site settings
2. Change site name or add custom domain
3. Update DNS records if using custom domain

---

## Option 3: Traditional Hosting (cPanel, etc.)

### Step 1: Build for Production

```bash
npm run build
```

Creates optimized `dist` folder.

### Step 2: Upload Files

1. Connect via FTP/SFTP
2. Upload contents of `dist` folder to `public_html`
3. Ensure `index.html` is in root

### Step 3: Configure Server

#### Apache (.htaccess)

Create `.htaccess` in root (same folder as index.html):

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

#### Nginx

Update server config:

```nginx
server {
  listen 80;
  server_name yourdomain.com;

  location / {
    root /path/to/dist;
    try_files $uri /index.html;
  }
}
```

### Step 4: Add Environment Variables

Create `.env` file **outside** public folder:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Or set in server environment variables.

---

## Option 4: Docker Deployment

### Create Dockerfile

```dockerfile
# Build stage
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine

WORKDIR /app
RUN npm install -g serve

COPY --from=builder /app/dist ./dist

EXPOSE 3000

CMD ["serve", "-s", "dist", "-l", "3000"]
```

### Create docker-compose.yml

```yaml
version: '3'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - VITE_SUPABASE_URL=https://your-project.supabase.co
      - VITE_SUPABASE_ANON_KEY=your-anon-key
```

### Deploy

```bash
docker-compose up -d
```

---

## Environment Variables

**Important:** Never share Supabase credentials!

### Production Security

1. Store keys in hosting platform's environment variables
2. Never commit `.env.local` to git
3. Never expose keys in client code (we use VITE_ prefix which is safe)
4. Use different Supabase projects for dev/prod
5. Rotate keys periodically

### Setting Environment Variables

**Vercel:**
- Project Settings → Environment Variables

**Netlify:**
- Site settings → Build & deploy → Environment

**cPanel:**
- File Manager → Edit `.env` file outside public_html

**Docker:**
- In docker-compose.yml or .env file

---

## Testing Before Deployment

### Local Production Build

Test production build locally:

```bash
# Build
npm run build

# Preview
npm run preview
```

Visit `http://localhost:4173` and test:
- [ ] User registration works
- [ ] User login works
- [ ] Adding employees works
- [ ] Editing employees works
- [ ] Deleting employees works
- [ ] Logout works
- [ ] No console errors
- [ ] Responsive design (mobile)

---

## Post-Deployment

### Verification

After deployment:

1. Visit live URL
2. Create test account
3. Test all CRUD operations
4. Check browser console (F12)
5. Test on mobile device

### Monitoring

Set up monitoring:

**Error Tracking**
- Integrate Sentry (error tracking)
- Check logs regularly

**Performance**
- Monitor page load time
- Check network requests
- Profile in DevTools

**Uptime**
- Use Pingdom or StatusCake
- Get alerts if site goes down

### Maintenance

- Keep dependencies updated: `npm update`
- Monitor Supabase usage
- Regular database backups
- Review error logs weekly

---

## Common Issues

### Build Fails

**Problem:** `npm run build` fails locally or on platform

**Solution:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Environment Variables Not Loaded

**Problem:** App throws "Missing Supabase credentials" error

**Solution:**
- Verify variable names (must start with VITE_)
- Restart server after adding variables
- Check for typos in key names
- Ensure variables are defined in correct environment

### CORS Errors

**Problem:** Requests to Supabase blocked

**Solution:**
- Verify VITE_SUPABASE_URL is correct
- Check Supabase project is accessible
- Ensure you're using the anon key (not secret key)
- Verify RLS policies are configured

### Blank Page

**Problem:** Deployed site shows blank page

**Solution:**
1. Check browser console for errors (F12)
2. Verify build was successful
3. Check index.html exists in dist folder
4. Verify .htaccess (Apache) or server config (Nginx)
5. Hard refresh browser (Ctrl+Shift+R)

### Authentication Not Working

**Problem:** Login/register fails on live site

**Solution:**
- Verify Supabase URL is correct
- Check anon key is correct
- Ensure email confirmation is enabled in Supabase
- Check email spam folder for confirmations

---

## Scaling Considerations

### Database Performance

As users grow:

```javascript
// Add pagination
.limit(50)           // Limit results
.offset(pageNum * 50) // Skip earlier pages

// Add full-text search
.textSearch('name', 'john')

// Add filtering
.eq('position', 'Engineer')
```

### Caching

Cache frequently accessed data:

```javascript
// Use React Query or SWR
import useSWR from 'swr'

function Dashboard() {
  const { data, error } = useSWR('/api/employees', fetcher)
}
```

### Analytics

Implement tracking:

```javascript
// Add Google Analytics
import ReactGA from 'react-ga4'

ReactGA.initialize('G-XXXXXXXXXX')
ReactGA.send({ hitType: 'pageview', page: '/dashboard' })
```

---

## Cost Optimization

### Free Options

- **Vercel:** Free tier includes build and deploy
- **Netlify:** Free tier with 100GB bandwidth
- **Supabase:** Free tier with 500MB database
- **GitHub Pages:** Free hosting

### Pro Tips

1. Use free tier while users are low
2. Upgrade only when needed
3. Monitor monthly costs
4. Unused resources: delete to save

---

## Custom Domain Setup

### Vercel

1. Project settings → Domains
2. Add domain
3. Update DNS records at registrar
4. Wait for propagation (5-48 hours)

### Netlify

1. Site settings → Custom domain
2. Add domain
3. Update DNS at registrar
4. Netlify auto-configures SSL

### DNS Records

For domain `yourdomain.com`:

**Type A Record:**
- Name: @
- Value: Platform's IP address

**Type CNAME Record:**
- Name: www
- Value: yourdomain.com

Exact records vary by platform - follow platform's instructions.

---

## SSL/HTTPS

All modern platforms provide free SSL:

- Vercel: Automatic
- Netlify: Automatic
- cPanel: AutoSSL or Let's Encrypt
- AWS: ACM (Certificate Manager)

No additional cost needed!

---

## Disaster Recovery

### Backup Strategy

```bash
# Back up your GitHub repository
git clone https://github.com/your-username/repo.git backup

# Backup Supabase data
# In Supabase dashboard: Settings → Backups
# Download SQL export: SQL Editor → Export
```

### Recovery

1. Clone from GitHub backup
2. Redeploy to Vercel/Netlify
3. Restore database from backup
4. Test thoroughly

---

## Final Checklist

Before going live:

- [ ] Build passes locally (`npm run build`)
- [ ] All tests pass
- [ ] No console errors
- [ ] Database backup enabled
- [ ] Environment variables set on platform
- [ ] Supabase RLS policies configured
- [ ] SSL/HTTPS enabled
- [ ] Custom domain configured (if using)
- [ ] Error tracking set up (optional)
- [ ] Monitoring configured (optional)
- [ ] Documentation complete
- [ ] README updated with live URL

---

## Support Resources

### Platform Documentation
- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com)
- [Supabase Docs](https://supabase.com/docs)

### Community Help
- Stack Overflow (tag your platform)
- Platform's Discord or Slack community
- GitHub Issues

---

**Your app is ready for the world! 🚀**
