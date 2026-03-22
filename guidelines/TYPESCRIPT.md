# TypeScript Guidelines

- Always use TypeScript — never `.js` files
- Never use `any` type — always be explicit
- Always define props interfaces above the component
- Always use proper return types on all functions
- Always use optional chaining `?.` and nullish coalescing `??`
- Always use enums for fixed value sets
- Always use generics where reusability is needed
- Never use `// @ts-ignore` — fix the actual error

---

## Interfaces

- Always add JSDoc above every interface:

```tsx
/** Button component props */
interface ButtonProps {
  /** Label text shown inside button */
  label: string;
  /** Called when button is clicked */
  onClick: () => void;
}
```

- Always export the component's props interface alongside the component
- Shared interfaces live in `src/ui-generated/types/` (AI-owned)
- App-level extensions live in `src/app/types/` (developer-owned)
- Never duplicate an interface — extend or re-export instead

---

## Generics

- Use generics wherever a function or component can serve multiple types:

```tsx
// Good
function fetchData<T>(url: string): Promise<T> { ... }

// Bad
function fetchData(url: string): Promise<unknown> { ... }
```

---

## Enums

Use enums for any fixed set of values:

```tsx
export enum ButtonVariant {
  Primary   = 'primary',
  Secondary = 'secondary',
  Ghost     = 'ghost',
}
```
