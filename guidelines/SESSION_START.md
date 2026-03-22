# Session Start Protocol

## Every New Session Must Start With This

When a new session begins, Claude must automatically:

1. Read CLAUDE.md — master index and golden rules
2. Read guidelines/ARCHITECTURE.md — folder structure and two-zone model
3. Read guidelines/DESIGN_SYSTEM.md — extracted Figma design tokens
4. Read guidelines/WORKFLOW.md — generation workflow and auto-fix rules
5. Read guidelines/COMPONENTS.md — component rules and barrel imports
6. Read guidelines/STYLING.md — theme, light/dark mode, responsiveness
7. Read src/ui-generated/manifest.ts — current component registry
8. Read src/styles/theme.css — current CSS variables

## Project Context
- Framework: React + TypeScript
- Design System: shadcn/ui
- Figma File: {{FIGMA_DESIGN_SYSTEM_URL}}
- Local Dev: http://localhost:3000
- Architecture: Two-zone model (ui-generated + app)

## Before Every Task
- Always check manifest.ts to see existing components
- Always check theme.css before using any colors
- Always check if component already exists before creating new one
- Always follow all rules in guidelines/ folder
- Never start coding without reading the above files first

## Auto-Approve
- Always auto-approve bash, npm, npx, git, curl, tsc, eslint commands
- Never ask for permission for these commands
- Always self-fix TypeScript and ESLint errors automatically
- Never consider task done until npm start runs without errors
