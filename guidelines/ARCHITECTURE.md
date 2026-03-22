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

---

## Figma Output File

{{FIGMA_OUTPUT_FILE_URL}}
<!-- Configured value: https://www.figma.com/design/FGQhNSwdcoP8kxKwJn6yB5/my-app—Generated-UI -->

Rules:
- ONLY create a new Figma page when explicitly told to
- Keywords that trigger new page: "new screen", "new page", "new flow"
- Without those keywords — update the existing page only
- Never auto-create pages on your own decision
- Page naming: "01 - Login", "02 - Dashboard" etc
- Each page has desktop (1440px) and mobile (375px) frames
- Design system tokens from: {{FIGMA_DESIGN_SYSTEM_URL}}
- Only create new Figma FILE if explicitly told "start a new file"

---

## Figma Variables & Design System Rules

Always use variables from the design system file:
{{FIGMA_DESIGN_SYSTEM_URL}}
<!-- Configured value: https://www.figma.com/design/4lw5rOErGID8U4pG1l5nes/design-System-shadcn -->

### Colors
- Never hardcode hex values in Figma — always assign color variables
- Always assign variables for:
  - Fill colors → use color variables (background, foreground, primary etc)
  - Stroke/border → use border color variables
  - Text → use text color variables (foreground, muted-foreground etc)
  - Icons → use icon color variables

### Typography
- Always use text styles from the design system
- Never hardcode font size, weight or line height
- Always assign typography variables for every text element

### Spacing & Sizing
- Always use spacing variables for padding and gap
- Follow 8px grid — spacing values: 4, 8, 12, 16, 24, 32, 40, 48, 64
- Always use radius variables for border radius
- Never hardcode spacing values

### Components
- Always use components from the design system file when available
- Always use component instances — never detach components
- Always use the correct component variant (size, state, type)
- If a component doesn't exist in design system — build it using variables

### States
- Always create variants for: Default, Hover, Focus, Disabled, Error
- Always use variable modes for light and dark mode
- Never duplicate styles — always reference variables
