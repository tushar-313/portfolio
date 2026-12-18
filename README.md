# Portfolio Website

React + TypeScript + Vite + Tailwind CSS v4 portfolio website.

## Project Structure

```text
├── public/
│   ├── icons/          # SVG UI icons
│   ├── images/         # Static images & illustrations
│   └── favicon.png
├── src/
│   ├── app/            # Application root component
│   ├── components/
│   │   ├── layout/     # Header and Footer
│   │   ├── sections/   # Page sections (Hero, Projects, Experience, Details, About)
│   │   └── ui/         # Reusable UI primitives
│   ├── data/           # Portfolio content and asset registry
│   ├── lib/            # Shared layout & typography class tokens
│   ├── styles/         # Global CSS, @font-face rules, and Tailwind v4 @theme tokens
│   ├── types/          # Shared TypeScript interfaces
│   └── main.tsx        # Vite React entrypoint
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Build for production
- `npm run preview` — Preview the production build locally
- `npm run format` — Format source files with `oxfmt`
