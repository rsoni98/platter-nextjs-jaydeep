# Platter — Restaurant Management Website

A responsive, modern restaurant management website built with **Next.js 16**, **Tailwind CSS v4**, and **Framer Motion**. Features a hero slider with auto-play and manual navigation, clean SaaS-style UI, and fully responsive design across mobile, tablet, and desktop.

---

## Tech Stack

| Technology | Version |
|---|---|
| Next.js | 16.2.3 |
| React | 19.2.4 |
| Tailwind CSS | 4.x |
| Framer Motion | 12.x |
| Lucide React | 1.x |
| TypeScript | 5.x |
| Node.js | >= 20 |

---

## Pages

| Page | Route |
|---|---|
| Home | `/` |
| About Us | `/aboutus` |
| Services | `/services` |
| Contact Us | `/contactus` |

---

## Folder Structure

```
platter_task/
├── app/
│   ├── aboutus/
│   │   ├── aboutData.ts          # About page data
│   │   ├── AboutUsClient.tsx     # About page client component
│   │   ├── loading.tsx           # Route loading state
│   │   └── page.tsx              # About page route
│   ├── components/
│   │   ├── Footer.tsx            # Shared footer
│   │   ├── Loading.tsx           # Shared loading component
│   │   ├── Navbar.tsx            # Shared navbar
│   │   └── PageHeader.tsx        # Shared page header with image
│   ├── contactus/
│   │   ├── contactData.ts        # Contact page data
│   │   ├── ContactUsClient.tsx   # Contact page client component
│   │   ├── loading.tsx           # Route loading state
│   │   └── page.tsx              # Contact page route
│   ├── home/
│   │   ├── homeData.ts           # Home page data & slider content
│   │   ├── HomeHero.tsx          # Hero slider component
│   │   ├── HomeHighlights.tsx    # Features section component
│   │   └── loading.tsx           # Route loading state
│   ├── lib/
│   │   ├── constants.ts          # Page metadata constants
│   │   ├── icons.tsx             # Reusable AppIcon component
│   │   └── siteContent.ts        # Nav items & brand content
│   ├── services/
│   │   ├── loading.tsx           # Route loading state
│   │   ├── page.tsx              # Services page route
│   │   ├── ServicesClient.tsx    # Services page client component
│   │   └── servicesData.ts       # Services page data
│   ├── error.tsx                 # Global error boundary
│   ├── favicon.ico
│   ├── globals.css               # Global styles & CSS variables
│   ├── layout.tsx                # Root layout with Navbar & Footer
│   ├── loading.tsx               # Root loading state
│   ├── not-found.tsx             # 404 page
│   └── page.tsx                  # Home page route
├── public/
│   └── images/
│       └── Home/                 # Slider images
│           ├── first_slider.jpg
│           ├── second_slider.jpg
│           ├── third_slider.jpg
│           ├── fourth_slider.jpg
│           └── fifth_slider.jpg
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── README.md
└── tsconfig.json
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd platter_task
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## All Commands

### Development

```bash
# Start development server
npm run dev

# Start development server on a specific port
npm run dev -- --port 3001
```

### Build

```bash
# Create production build
npm run build
```

### Start Production Server

```bash
# Run production build (must run npm run build first)
npm start
```

### Lint

```bash
# Run ESLint
npm run lint
```

### Type Check

```bash
# Run TypeScript type checker
npx tsc --noEmit
```

### Install a new package

```bash
# Install a dependency
npm install <package-name>

# Install a dev dependency
npm install -D <package-name>
```

---

## Environment

No environment variables are required for this project. It runs fully static with no external API calls.

---

## Features

- Hero slider with **auto-play** (6.5s interval) and **manual navigation** (prev/next arrows + dot indicators)
- **5 slides** with smooth Framer Motion transitions
- Fully **responsive** — mobile, tablet, desktop
- **Active route highlighting** in navbar with animated pill indicator
- Mobile **drawer menu** with icons and stagger animations
- **Scroll-aware navbar** — changes style on scroll
- **Form validation** on Contact page with toast notifications
- **SEO metadata** on every page
- `loading.tsx` on every route for Suspense loading states
- `error.tsx` global error boundary
- `not-found.tsx` custom 404 page

---

## Deployment

### Deploy on Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

Or connect your GitHub repository directly at [https://vercel.com](https://vercel.com) for automatic deployments.

---

## Built With

- [Next.js](https://nextjs.org) — React framework
- [Tailwind CSS](https://tailwindcss.com) — Utility-first CSS
- [Framer Motion](https://www.framer.com/motion) — Animations
- [Lucide React](https://lucide.dev) — Icons
- [Geist Font](https://vercel.com/font) — Typography
