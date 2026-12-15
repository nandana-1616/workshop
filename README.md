# Nandana Manoj — BEYOND THE CODE.

Experimental and futuristic creative developer portfolio for **Nandana Manoj** (`NM.`), built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, React Router, Lucide React, and EmailJS.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS v4 (`#101014`, `#24212E`, `#8B5CF6`, `#5B8CFF`, `#C4B5FD`, `#F5F3FF`)
- **Motion & Interactions:** Framer Motion (preloader, scroll progress, orbit constellation, magnetic CTAs, ticker, custom cursor, reduced-motion aware)
- **Routing:** React Router v7 with lazy-loaded detail routes
- **Icons:** Lucide React
- **Contact:** EmailJS (`@emailjs/browser`)
- **Deployment Target:** GitHub + Vercel

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables (optional for EmailJS):**
   Copy `.env.example` to `.env` and add your EmailJS keys:
   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Type-check and build for production:**
   ```bash
   npm run lint
   npm run build
   ```

## Central Configuration

- **GitHub & LinkedIn URLs:** [`src/data/socialLinks.ts`](src/data/socialLinks.ts)
- **Brand, Email & Resume Settings:** [`src/config/portfolio.ts`](src/config/portfolio.ts)
- **Projects (Repo & Demo Links):** [`src/data/projects.ts`](src/data/projects.ts)
- **Tech Universe & Interests:** [`src/data/skills.ts`](src/data/skills.ts)

## GitHub & Vercel Deployment

1. **Push to GitHub** (when ready):
   ```bash
   git init
   git add .
   git commit -m "feat: BEYOND THE CODE creative developer portfolio"
   git branch -M main
   git remote add origin https://github.com/nandana-1616/<your-repo-name>.git
   git push -u origin main
   ```

2. **Deploy with Vercel**:
   - Import the GitHub repo in [Vercel](https://vercel.com/).
   - Build command: `npm run build`, Output directory: `dist`.
   - Set `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` in Vercel Environment Variables.
   - [`vercel.json`](vercel.json) handles SPA rewrites for `/projects/:slug` and `/resume`.
