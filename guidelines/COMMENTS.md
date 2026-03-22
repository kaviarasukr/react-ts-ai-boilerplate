# Code Comments & Documentation Guidelines

## File-Level Comments

Every file must start with a comment describing what it does:

```tsx
/**
 * src/app/components/UserCardContainer.tsx
 * Container for UserCard — fetches user data and passes it to the generated component.
 */
```

---

## Function Comments

Always comment above every function explaining its purpose:

```tsx
/**
 * Fetches the current user's profile from the API.
 * Returns null if the user is not authenticated.
 */
async function fetchUserProfile(): Promise<UserProfile | null> { ... }
```

---

## Section Markers

Mark the start and end of every major section:

```tsx
// ─── Section Name ──────────────────────────────────────────────────────────
// ... code ...
// ─── End Section Name ──────────────────────────────────────────────────────
```

---

## JSDoc on Interfaces

Always add JSDoc above interfaces and above each property:

```tsx
/** Props for the UserCard component */
interface UserCardProps {
  /** Full display name of the user */
  name: string;
  /** URL to the user's avatar image */
  avatarUrl?: string;
  /** Called when the card is clicked */
  onClick: () => void;
}
```

---

## TODO Comments

Leave TODO comments for developer tasks that are out of scope for AI:

```tsx
// TODO: Connect to API endpoint — developer to implement
// TODO: Add server-side validation here
// TODO: Replace with real auth token from context
```

---

## Rules

- Never leave complex logic unexplained
- Never leave commented-out dead code — delete it or add a clear TODO explaining why it's there
- Keep comments current — a stale comment is worse than no comment
