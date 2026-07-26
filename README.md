# London English Partners (LEP) Platform

A Next.js-based web platform for London English Partners, providing bespoke English training to Francophone Africa.

## 🎯 Overview

London English Partners is a language consultancy offering:
- **General English** courses (A1-C2 levels)
- **Business English** training for professionals
- **Teacher upskilling** programs (CELTA preparation)

**Language Strategy:** Marketing in French, Curriculum in English

## 🚀 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** PostgreSQL with Prisma ORM
- **Authentication:** NextAuth.js
- **Payments:** Stripe (cards) + Flutterwave (mobile money)
- **Email:** Brevo API
- **UI Components:** Radix UI + Custom components

## 📁 Project Structure

```
lep-platform/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/                # API routes
│   │   │   ├── auth/           # NextAuth configuration
│   │   │   ├── bookings/       # Booking CRUD
│   │   │   ├── courses/        # Course listing
│   │   │   └── payments/       # Payment webhooks
│   │   ├── admin/              # Admin dashboard
│   │   ├── booking/            # Booking flow
│   │   ├── courses/            # Course catalog
│   │   ├── dashboard/          # User dashboard
│   │   ├── page.tsx            # Homepage
│   │   ├── layout.tsx          # Root layout
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   ├── ui/                 # UI primitives (Button, Card, Toast)
│   │   └── layout/             # Navbar, Footer
│   ├── lib/
│   │   ├── payments/           # Stripe & Flutterwave services
│   │   ├── email/              # Brevo email service
│   │   ├── db.ts               # Prisma client
│   │   ├── utils.ts            # Helper functions
│   │   └── auth.ts             # NextAuth config
│   ├── types/                  # TypeScript types
│   └── hooks/                  # Custom React hooks
├── prisma/                     # Database schema
└── public/                     # Static assets
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+
- PostgreSQL database (Turso/Neon)
- Redis (optional, for caching)

### Installation

1. **Navigate to the project:**
   ```bash
   cd /home/team/shared/lep-platform
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your credentials
   ```

4. **Set up the database:**
   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

5. **Run the development server:**
   ```bash
   npm run dev
   ```

6. **Open in browser:**
   Navigate to `http://localhost:3000`

## 🔑 Environment Variables

Create a `.env.local` file with:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/lep_db"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"

# Payments
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
FLUTTERWAVE_PUBLIC_KEY="FLWPUBK_TEST-..."
FLUTTERWAVE_SECRET_KEY="FLWSECK_TEST-..."

# Email
BREVO_API_KEY="xkeysib-..."

# App
APP_URL="http://localhost:3000"
```

## 📱 Features

### Implemented ✅
- **Homepage** - Hero section, course types, trust indicators, stats
- **Course Catalog** - Filterable listing with pricing
- **Booking Flow** - 5-step process (course → date → participants → payment → confirmation)
- **User Dashboard** - Upcoming sessions, progress tracking, certificates
- **Admin Dashboard** - Real-time metrics, activity feed, system health monitoring
- **Authentication** - NextAuth.js with credentials provider
- **Payment Integration**:
  - Flutterwave (Orange Money, MTN, Wave)
  - Stripe (Visa, Mastercard)
  - Webhook handlers for automated confirmations
- **Database Schema** - Complete Prisma models for all entities
- **Email Service** - Brevo integration with automated workflows
- **UI Components** - Button, Card, Toast, responsive layout
- **Navigation** - Responsive navbar with mobile menu
- **Footer** - Social links, contact info, legal links

### Automation Features ✅
- Auto-confirmation emails on payment success
- Automated booking status updates
- Real-time admin dashboard (30s refresh)
- System health monitoring with alerts
- Payment webhook handlers

## 🌍 Target Markets

1. Côte d'Ivoire 🇨🇮
2. Senegal 🇸🇳
3. Cameroon 🇨🇲
4. Mali 🇲🇱
5. Burkina Faso 🇧🇫

## 💳 Payment Methods

- **Mobile Money:** Orange Money, MTN Mobile Money, Wave
- **Card Payments:** Visa, Mastercard (via Stripe)
- **Bank Transfers:** Available for corporate clients

## 📝 API Endpoints

### Courses
- `GET /api/courses` - List all courses
- `GET /api/courses?type=GENERAL` - Filter by type

### Bookings
- `GET /api/bookings?userId={id}` - Get user bookings
- `POST /api/bookings` - Create new booking
- `PATCH /api/bookings` - Update booking status

### Payments
- `POST /api/payments/stripe` - Initialize Stripe payment
- `PUT /api/payments/stripe` - Stripe webhook handler
- `POST /api/payments/flutterwave` - Initialize mobile money
- `PUT /api/payments/flutterwave` - Flutterwave webhook handler

## 🎨 Brand Colors

- **Navy:** `#1a365d` - Primary brand color
- **Gold:** `#c9a227` - Accents, CTAs
- **Cream:** `#f7f5f0` - Backgrounds
- **Charcoal:** `#2d3748` - Text

## 🤝 Contributing

This is a team project. Please coordinate with:
- **Product Manager** for feature requirements
- **French Copywriter** for content
- **English Teacher Lead** for curriculum
- **Marketing Manager** for integration

## 📄 License

Proprietary - London English Partners
