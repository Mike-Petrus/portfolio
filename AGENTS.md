# AGENTS.md

## Project Overview
Personal developer portfolio for Mike Petrus (MikePetrus.com).
Target audience: hybrid software engineering and game development (gameplay, systems, graphics). Keep the presentation clean and professional for general SWE roles while clearly highlighting game development focus.

## Tech Stack & Constraints
- Use React 19, TypeScript (strict mode), Vite, and Tailwind CSS v4 (`@tailwindcss/vite` plugin with `@import "tailwindcss";`).
- Never create plain `.js` or `.jsx` source files; all application code must be `.ts` or `.tsx`.
- Do not use `any` types unless strictly required by a third-party library boundary.
- Do not install Three.js, React Three Fiber, or heavy animation libraries in v1; keep the layout modular so an interactive 3D canvas can be added in a future phase.
- Keep dependencies minimal; ask before installing new packages.

## Visual Direction
- Dark theme with dark royal purple accents.
- Palette: deep charcoal/obsidian canvas (`#0A090F`), elevated dark surface cards (`#13111C`), subtle muted borders (`#262138`), dark royal purple primary accent (`#5B21B6` / `#6D28D9`), lighter violet hover/focus highlights (`#A78BFA`), crisp off-white primary text (`#F4F3F8`), and cool gray secondary text (`#A19CB2`).
- Prioritize clean typography, generous spacing, high text contrast, and responsive layouts across desktop and mobile.
- Avoid gimmicky neon glows, cluttered backgrounds, or placeholder stock photos.

## Architecture & Content Rules
- Separate all project data (titles, summaries, tech tags, repo links, media paths, and README excerpts) into `src/data/projects.ts` so content can be edited without touching React components.
- Store static downloadable assets (such as `resume.pdf`) in `public/`.
- Build reusable pop-out modals/drawers for featured projects supporting video embeds, image galleries, and rendered Markdown/README sections.

## Verification
- After code edits, run `npm run build` (including TypeScript checking) and fix any errors before reporting completion.
- Keep commits small and scoped to one logical milestone at a time.