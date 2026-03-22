Add this line at the very top of CLAUDE.md:
> ⚠️ NEW SESSION? Read guidelines/SESSION_START.md first before anything else. 

# CLAUDE.md — Project Master Index
# {{APP_NAME}} | React + TypeScript | shadcn Design System

---

## Figma Design System
Reference: {{FIGMA_DESIGN_SYSTEM_URL}}
<!-- Configured value: https://www.figma.com/design/4lw5rOErGID8U4pG1l5nes/design-System-shadcn?node-id=605-1271 -->
Always read Figma before generating any new UI component. Never invent styles that already exist there.

---

## Guidelines

| File | Topic |
|---|---|
| [guidelines/ARCHITECTURE.md](guidelines/ARCHITECTURE.md) | Folder structure, two-zone model, container pattern, manifest rules |
| [guidelines/TYPESCRIPT.md](guidelines/TYPESCRIPT.md) | TypeScript rules, interfaces, generics, enums |
| [guidelines/COMPONENTS.md](guidelines/COMPONENTS.md) | React best practices, atomic design, barrel imports, composition rules |
| [guidelines/STYLING.md](guidelines/STYLING.md) | CSS variables, light/dark mode, responsiveness, overflow, overlays |
| [guidelines/ACCESSIBILITY.md](guidelines/ACCESSIBILITY.md) | WCAG 2.1 AA, UX laws, aria, keyboard navigation |
| [guidelines/PERFORMANCE.md](guidelines/PERFORMANCE.md) | Lazy loading, code splitting, memoization, bundle size |
| [guidelines/VALIDATION.md](guidelines/VALIDATION.md) | Form validation, error handling, input sanitization |
| [guidelines/WORKFLOW.md](guidelines/WORKFLOW.md) | Generation workflow, git commits, npm commands, build checklist |
| [guidelines/COMMENTS.md](guidelines/COMMENTS.md) | JSDoc, section markers, file comments, TODO patterns |

---

## Golden Rules — Never Break These

1. **NEVER edit** files in `src/ui-generated/` manually — they will be overwritten
2. **NEVER hardcode colors** — always use CSS variables from `theme.css`
3. **NEVER put API calls** in generated components — use services/hooks/containers
4. **ALWAYS create a Container** for any generated component needing business logic
5. **NEVER modify** `src/app/services/` or `src/app/hooks/` unless explicitly asked
6. **NEVER rename** existing files or folders
7. **NEVER remove** existing developer comments or logic
8. **ALWAYS ask** before replacing or deleting any existing code
9. **NEVER use** `any` type or `// @ts-ignore` — fix the actual error
10. **ALWAYS update** `src/ui-generated/manifest.ts` when generating a new component

---

## Generation Workflow (Quick Reference)

```
1. Read Figma            → confirm component design
2. Generate component    → src/ui-generated/components/*.generated.tsx
3. Update manifest       → src/ui-generated/manifest.ts  (status: 'needs-container')
4. Export component      → src/ui-generated/index.ts
5. Notify developer      → create *Container.tsx in src/app/components/
6. Mark integrated       → update manifest status to 'integrated'
```
