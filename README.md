# Data Scientist Portfolio

A modern, high-performance portfolio crafted with **Astro**, **TypeScript**, and **Anime.js**, following the Atomic Design methodology.

## Getting Started

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Run the development server:
   ```bash
   pnpm run dev
   ```

3. Build for production:
   ```bash
   pnpm run build
   ```

## Architecture (Atomic Design)

- `src/components/atoms`: Smallest building blocks (e.g., Buttons, Icons, standard Graphics).
- `src/components/molecules`: Combinations of atoms into functional chunks (e.g., Project Cards).
- `src/components/organisms`: Distinct sections that shape the UI (e.g., Hero, Navbar, Skills block, Project Grid).
- `src/components/templates`: Layout wrappers that dictate the spatial layout (e.g., BaseLayout).
- `src/pages`: Distinct routes of the application (e.g., index, projects).

## Tech Stack
- **Framework:** Astro 
- **Language:** TypeScript
- **Styling:** Modular CSS with Variables 
- **Animation:** Anime.js
