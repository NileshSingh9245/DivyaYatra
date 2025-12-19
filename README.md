# Divya Yatra - Holy Pilgrimage Platform

**A complete, production-ready tour & travel management platform for Indian pilgrimage travel agencies**

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## 🎯 Overview

Divya Yatra is a full-stack web platform designed specifically for managing holy pilgrimages and spiritual tours across India. Built with modern technologies and a devotional UI theme, it provides complete control to administrators while offering a seamless booking experience to users.

### ✨ Key Features

- 🙏 **Devotional Design** - Calm, trustworthy UI with saffron/temple color palette
- 👥 **Dual User Roles** - Public users + Admin dashboard
- 🗺️ **Trip Management** - Complete CRUD for pilgrimage tours
- 💳 **QR Payment System** - Upload QR, users submit proof, manual approval
- 📅 **Calendar View** - Visual trip scheduling
- 💬 **Group Chat** - Realtime chat for approved trip members
- 🔐 **Secure** - Row Level Security (RLS) with Supabase
- 📱 **Responsive** - Mobile-first, elder-friendly design
- 🆓 **100% Free** - Runs entirely on free tiers

## 🛠️ Tech Stack

### Frontend
- **Next.js 16** (App Router)
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - Premium UI components
- **Framer Motion** - Subtle animations
- **Lucide Icons** - Icon system

### Backend & Services
- **Supabase** - Backend as a Service
  - PostgreSQL database
  - Authentication
  - Row Level Security
  - File storage
  - Realtime subscriptions

### Hosting
- **Vercel** - Frontend hosting (free)
- **Supabase** - Backend (free tier)

## 📋 Prerequisites

- Node.js 18+ installed
- A Supabase account (free)
- A Vercel account for deployment (free)
- Git installed

## 🚀 Installation & Setup

### 1. Clone the Repository

\`\`\`bash
git clone <your-repo-url>
cd divya-yatra
\`\`\`

### 2. Install Dependencies

\`\`\`bash
npm install
\`\`\`

### 3. Setup Supabase

#### Create a Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Wait for the database to be ready
4. Copy your project URL and anon key

#### Execute Database Schema
1. Open Supabase SQL Editor
2. Copy the entire contents from `DATABASE_SCHEMA.md`
3. Execute each section in order
4. Verify tables are created

### 4. Environment Variables

Create `.env.local` file:

\`\`\`bash
cp .env.local.example .env.local
\`\`\`

Update with your Supabase credentials:

\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
\`\`\`

### 5. Run Development Server

\`\`\`bash
npm run dev
\`\`\`

Visit [http://localhost:3000](http://localhost:3000)

### 6. Create Admin User

1. Register a new account through the UI
2. In Supabase SQL Editor, run:

\`\`\`sql
UPDATE profiles
SET role = 'admin'
WHERE id = (SELECT id FROM auth.users WHERE email = 'your-email@example.com');
\`\`\`

## 📁 Project Structure

\`\`\`
divya-yatra/
├── app/
│   ├── auth/              # Login/Register
│   ├── user/              # User dashboard
│   ├── admin/             # Admin modules
│   │   ├── dashboard/     # Admin overview
│   │   ├── site-manager/  # Content management
│   │   ├── trips/         # Trip CRUD
│   │   ├── bookings/      # Booking approvals
│   │   ├── payments/      # QR & payment mgmt
│   │   ├── users/         # User management
│   │   └── calendar/      # Calendar view
│   ├── trips/             # Trip listing & details
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── calendar/          # Public calendar
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/
│   ├── ui/                # shadcn components
│   ├── site/              # Navbar, Footer
│   ├── trips/             # Trip cards
│   ├── booking/           # Booking forms
│   ├── chat/              # Group chat
│   └── admin/             # Admin components
├── lib/
│   ├── supabase/          # Supabase clients
│   ├── auth.ts            # Auth helpers
│   ├── database.types.ts  # Type definitions
│   └── utils.ts           # Utilities
├── public/                # Static assets
├── middleware.ts          # Auth middleware
├── DATABASE_SCHEMA.md     # Complete DB schema
└── README.md
\`\`\`

## 🎨 Design System

### Color Palette (Devotional Theme)

- **Primary (Saffron)**: #ff6b35
- **Secondary (Temple Red)**: #c1392b
- **Accent (Gold)**: #d4af37
- **Background (Sand)**: #faf8f5
- **Muted**: #f4ede4
- **Text**: #2d1810

### Typography

- **Headings**: Poppins (600 weight)
- **Body**: Hind (400 weight)

## 🔐 Security Features

### Row Level Security (RLS)
All tables have RLS policies:
- Users can only view/edit their own data
- Admins have full access
- Public data is read-only for guests

### Authentication
- Secure email/password auth via Supabase
- Role-based access control (user/admin)
- Protected routes with middleware

## 📱 Features

### For Public Users
1. Browse trips
2. View trip details with itinerary
3. Register account
4. Book trips with payment proof
5. Track bookings in dashboard
6. Join group chat (after approval)

### For Administrators
1. **Website Manager** - Edit all content
2. **Trip Manager** - CRUD operations
3. **Booking Manager** - Approve/reject bookings
4. **Payment Manager** - Manage QR codes
5. **User Manager** - Manage users and roles
6. **Calendar Manager** - View schedules

## 🚢 Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Import to Vercel
3. Add environment variables
4. Deploy

## 🧪 Testing Checklist

- [ ] User registration/login
- [ ] Trip listing and details
- [ ] Booking submission
- [ ] Admin approval flow
- [ ] Group chat
- [ ] Mobile responsiveness

## ✅ Production Checklist

- [ ] Database schema executed
- [ ] Admin user created
- [ ] Payment QR uploaded
- [ ] Contact info updated
- [ ] SEO configured
- [ ] Test booking completed

## 📚 Documentation

See `DATABASE_SCHEMA.md` for complete database structure and setup instructions.

---

**Built with 🙏 for spiritual journeys**

*Divya Yatra - Connecting devotees with divine destinations*

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
