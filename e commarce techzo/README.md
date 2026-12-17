# Techzo E-Commerce Platform

A modern e-commerce web application built with Next.js, React, TypeScript, Tailwind CSS, and Supabase (PostgreSQL).

## Tech Stack

- **Structure & Design:** HTML5 + CSS3
- **Programming:** JavaScript + TypeScript
- **Frontend & Framework:** React + Next.js (App Router)
- **Styling:** Tailwind CSS
- **Database & Backend:** SQL + PostgreSQL + Supabase

## Project Structure

```text
techzo/
├── public/                 # Static assets (images, banners, icons, logo)
├── src/
│   ├── app/                # Next.js App Router pages & API routes
│   │   ├── (store)/        # Storefront pages (home, shop, category, product, cart, checkout, wishlist)
│   │   ├── (auth)/         # Authentication pages (login, register)
│   │   ├── account/        # Customer account dashboard
│   │   ├── track-order/    # Order tracking page
│   │   ├── admin/          # Admin dashboard
│   │   ├── api/            # API Route Handlers
│   │   ├── about/          # About page
│   │   └── contact/        # Contact page
│   ├── components/         # Reusable UI and feature components
│   ├── lib/                # Supabase clients, payment, shipping, validation utilities
│   ├── hooks/              # Custom React hooks
│   ├── types/              # TypeScript type definitions
│   ├── utils/              # Helper utilities
│   └── styles/             # Global CSS & Tailwind styles
├── supabase/
│   ├── migrations/         # PostgreSQL database migrations
│   └── seed.sql            # Initial database seed script
├── .env.local              # Local environment variables
├── package.json
└── README.md
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Update `.env.local` with your Supabase project credentials.
3. Run the development server:
   ```bash
   npm run dev
   ```
