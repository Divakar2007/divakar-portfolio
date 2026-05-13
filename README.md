# Divakar Ravi – Personal Portfolio

A world-class, futuristic, recruiter-friendly personal portfolio website.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router + TypeScript)
- **Styling**: Tailwind CSS + custom CSS
- **Animations**: Framer Motion
- **Typing**: react-type-animation
- **Icons**: Lucide React
- **Theme**: next-themes (dark/light toggle)

## 🛠️ Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🌐 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import repo at [vercel.com](https://vercel.com)
3. Deploy with zero config

### Netlify
1. Push to GitHub
2. Import repo at [netlify.com](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `out`

## 📝 Customization

- **Content**: Edit files in `src/data/` to update projects, skills, experience
- **Colors**: Modify CSS variables in `src/app/globals.css`
- **Resume**: Replace `public/resume.pdf` with your actual resume
- **Links**: Update social links in `Hero.tsx`, `Contact.tsx`, and `Footer.tsx`
- **Profile Photo**: Replace the DR initials placeholder in `Hero.tsx` with an `<Image>` component

## 📁 Structure

```
src/
├── app/             # Next.js App Router
├── components/
│   ├── ui/          # Reusable UI components
│   └── sections/    # Page sections
└── data/            # Content data files
```

## ✨ Features

- Animated loading screen
- Sticky glassmorphism navbar with mobile menu
- Particle canvas hero with typing animation
- Animated skill progress bars
- Filterable project grid with modal details
- Glowing timeline experience section
- Terminal-inspired coding section
- Glassmorphism contact form
- Dark/light theme toggle
- Custom glowing cursor
- SEO optimized
- Fully responsive
