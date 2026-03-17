# Project Notes

- `devroast` is a code roasting web app being built during the NLW event from Rocketseat.
- Main product page lives in `src/app/page.tsx`; component gallery lives in `src/app/components/page.tsx`.
- Keep the navbar shared in `src/app/layout.tsx`.
- Prefer reusable primitives in `src/components/ui`; keep feature-specific pieces out of `ui`.
- Use composition for UI structure and keep props for visual variants only.
- Use Tailwind semantic tokens from `@theme` instead of raw colors.
- Keep `CodeBlock` server-rendered with Shiki.
- Before finishing UI work, run `npm run format`, `npm run lint`, and `npm run build`.
