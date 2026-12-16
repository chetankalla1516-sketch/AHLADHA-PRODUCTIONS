# Ahladha Productions - Deployment Guide

This guide walks you through deploying the Ahladha Productions photography/videography business website to production.

## Prerequisites

- Node.js 18+ installed
- A Supabase project (free tier works)
- A Resend account for email notifications (free tier works)
- A domain name (optional, for production)
- GitHub account

---

## Step 1: Supabase Setup

### 1.1 Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Create a new project named "Ahladha Productions"
3. Wait for the project to be provisioned
4. Go to **Settings > API** to get your:
   - Project URL (`NEXT_PUBLIC_SUPABASE_URL`)
   - Anon public key (`NEXT_PUBLIC_SUPABASE_ANON_KEY`)
   - Service role key (`SUPABASE_SERVICE_ROLE_KEY`)

### 1.2 Run the Database Schema

1. Go to **SQL Editor** in your Supabase dashboard
2. Copy the contents of `supabase/schema.sql`
3. Paste and run it to create all 25+ tables with Row Level Security (RLS) policies

### 1.3 Create Admin User

1. Go to **Authentication > Users** in Supabase
2. Click **Add user**
3. Enter email: `admin@ahladhaproductions.com`
4. Set a secure password
5. Confirm the email (or skip email confirmation in Auth settings)

### 1.4 Link Admin User to Admin Table

Run this SQL in the SQL Editor (replace `USER_ID` with the actual user ID from step 3):

```sql
INSERT INTO admin_users (id, email, role, name)
VALUES ('USER_ID', 'admin@ahladhaproductions.com', 'admin', 'Administrator');
```

To get the user ID:
```sql
SELECT id FROM auth.users WHERE email = 'admin@ahladhaproductions.com';
```

---

## Step 2: Environment Variables

Copy `.env.example` to `.env.local` for local development, or set these in your deployment platform:

```bash
cp .env.example .env.local
```

### Required Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_APP_URL` | Your app's public URL | `https://ahladhaproductions.com` |
| `NEXT_PUBLIC_APP_NAME` | Application name | `Ahladha Productions` |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | `https://xyz.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key | `eyJ...` |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key | `eyJ...` |
| `RESEND_API_KEY` | Resend API key | `re_1234567890` |
| `RESEND_FROM_EMAIL` | Sender email | `hello@ahladhaproductions.com` |
| `ADMIN_EMAIL` | Admin email | `admin@ahladhaproductions.com` |
| `ADMIN_PASSWORD` | Admin password | `your_secure_password` |

### Optional Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `WHATSAPP_BUSINESS_API_URL` | WhatsApp Business API URL |
| `WHATSAPP_ACCESS_TOKEN` | WhatsApp access token |
| `WHATSAPP_PHONE_NUMBER_ID` | WhatsApp phone number ID |
| `NEXT_PUBLIC_BUSINESS_PHONE` | Business phone number |
| `NEXT_PUBLIC_BUSINESS_EMAIL` | Business email |
| `NEXT_PUBLIC_BUSINESS_ADDRESS` | Business address |
| `NEXT_PUBLIC_GSTIN` | GST number (India) |
| `NEXT_PUBLIC_MAINTENANCE_MODE` | Set to `true` for maintenance mode |

### Domain Verification for Resend

1. Go to [Resend](https://resend.com) and create an account
2. Verify your domain (e.g., `ahladhaproductions.com`)
3. Add the DNS records Resend provides
4. Get your API key from **API Keys**
5. Update `RESEND_FROM_EMAIL` to use your verified domain

---

## Step 3: Deploy to Vercel (Recommended)

### 3.1 Connect GitHub

1. Push your code to GitHub:
   ```bash
   git add -A
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. Go to [vercel.com](https://vercel.com) and sign in
3. Click **Add New > Project**
4. Import your `AHLADHA-PRODUCTIONS` repository
5. Select the framework preset: **Next.js**

### 3.2 Configure Environment Variables

In the Vercel project settings, go to **Settings > Environment Variables** and add all variables from Step 2.

### 3.3 Deploy

1. Click **Deploy**
2. Wait for the build to complete
3. Your site will be available at `https://your-project.vercel.app`

### 3.4 Add Custom Domain (Optional)

1. In Vercel, go to **Settings > Domains**
2. Add your custom domain (e.g., `ahladhaproductions.com`)
3. Configure DNS records as instructed by Vercel

---

## Step 4: Alternative Deployments

### Docker Deployment

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t ahladha-productions .
docker run -p 3000:3000 --env-file .env.local ahladha-productions
```

### Self-Hosted (PM2)

```bash
# Build
npm run build

# Start with PM2
npm install -g pm2
pm2 start npm --name "ahladha" -- start
pm2 save
```

---

## Step 5: Post-Deployment Checklist

- [ ] Supabase schema is applied (`supabase/schema.sql`)
- [ ] Admin user exists in `auth.users` and `admin_users` table
- [ ] All environment variables are set
- [ ] Build passes (`npm run build`)
- [ ] Admin login works at `/admin/login`
- [ ] Customer portal works at `/account`
- [ ] Email notifications work (test via `/api/notifications/send`)
- [ ] Gallery password protection works
- [ ] RLS policies are active on all tables
- [ ] SSL/HTTPS is enabled (automatic on Vercel)
- [ ] Sitemap and robots.txt are accessible

---

## Step 6: Admin Access

1. Visit `https://your-domain.com/admin/login`
2. Login with `admin@ahladhaproductions.com` and your admin password
3. You'll have access to:
   - Dashboard (overview metrics)
   - Bookings (manage customer bookings)
   - Packages (create/edit service packages)
   - Galleries (manage client photo galleries)
   - Selections (review photo selections)
   - Workflow (track project pipeline)
   - Analytics (reports and CSV export)

---

## Step 7: Customer Access

1. Customers visit your public site to browse packages and book
2. After booking, they access their portal at `/account`
3. Private galleries are shared via secure links with optional password protection
4. Clients can select photos (favourites, album items) and submit for approval

---

## Troubleshooting

### Build Fails

```
Error: Missing API key. Pass it to the constructor
```
**Fix:** Ensure `RESEND_API_KEY` is set in your deployment environment.

```
Middleware is deprecated
```
**Fix:** This is a Next.js 16 warning, not an error. The app still works. Run `npx @next/codemod@canary middleware-to-proxy .` to migrate if desired.

### Auth Issues

- Admin can't log in: Verify the user exists in both `auth.users` and `admin_users` tables
- Supabase connection fails: Check `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Email Not Sending

- Verify your domain in Resend
- Check `RESEND_API_KEY` is correct
- Ensure `RESEND_FROM_EMAIL` matches a verified sender

### RLS Policy Issues

- Clients can't see their galleries: Check RLS policies on `client_galleries` table
- Bookings not visible: Check RLS on `bookings` table for customer role

---

## Support

For issues with this deployment, check:
1. Vercel build logs
2. Supabase logs (SQL errors, auth events)
3. Resend email logs
4. Browser console for frontend errors

**Repository:** https://github.com/chetankalla1516-sketch/AHLADHA-PRODUCTIONS
