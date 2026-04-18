# Rajab Shahzad Portfolio Website

Modern personal portfolio website built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

This site showcases leadership roles, volunteering work, events, featured projects, recognitions, and contact links in a clean, responsive single-page layout.

Site Link: https://personal-portfolio-g1ygpqk03-rajab-shahzads-projects.vercel.app/

## Table of Contents

- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Architecture Overview](#architecture-overview)
- [Assets and Content Management](#assets-and-content-management)
- [Environment Variables](#environment-variables)
- [Deployment to Vercel](#deployment-to-vercel)
- [Troubleshooting](#troubleshooting)

## Key Features

- Responsive single-page portfolio with smooth section navigation
- Animated hero and UI transitions using Framer Motion
- Dedicated sections for:
  - About
  - Skills
  - Education
  - Experience
  - Volunteering
  - Projects
  - Events
  - Awards/Certifications
  - Contact
- Event media gallery support for both images and videos
- Light/Dark theme support
- Static asset hosting from `public/` for events and project media

## Tech Stack

- **Framework**: React 19
- **Language**: TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS 3 + custom CSS utilities
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **3D/Particles**: Three.js
- **Linting**: ESLint 9
- **Deployment Target**: Vercel

## Project Structure

```text
portfolio-website/
├── public/
│   ├── events/                  # Event image/video assets by folder
│   └── projects/                # Project preview images
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Awards.tsx
│   │   ├── Contact.tsx
│   │   ├── Education.tsx
│   │   ├── Events.tsx
│   │   ├── Experience.tsx
│   │   ├── FutureGoals.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   └── Volunteering.tsx
│   ├── context/
│   │   └── ThemeContext.tsx
│   ├── lib/
│   │   └── utils.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── tsconfig*.json
└── vite.config.ts
```

## Getting Started

### 1) Clone the Repository

```bash
git clone <your-repo-url>
cd "Portfolio Website"
```

### 2) Install Dependencies

```bash
npm install
```

### 3) Start Development Server

```bash
npm run dev
```

Vite will print a local URL (typically `http://localhost:5173`).

### 4) Build for Production

```bash
npm run build
```

### 5) Preview Production Build Locally

```bash
npm run preview
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts local Vite development server |
| `npm run build` | Type-checks (`tsc -b`) and builds production bundle |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint across the project |

## Architecture Overview

### Rendering Model

- Single-page client-rendered React app
- All sections are mounted in `App.tsx` in display order
- Navigation in `Navbar.tsx` scrolls to section anchors (`#about`, `#events`, etc.)

### UI Composition

- Section-level wrappers:
  - `SectionReveal` for animation on scroll
  - `SectionBadge` for consistent section labels
- Reusable visual cards:
  - `SpotlightCard`
  - `TiltedCard`
- Theme handling through `ThemeContext`

### Event Media Flow

- Event metadata (title/date/venue/media filenames) lives in `src/components/Events.tsx`
- Media files are read from `public/events/<event-folder>/...`
- Carousel supports both images and videos

### Project Media Flow

- Project card config lives in `src/components/Projects.tsx`
- Static project thumbnails are loaded from `public/projects/`
- Embedded YouTube and PDF card support are included

## Assets and Content Management

### Add/Replace Project Image

1. Put file in:

```text
public/projects/
```

2. Reference in `src/components/Projects.tsx`:

```tsx
<img src="/projects/your-image.png" alt="Project preview" />
```

### Add Event Media

1. Place files in:

```text
public/events/<event-folder>/
```

2. Update corresponding `images` and `videos` arrays in `src/components/Events.tsx`.

### Update Portfolio Content

- **About text**: `src/components/About.tsx`
- **Skills list**: `src/components/Skills.tsx`
- **Experience cards**: `src/components/Experience.tsx`
- **Volunteering cards**: `src/components/Volunteering.tsx`
- **Awards/certifications**: `src/components/Awards.tsx`

## Environment Variables

This project currently does **not require runtime environment variables** for local development or production.

If you add APIs/services in future, define variables in:

- `.env` (local, do not commit)
- Vercel Project Settings -> Environment Variables (production/preview)

## Deployment to Vercel

This app is Vite-based and deploys cleanly on Vercel as a static frontend.

### Option A: Deploy via Vercel Dashboard

1. Push your repo to GitHub.
2. In Vercel, click **Add New Project**.
3. Import the GitHub repository.
4. Confirm settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**.

### Option B: Deploy via Vercel CLI

```bash
npm i -g vercel
vercel login
vercel
```

For production:

```bash
vercel --prod
```

### Suggested Vercel Build Settings

| Setting | Value |
| --- | --- |
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |
| Node.js Version | 20.x (recommended) |

## Troubleshooting

### Changes not showing in browser

- Hard refresh (`Ctrl + F5`)
- Restart dev server:

```bash
npm run dev
```

### Build fails with TypeScript errors

Run:

```bash
npm run build
```

Then fix reported file/line issues.

### Lint errors block CI

Run:

```bash
npm run lint
```

Fix violations before pushing/deploying.

### Large bundle warning in build output

Vite may warn about chunk size. This is a warning, not a deployment blocker.
To optimize later:

- Add route/component-level lazy loading
- Split heavier visual components
- Audit dependency usage
