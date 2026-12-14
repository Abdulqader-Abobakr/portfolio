# Abdulqader Al-Shakliah — Personal Website

Bilingual (**English LTR** / **Arabic RTL**) personal business website for **Abdulqader Al-Shakliah** (**عبدالقادر الشكلية**), Software Developer — built with Next.js App Router, pure JavaScript, CSS Modules, and static export.

## Highlights

- **Bilingual (EN / AR):** Full English (LTR) and Arabic (RTL) localization with dedicated typography (`Newsreader` + `IBM Plex Sans` for English; `Noto Naskh Arabic` + `IBM Plex Sans Arabic` for Arabic), localized document metadata, and language-aware hero portraits.
- **Light & Dark Themes:** Respects OS `prefers-color-scheme` on first visit, persists manual theme selection in `localStorage`, and applies theme + direction before hydration to prevent visual flash.
- **Minimal Editorial Design System:** Centralized CSS custom properties in `app/styles/tokens.css`, reusable layout/typography primitives in `app/styles/primitives.css`, and an internal design specimen page at `/design-system`.
- **Modular Sections:** Hero, Services (with inquiry pre-selection), Selected Work (with inline screenshot switcher and keyboard-accessible lightbox), Capabilities & Stack, Experience, About, Working Process, Contact (direct links + localized inquiry form), and Footer.
- **Static Export:** Configured with `output: 'export'` so `npm run build` outputs a self-contained static site to `out/`.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, static export)
- **UI:** React 19, JavaScript
- **Styling:** CSS Modules + CSS custom properties (no external CSS framework)
- **Linting:** ESLint (`eslint-config-next`)

## Project Structure

```text
app/
├── components/        # Modular page sections and UI components
├── context/           # LanguageContext (EN/AR) and ThemeContext (Light/Dark)
├── data/              # Shared site constants and content exports
├── design-system/     # Internal typography, color, and component specimen (/design-system)
├── i18n/              # English (en.js) and Arabic (ar.js) content dictionaries
├── styles/            # Design tokens, base resets, and reusable primitives
├── icon.png           # App favicon
├── layout.js          # Root layout, fonts, metadata, and pre-hydration theme/lang script
└── page.js            # Homepage entry point
public/
└── images/            # Active portraits and optimized WebP project screenshots (work/)
```

## Getting Started

```bash
# Install dependencies
npm install

# Run the local development server (http://localhost:3000)
npm run dev

# Run ESLint checks
npm run lint

# Build the static production export into out/
npm run build
```

## Local CV File

`CV.pdf` is listed in `.gitignore` so personal documents are not committed to Git. To include the downloadable CV in your local server or static `out/` build, place your file at:

```text
public/CV.pdf
```

before running `npm run build`.
