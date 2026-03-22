# Architecture Guidelines

## Folder Structure — Two-Zone Ownership Model

```
src/
├── ui-generated/                  ← AI-OWNED (safe to regenerate)
│   ├── components/                ← Presentational *.generated.tsx files
│   ├── types/                     ← Shared TypeScript interfaces (the contract)
│   ├── manifest.ts                ← Component registry
│   └── index.ts                   ← Public barrel exports
│
├── app/                           ← DEVELOPER-OWNED (never overwrite)
│   ├── App.tsx                    ← Main entry point
│   ├── components/                ← Container components + standalone
│   │   └── *Container.tsx         ← Business logic wrappers
│   ├── hooks/                     ← Custom React hooks
│   ├── services/                  ← API service layer
│   ├── types/                     ← Developer type extensions
│   └── utils/                     ← Helper functions
│
├── styles/                        ← DESIGN SYSTEM
│   ├── theme.css                  ← CSS variables (light + dark mode)
│   ├── fonts.css                  ← Font imports
│   ├── overrides.css              ← Developer custom CSS only
│   └── index.css                  ← Import orchestrator
│
└── assets/                        ← Images, icons, static files
```

---

## Component Architecture — How AI + Developer Code Connect

```
AI Zone (ui-generated)        Contract (props)         Developer Zone (app)
┌─────────────────────┐      ┌──────────────────┐     ┌─────────────────────┐
│ Button.generated.tsx│ ←──  │ ButtonGenerated  │ ──► │ ButtonContainer.tsx │
│                     │      │ Props interface  │     │ - business logic    │
│ Pure UI only        │      │ - label: string  │     │ - API calls         │
│ No API calls        │      │ - onClick: fn    │     │ - state management  │
│ CSS vars only       │      │ - disabled: bool │     │ - passes props down │
└─────────────────────┘      └──────────────────┘     └─────────────────────┘
```

### Layer Responsibilities

| Layer | Responsibility | Can Import From |
|---|---|---|
| `*.generated.tsx` | Render UI, local UI state only | `lucide-react`, `ui-generated/types`, CSS vars |
| `*Container.tsx` | Business logic, API, routing | `ui-generated`, `app/hooks`, `app/services` |
| `use*.ts` hooks | Reusable data-fetching + state | `app/services`, `ui-generated/types` |
| `*.service.ts` | Raw HTTP calls only | `api.service.ts`, `ui-generated/types` |

---

## Component Manifest Rules

- Always update `src/ui-generated/manifest.ts` when generating a new component
- New components start with `status: 'needs-container'`
- After developer creates container → update to `status: 'integrated'`
- Manifest tracks: generated path, container path, status, contractProps

---

## Developer Integration Protection

- NEVER modify `src/app/services/**` unless explicitly asked
- NEVER modify `src/app/hooks/**` unless explicitly asked
- NEVER change existing component props — only extend them
- NEVER break existing TypeScript interfaces
- ALWAYS extend types in `src/app/types/` — never in `src/ui-generated/types/`
- ALWAYS add new code — never replace working code without asking first
- ALWAYS warn developer if a change might affect other parts of the app
