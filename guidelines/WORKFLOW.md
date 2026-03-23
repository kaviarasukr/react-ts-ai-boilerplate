# Workflow Guidelines

## Auto-Fix Rule

After every file creation or edit:

- Automatically check for TypeScript errors with `npx tsc --noEmit`
- Automatically fix **ALL** errors found without waiting to be asked
- Automatically check for ESLint errors and fix them
- Never leave errors for the user to report back
- Never consider a task done until `npm start` runs without errors
- If `npm start` shows errors in browser, fix them automatically

---

## Generation Workflow

1. Read the Figma design system before generating any UI component
2. Generate `*.generated.tsx` in `src/ui-generated/components/`
3. Add or update the component entry in `src/ui-generated/manifest.ts` with `status: 'needs-container'`
4. Export the component from `src/ui-generated/index.ts`
5. Notify the developer to create a `*Container.tsx` in `src/app/components/`
6. Once the container exists, update manifest status to `'integrated'`

---

## Local Preview & Sharing Verification

After every generation:

1. Check localhost:3000 is running with: `curl -s http://localhost:3000`
2. Check for browser console errors
3. Verify both light and dark mode work
4. Verify mobile responsive layout works

> **Note:** ngrok URL (`https://unexacting-crosby-unswayed.ngrok-free.app`) forwards to localhost:3000 —
> if localhost works, ngrok works automatically.
> Claude does not need to check ngrok separately — localhost check is enough.

---

## Git Commit Message Rules

Every commit message must:
- Start with a prefix: `feat:`, `fix:`, `refactor:`, `style:`, `chore:`, `docs:`
- Be specific about **what** changed and **why**
- Be understandable to a new developer reading it cold
- Format: `"prefix: [component/area] specific description"`

**Good examples:**
- `"feat: [LoginPage] add email/password form with validation and dark mode"`
- `"fix: [manifest] add missing export for LoginPage component"`
- `"chore: [deps] install lucide-react for icon support"`
- `"docs: [DEVELOPER_HANDOFF] add API endpoints and integration guide"`

**Bad examples:**
- `"feat: boilerplate template"` ❌ too vague
- `"updates"` ❌ meaningless
- `"fix stuff"` ❌ no context

Additional rules:
- Always create a Git commit before making major changes
- Always commit after completing each component or feature
- Never force push to the main branch

---

## NPM Commands

| Command | Purpose |
|---|---|
| `npm start` | Run dev server locally |
| `npm run build` | Production build |
| `npm test` | Run test suite |
| `npm run lint` | ESLint check |

---

## Build Quality Checklist

Before marking any task as done:

- [ ] App builds without errors: `npm run build`
- [ ] All TypeScript errors resolved
- [ ] All ESLint warnings resolved
- [ ] `npm start` runs without console errors
- [ ] Tested in both light and dark mode
- [ ] Tested on mobile, tablet, and desktop breakpoints
- [ ] No unused imports, variables, or dead code

---

## After Every Generation — Must Run These Commands

1. `npx tsc --noEmit` — check TypeScript errors
2. `npx eslint src --ext .ts,.tsx` — check ESLint
3. `npm run build` — confirm production build works
4. `npm start` — verify app runs on localhost:3000
5. `git add . && git commit -m "feat: describe what was generated"`

---

## ⚠️ Claude Must Never Do This

- Never finish a task without running `npm start` to verify
- Never leave TypeScript errors unfixed
- Never skip the Git commit after a generation
- Never generate UI without checking localhost preview
- Never close without confirming the app runs correctly
- Never use `npm start` if it is already running — check first

---

## Rollback Commands

| Command | Purpose |
|---|---|
| `git log --oneline` | See version history |
| `git revert HEAD` | Undo last commit safely |
| `git stash` | Temporarily save uncommitted changes |
| `git stash pop` | Restore stashed changes |

---

## Communication Rules

- Always explain what you are about to do before doing it
- Always ask for confirmation before deleting or replacing existing code
- Always summarize all changes after completing a task
- Always ask if unsure about a requirement
- Always suggest better approaches if you see a problem
- Always warn if a change might affect other parts of the app
