# Component Guidelines

## React Best Practices

- Always use functional components — never class components
- Always use `React.FC<Props>` with a TypeScript interface
- Always use `React.memo` for expensive components
- Always use `useCallback` for event handlers passed as props
- Always use `useMemo` for expensive calculations
- Always use `React.lazy` + `Suspense` for page-level code splitting
- Always add Error Boundaries around major sections
- Keep components small and single-responsibility

---

## Component-Based Approach

- Always build UI as small, reusable components
- Never duplicate UI logic — extract into shared components
- Always check if a component exists before creating a new one
- Always build components to be reused across the entire app
- Follow Atomic Design: Atoms → Molecules → Organisms → Pages
- Always accept a `className` prop for style overrides
- Always export component + props interface together

---

## Splitting & Composition Rules

- Split a component only when it makes logical sense — not based on line count
- Each component should have one clear responsibility
- Extract repeated UI patterns into shared reusable components
- Keep `App.tsx` lightweight — it should only import and compose top-level pages

---

## Import / Export Rules

- Always use barrel imports/exports (`index.ts`) in every folder
- Never import directly from deep paths — always import from the folder index:

```tsx
// Good
import { Button } from 'app/components';

// Bad
import Button from 'app/components/Button/Button.generated';
```
