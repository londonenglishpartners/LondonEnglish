# LEP Platform Deployment Guide

## Emergency Deployment Status

**Last Updated:** 2026-05-08
**Status:** Platform built, awaiting Vercel credentials

---

## Prerequisites

1. **Vercel Account** - https://vercel.com/signup
2. **Vercel CLI** - Already installed via npx
3. **Environment Variables** - Listed below

---

## Quick Deployment Steps

### 1. Login to Vercel

```bash
npx vercel login
# Follow the device authentication flow
```

### 2. Link Project (if exists) or Create New

```bash
cd /home/team/shared/lep-platform
npx vercel link
# OR create new:
npx vercel
```

### 3. Set Environment Variables

```bash
# Required - Database
npx vercel env add DATABASE_URL
# Example: libsql://lep-db-[username].turso.io

# Required - Authentication
npx vercel env add NEXTAUTH_SECRET
# Generate: openssl rand -base64 32

npx vercel env add NEXTAUTH_URL
# Value: https://www.londonenglishpartners.com

# Required - Email (Brevo)
npx vercel env add BREVO_API_KEY
# Get from: https://app.brevo.com/settings/keys/api

# Required - Payments (Stripe)
npx vercel env add STRIPE_PUBLISHABLE_KEY
npx vercel env add STRIPE_SECRET_KEY
npx vercel env add STRIPE_WEBHOOK_SECRET

# Required - Payments (Flutterwave)
npx vercel env add FLUTTERWAVE_PUBLIC_KEY
npx vercel env add FLUTTERWAVE_SECRET_KEY
npx vercel env add FLUTTERWAVE_ENCRYPTION_KEY
```

### 4. Deploy to Production

```bash
npx vercel --prod
```

---

## Domain Configuration

### Add Custom Domain

```bash
npx vercel domains add londonenglishpartners.com
npx vercel domains add www.londonenglishpartners.com
```

### DNS Configuration

Add these records to your DNS provider:

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

---

## Post-Deployment Verification

### 1. Check Deployment Status
```bash
npx vercel ls
```

### 2. View Logs
```bash
npx vercel logs --tail
```

### 3. Test Critical Paths
- [ ] Homepage loads
- [ ] Admin login works
- [ ] Booking form submits
- [ ] Payment gateway connects
- [ ] Email sends successfully

---

## Rollback Procedure

If issues occur:

```bash
# List previous deployments
npx vercel ls

# Rollback to previous
npx vercel rollback [deployment-url]
```

---

## Support Contacts

- **Vercel Support:** https://vercel.com/help
- **Vercel Status:** https://www.vercel-status.com/
- **Technical Lead:** tech-lead@londonenglishpartners.com

---

## Environment Variables Checklist

| Variable | Status | Notes |
|----------|--------|-------|
| DATABASE_URL | ⏳ Pending | Turso database URL |
| NEXTAUTH_SECRET | ⏳ Pending | Generate new |
| NEXTAUTH_URL | ⏳ Pending | Production URL |
| BREVO_API_KEY | ⏳ Pending | Email service |
| STRIPE_PUBLISHABLE_KEY | ⏳ Pending | Card payments |
| STRIPE_SECRET_KEY | ⏳ Pending | Card payments |
| STRIPE_WEBHOOK_SECRET | ⏳ Pending | Webhook verification |
| FLUTTERWAVE_PUBLIC_KEY | ⏳ Pending | Mobile money |
| FLUTTERWAVE_SECRET_KEY | ⏳ Pending | Mobile money |
| FLUTTERWAVE_ENCRYPTION_KEY | ⏳ Pending | Mobile money |
