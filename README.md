# Ilam Bharathi M — VLSI, Analog & Embedded Systems Portfolio

Personal portfolio website showcasing hardware, VLSI, analog/mixed-signal CMOS, RTL verification, FPGA edge AI, and embedded systems projects, internships, research work, and resume.

## Tech Stack

- **Framework:** React 18 + TypeScript (strict mode)
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4
- **Motion:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** Lucide React

## Features

- **Cinematic intro animation** with instant skip button, keyboard `Escape` support, and auto-skip for direct section hash links (`#projects`, `#contact`, etc.)
- **Perspective selector** (`Recruiter`, `Engineer`, `Researcher`) that dynamically reorders sections to surface the most relevant content first
- **Filterable project showcase** across VLSI & Analog, RTL & Verification, and Edge AI & FPGA with structured detail modals, architecture flows, and verified repository metrics
- **Interactive resume preview modal** and direct PDF download (`public/assets/Ilambharathi_Resume.pdf`)
- **Responsive layout** tested across desktop, tablet, and mobile viewports with accessible focus states and mobile navigation drawer

## Local Development

Requires **Node.js 20+**.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server |
| `npm run build` | Type-check (`tsc --noEmit`) and build production assets into `dist/` |
| `npm run preview` | Serve the production `dist/` bundle locally |

## Updating Content

- **Projects, experience, skills, education, certifications, contact info:** edit `src/data/portfolio.ts`
- **Resume PDF:** replace `public/assets/Ilambharathi_Resume.pdf` (keep the same filename, or update `me.resume` in `src/data/portfolio.ts`)

## Deployment

### Vercel (Recommended)

A `vercel.json` configuration is included with:

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

Import your GitHub repository in Vercel and deploy.

### GitHub

```bash
git init
git add .
git commit -m "Initial portfolio release"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

### GitHub Pages

```bash
npm run build
npx gh-pages -d dist
```

Then select the `gh-pages` branch under **Settings → Pages**.

## Contact

- **Email:** ilambharathim.ece2024@citchennai.net
- **LinkedIn:** https://www.linkedin.com/in/ilam-bharathi/
- **GitHub:** https://github.com/ilambharathim
