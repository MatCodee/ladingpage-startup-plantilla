<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Project Notes

- Package manager is pnpm; use `pnpm install`, `pnpm dev`, `pnpm lint`, and `pnpm build`.
- This is a single Next.js App Router app under `src/app`; the landing page is `src/app/page.tsx` and global styling is `src/app/globals.css`.
- Tailwind CSS v4 is configured through `@import "tailwindcss"` in `globals.css` and `@tailwindcss/postcss` in `postcss.config.mjs`; there is no `tailwind.config.*` file.
- The visual clone intentionally reuses remote assets from `https://www.getnexor.ai` via `<img>` and `<video>` tags to match the source site without backend functionality.
- `src/app/page.tsx` is a client component because it uses `framer-motion`; icons come from `lucide-react`.
- Local OpenCode skills are installed in `.agents/skills/`: `frontend-design` and `web-design-guidelines`. Restart OpenCode if newly installed skills are not available in-session.
