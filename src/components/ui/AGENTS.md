# UI Component Patterns

Use these rules for every component created in `src/components/ui`.

## Exports

- Use named exports only.
- Export the component, its variant function, and public prop types from the component file.
- Re-export public UI components from `src/components/ui/index.ts`.
- Prefer individual named exports for each subcomponent, such as `Badge`, `BadgeDot`, and `BadgeLabel`.

## TypeScript

- Extend the native HTML props for the element being wrapped.
- Keep the public props as `NativeProps & VariantProps<typeof componentVariants>`.
- Prefer setting safe native defaults such as `type="button"` for buttons.
- When a component has meaningful internal regions, prefer composition with subcomponents instead of content props like `title`, `description`, `label`, `prefix`, or `dot`.

## Tailwind Variants

- Use `tailwind-variants` for components with variants.
- Put shared visual styles in `base`.
- Model visual differences with `variants`, `defaultVariants`, and optional `compoundVariants`.
- When using `tailwind-variants`, pass `className` directly to the variant function instead of using `twMerge` separately.

## Behavior

- For interactive behavior primitives, prefer `@base-ui/react` over custom accessibility logic.
- Extend the primitive root props when wrapping a Base UI component.
- Keep behavior components small and composable; avoid coupling them to page-specific business logic.

## Styling

- Prefer Tailwind utility classes over custom CSS.
- Use canonical Tailwind syntax when available.
- Keep component styles aligned with the Pencil source when a design reference exists.
- Use Tailwind's default font family utilities like `font-sans` and `font-mono` instead of custom font utility names.
- Keep traditional UI text on the default system sans stack, and reserve `font-mono` for monospaced UI moments.
- Prefer semantic theme utilities from `@theme` like `bg-accent-green`, `text-text-muted`, and `border-border-subtle` instead of raw color classes or ad-hoc hex values.
- Keep code and tabular content left-aligned unless the Pencil design clearly centers it.
- For code rendering, prefer a server component powered by `shiki`.
- Prefer building complex code presentation directly in JSX with Tailwind utilities instead of relying on post-processed global CSS when layout fidelity matters.

## CodeBlock

- Implement `CodeBlock` as a server component.
- Prefer `shiki` token output (`codeToTokens`) when exact control over gutters, line numbers, spacing, and token rendering is needed.
- Treat the window header, line-number gutter, and code column as explicit layout regions in the component markup.
- Keep file name display optional; follow the active Pencil reference for whether it should appear.
- Use semantic theme tokens for all code block surfaces, borders, and text colors.

## File Structure

- One component per file inside `src/components/ui`.
- Keep supporting examples or docs out of the component file.
- Add shared preview usage to `src/app/components/page.tsx` when visual verification is useful.

## Verification

- Run `npm run format`, `npm run lint`, and `npm run build` after creating or changing UI primitives.
