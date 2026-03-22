# Design System Reference
## design-System-shadcn

> **Figma source:** {{FIGMA_DESIGN_SYSTEM_URL}}
> <!-- Configured value: https://www.figma.com/design/4lw5rOErGID8U4pG1l5nes/design-System-shadcn?node-id=605-1271 -->
> **Extracted:** 2026-03-23
> **Font:** Inter (Google Fonts) — the only typeface used across the entire system

---

## Table of Contents

1. [Color Tokens](#1-color-tokens)
2. [Typography](#2-typography)
3. [Spacing](#3-spacing)
4. [Border Radius](#4-border-radius)
5. [Shadows](#5-shadows)
6. [Components & Variants](#6-components--variants)
7. [Usage Rules](#7-usage-rules)

---

## 1. Color Tokens

All tokens are defined in `src/styles/theme.css` and must be consumed via `var(--token)`.
**Never hardcode hex values in components.**

### 1.1 Background & Surface

| Token | Light | Dark | Purpose |
|---|---|---|---|
| `--background` | `#F8FAFC` | `#0a0a0a` | Page background |
| `--background-subtle` | `#F1F5F9` | `#111111` | Subtle section / panel bg |
| `--background-muted` | `#E2E8F0` | `#1a1a1a` | Muted region bg |
| `--surface` | `#FFFFFF` | `#141414` | Card / panel surface |
| `--surface-raised` | `#FFFFFF` | `#1f1f1f` | Elevated card |
| `--surface-overlay` | `#FFFFFF` | `#1f1f1f` | Dropdown / popover surface |
| `--overlay` | `rgba(0,0,0,0.8)` | `rgba(0,0,0,0.85)` | Modal / drawer scrim |

### 1.2 Foreground / Text

| Token | Light | Dark | Purpose |
|---|---|---|---|
| `--foreground` | `#020618` | `#fafafa` | Primary body text |
| `--foreground-muted` | `#62748E` | `#a1a1aa` | Secondary / caption text |
| `--foreground-subtle` | `#94A3B8` | `#71717a` | Placeholder / disabled text |
| `--foreground-inverted` | `#FFFFFF` | `#0a0a0a` | Text on dark/primary surfaces |

### 1.3 Primary (Blue)

| Token | Light | Dark |
|---|---|---|
| `--primary` | `#155DFC` | `#3b9eff` |
| `--primary-hover` | `#1250D6` | `#60b0ff` |
| `--primary-active` | `#0E42B0` | `#7dc0ff` |
| `--primary-subtle` | `#EFF6FF` | `#0f2340` |
| `--primary-accent` | `#BEDBFF` | `#1e3a5f` |
| `--primary-foreground` | `#FFFFFF` | `#ffffff` |

### 1.4 Secondary

| Token | Light | Dark |
|---|---|---|
| `--secondary` | `#F1F5F9` | `#27272a` |
| `--secondary-hover` | `#E2E8F0` | `#3f3f46` |
| `--secondary-active` | `#CBD5E1` | `#52525b` |
| `--secondary-foreground` | `#0F172B` | `#fafafa` |

### 1.5 Semantic Colors

| Semantic | Token | Light bg | Light text | Light subtle | Light accent |
|---|---|---|---|---|---|
| **Destructive** | `--destructive` | `#E7000B` | `#FFFFFF` | `#FEF2F2` | `#FFC9C9` |
| **Success** | `--success` | `#009966` | `#FFFFFF` | `#ECFDF5` | `#A4F4CF` |
| **Warning** | `--warning` | `#E17100` | `#FFFFFF` | `#FFFBEB` | `#FEE685` |
| **Info** | `--info` | `#155DFC` | `#FFFFFF` | `#EFF6FF` | `#BEDBFF` |

Each semantic color has these token variants:
- `--{color}` — primary color
- `--{color}-hover` — hover state
- `--{color}-subtle` — ghost/soft background
- `--{color}-accent` — subtle border or accent fill
- `--{color}-foreground` — text on primary color bg

### 1.6 Border & Input

| Token | Light | Dark |
|---|---|---|
| `--border` | `#E2E8F0` | `#27272a` |
| `--border-strong` | `#CBD5E1` | `#3f3f46` |
| `--border-focus` | `#155DFC` | `#3b9eff` |
| `--input-background` | `#FFFFFF` | `#141414` |
| `--input-border` | `#E2E8F0` | `#3f3f46` |
| `--input-border-focus` | `#155DFC` | `#3b9eff` |
| `--input-border-error` | `#E7000B` | `#f87171` |
| `--input-placeholder` | `#94A3B8` | `#52525b` |

### 1.7 Accent, Muted & Ring

| Token | Light | Dark |
|---|---|---|
| `--accent` | `#F1F5F9` | `#27272a` |
| `--accent-foreground` | `#0F172B` | `#fafafa` |
| `--muted` | `#F1F5F9` | `#27272a` |
| `--muted-foreground` | `#62748E` | `#a1a1aa` |
| `--ring` | `#155DFC` | `#3b9eff` |
| `--ring-offset` | `#F8FAFC` | `#0a0a0a` |

---

## 2. Typography

**Font:** `Inter` (single family across the entire system)
Token: `var(--font-sans)`

### 2.1 Named Text Styles (Figma)

These are the exact text styles defined in the Figma file. Use these combinations
when styling text in generated components.

| Style Name | Size | Weight | Line Height | CSS combo |
|---|---|---|---|---|
| `text-xs/normal` | 12px (`--text-xs`) | 400 (`--font-normal`) | 1.333 (`--leading-xs`) | `0.75rem / 1.333 inter` |
| `text-xs/medium` | 12px | 500 (`--font-medium`) | 1.333 | — |
| `text-xs/semibold` | 12px | 600 (`--font-semibold`) | 1.333 | — |
| `text-sm/normal` | 14px (`--text-sm`) | 400 | 1.4286 (`--leading-sm`) | `0.875rem / 1.4286 inter` |
| `text-sm/medium` | 14px | 500 | 1.4286 | — |
| `text-sm/semibold` | 14px | 600 | 1.4286 | — |
| `text-base/medium` | 16px (`--text-base`) | 500 | 1.5 (`--leading-base`) | `1rem / 1.5 inter` |
| `text-lg/semibold` | 18px (`--text-lg`) | 600 | 1.5556 (`--leading-lg`) | — |
| `text-xl/semibold` | 20px (`--text-xl`) | 600 | 1.4 (`--leading-xl`) | — |
| `text-4xl/semibold` | 36px (`--text-4xl`) | 600 | 1.1111 (`--leading-4xl`) | — |

### 2.2 Font Weights Available

| Token | Value | Usage |
|---|---|---|
| `--font-normal` | 400 | Body text, captions |
| `--font-medium` | 500 | Labels, button text, nav items |
| `--font-semibold` | 600 | Headings, card titles, emphasis |

### 2.3 Font Sizes

| Token | px | Usage |
|---|---|---|
| `--text-xs` | 12px | Badge, label, caption, timestamp |
| `--text-sm` | 14px | Helper text, secondary body, input |
| `--text-base` | 16px | Primary body text |
| `--text-lg` | 18px | Section sub-heading |
| `--text-xl` | 20px | Card title, dialog title |
| `--text-4xl` | 36px | Page hero heading |

---

## 3. Spacing

All spacing tokens follow an **8px base grid**. Values from Figma: 0, 2, 4, 6, 8, 12, 16, 20, 24, 32px.

| Token | rem | px |
|---|---|---|
| `--space-1` | 0.25rem | 4px |
| `--space-2` | 0.5rem | 8px |
| `--space-3` | 0.75rem | 12px |
| `--space-4` | 1rem | 16px |
| `--space-5` | 1.25rem | 20px |
| `--space-6` | 1.5rem | 24px |
| `--space-8` | 2rem | 32px |
| `--space-10` | 2.5rem | 40px |
| `--space-12` | 3rem | 48px |
| `--space-16` | 4rem | 64px |

**Common component paddings from Figma:**
- Input / Button inner padding: `--space-3` (12px) vertical, `--space-4` (16px) horizontal
- Card padding: `--space-6` (24px)
- Section gap: `--space-4` (16px) to `--space-6` (24px)
- Icon gap from label: `--space-2` (8px)

---

## 4. Border Radius

| Token | rem | px | Usage |
|---|---|---|---|
| `--radius` | 0.375rem | 6px | **shadcn base** — most interactive components |
| `--radius-none` | 0 | 0px | No rounding |
| `--radius-xs` | 0.125rem | 2px | Very subtle rounding |
| `--radius-sm` | 0.25rem | 4px | Badge, small tag |
| `--radius-md` | 0.375rem | 6px | Default — Button, Input, Card |
| `--radius-lg` | 0.5rem | 8px | Dialog, Sheet, larger cards |
| `--radius-xl` | 0.75rem | 12px | Overlay, Popover |
| `--radius-2xl` | 1rem | 16px | Large panels |
| `--radius-full` | 9999px | ∞ | Pill badge, Avatar, Toggle thumb |

**Figma radius values used:** 0, 2, 4, 6, 8, 9999px — maps directly to the token scale above.

---

## 5. Shadows

Figma defines two elevation levels. All shadow tokens are in `theme.css`.

| Token | Usage |
|---|---|
| `--shadow-xs` | Subtle input focus ring elevation |
| `--shadow-sm` | Dropdown, select |
| `--shadow-md` | Card, Popover, Combobox |
| `--shadow-lg` | Dialog, Sheet |
| `--shadow-xl` | Full-screen overlays |
| `--shadow-inner` | Inset on pressed states, inputs |

---

## 6. Components & Variants

All components are defined as COMPONENT_SET nodes in Figma.
Each row shows the component name, available property axes, and status in `manifest.ts`.

### Inputs & Forms

| Component | Variants | Sizes | States |
|---|---|---|---|
| **Button** | default, secondary, destructive, outline, ghost, link | sm, default, lg, icon | default, hover, disabled |
| **Input** | — | — | default, filled, disabled |
| **Textarea** | — | — | default, filled, disabled |
| **Checkbox** | — | — | checked (true/false), disabled (true/false) |
| **Radio** | — | — | selected (on/off), disabled |
| **Switch** | — | — | checked (on/off), disabled |
| **Select** | — | — | default, open, disabled |
| **Combobox** | — | — | default, open, disabled |
| **Slider** | — | — | horizontal, vertical |
| **Toggle** | Default, Outline | sm, default, lg | toggled (on/off), disabled |
| **InputOTP** | Left, Middle, Right | — | default, filled |
| **Calendar** | — | — | default, hover, disabled, selected, week |
| **DatePicker** | — | — | default, open |

### Display

| Component | Variants | Notes |
|---|---|---|
| **Alert** | default, destructive | Uses icon slot |
| **Badge** | default, secondary, destructive, outline | Pill shape `--radius-full` |
| **Avatar** | Type: image, text | Fallback to initials |
| **Skeleton** | — | width/height/circle props |
| **Progress** | — | States: none, some, full |
| **Separator** | — | horizontal / vertical |
| **Card** | — | title + description + content + footer |
| **Sonner (Toast)** | default, success, info, warning, error, with-description | Rich-colors mode |

### Overlay

| Component | Notes |
|---|---|
| **Dialog** | Backdrop closes on click (configurable) |
| **AlertDialog** | Destructive confirmation — no backdrop dismiss |
| **Sheet** | Slides from top / right / bottom / left |
| **Drawer** | Bottom drawer with drag handle |
| **Popover** | Anchored to trigger, keyboard-dismissible |
| **HoverCard** | Shown on hover / focus |
| **Tooltip** | Single-line label, delay on open |
| **DropdownMenu** | Keyboard navigation, groups, checkable items |
| **ContextMenu** | Right-click on wrapping children |

### Navigation

| Component | Figma States |
|---|---|
| **Accordion** | closed, hover, open |
| **Tabs** | default, hover, current, disabled |
| **Breadcrumb** | default, page, ellipsis, separator |
| **Pagination** | default, page, ellipsis, previous, next |
| **Menubar** | trigger states: default, open, hover |

### Layout / Data

| Component | Notes |
|---|---|
| **DataTable** | Views: Header Cell, Table Cell, Table Cell - Last, Table Footer |
| **Scrollbar** | Custom styled, hidden until hover |

---

## 7. Usage Rules

### Color
- Always use `var(--token)` — never raw hex/rgb values in component CSS
- For text on `--primary`, use `var(--primary-foreground)` — not `#fff`
- Use `--{semantic}-subtle` for ghost/soft-background states (hover, selected rows, alerts)
- Use `--{semantic}-accent` for subtle borders on semantic-colored surfaces
- Modal/drawer backdrops always use `var(--overlay)`

### Typography
- Default body: `var(--text-sm)` / `var(--font-normal)` / `var(--leading-sm)`
- Labels, buttons: `var(--text-sm)` / `var(--font-medium)`
- Headings: `var(--text-xl)` or `var(--text-4xl)` / `var(--font-semibold)`
- Captions, badges: `var(--text-xs)` / `var(--font-medium)` or `--font-semibold`

### Spacing
- Use token scale: never `margin: 7px` or `padding: 11px`
- Component internal padding: `--space-3` / `--space-4`
- Section-level gaps: `--space-4` to `--space-6`

### Focus & Accessibility
- All interactive elements must have a visible focus ring using `--ring` and `--ring-offset`
- Disabled states: `opacity: 0.5` + `cursor: not-allowed` + `pointer-events: none`
- Minimum touch target: 44×44px (applies to all interactive components)

### Dark Mode
- Light mode: `:root` tokens applied by default
- Dark mode: set `data-theme="dark"` on `<html>` for manual toggle
- System preference: `@media (prefers-color-scheme: dark)` applies automatically when no `data-theme` is set
- Never hard-code dark-only styles in components — all dark values live in `theme.css`
