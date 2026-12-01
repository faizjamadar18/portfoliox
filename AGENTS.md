# Agent notes

Personal portfolio for Faiz Jamadar. TanStack Start + React 19 + Tailwind v4,
deployed on Vercel.

## Layout

- `src/routes/index.tsx` — home page (hero, bio, experience, projects, tech stack, socials).
- `src/routes/projects.tsx` — full project listing.
- `src/lib/data.ts` — all content lives here: experience, projects, `techStack`, socials.
  Content edits almost always mean editing this file, not the components.
- `src/components/home/*` — section components (`ProjectCard`, `Experience`, `NowPlaying`, …).
- `src/styles.css` — theme tokens and global CSS.

## Verification: match the effort to the change

Small, low-risk edits do **not** need the full check suite. Just make the edit and
push — the user prefers speed over ceremony.

**Skip verification entirely for:**

- Copy/text changes (bio, descriptions, project blurbs).
- Reordering or removing entries in `data.ts` arrays (`techStack`, `projects`, `socials`).
- Swapping an image asset in `src/assets/` and updating its import.
- Tailwind class tweaks (spacing, alignment, colors, ordering).
- Any single-file change that cannot affect types or imports.

**Run only what the change can actually break:**

- `npx tsc --noEmit` — only when you add/remove a named import, change a type,
  or touch component props.
- `npm run build` — only for new routes, config changes, dependency updates, or
  anything touching the build pipeline.
- `npx prettier --write <file>` — optional; do it only on files you heavily rewrote.

Never run the whole suite "just to be safe". Never block a push on verification
the user did not ask for.

## Workflow

- The user wants changes pushed straight to `main` (no branches, no PRs) unless
  they say otherwise.
- Commit messages: `type: short description` — `feat`, `fix`, `content`, `chore`.
- Keep edits consistent with the existing structure, naming, and formatting.
