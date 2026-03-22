# Styling Guidelines

## CSS Variables & Theme

- NEVER hardcode colors — always use CSS variables from `theme.css`
- Always use design system color tokens for every color value
- Always use consistent border-radius, shadows, and spacing throughout
- Always follow the 8px grid system for spacing
- All theme tokens are defined in `src/styles/theme.css`

---

## Light & Dark Mode

- Always support both light and dark mode from the start
- Use CSS variables for ALL colors — never hardcode hex values
- Use `prefers-color-scheme` as default behavior
- Allow manual toggle and persist in `localStorage`
- Light mode tokens live on `:root`, dark mode on `[data-theme="dark"]`
- Always test every component in both themes before finishing

```css
:root {
  --background: #ffffff;
  --foreground: #0a0a0a;
  --primary: #0072bc;
}

[data-theme="dark"] {
  --background: #0a0a0a;
  --foreground: #ffffff;
  --primary: #3b9eff;
}
```

---

## Responsiveness

- Always design mobile-first then scale up
- Always support these breakpoints:
  - Mobile:  320px – 767px
  - Tablet:  768px – 1023px
  - Desktop: 1024px – 1440px
  - Wide:    1441px – 1920px
- Always use relative units: `rem`, `%`, `vw`, `vh`
- Always use CSS Grid and Flexbox for layouts
- Always test at all breakpoints before finishing
- Never use fixed widths that break on small screens

---

## Overflow & Layout

- Always check for text overflow — use `text-overflow: ellipsis`
- Always handle long words with `word-break: break-word`
- Always test with long content before finishing
- Never let content overflow its parent unexpectedly
- Always use `max-width` to constrain content on wide screens
- Always check modals, dropdowns, and tooltips don't go off screen

---

## Dropdowns, Modals & Overlays

- Always check viewport boundaries before positioning dropdowns
- Always close on outside click and `Escape` key
- Always trap focus inside open modals
- Always restore focus to the trigger element when modal closes
- Always add a backdrop behind modals
- Always animate open/close (200–300ms smooth transition)
- Always handle scroll lock when modal is open
- Never stack multiple modals

---

## UI Design Rules

- Always maintain visual hierarchy with proper font sizes
- Always add loading, empty, and error states for every component
- Always add hover, focus, active, and disabled states for all interactive elements
- Always add smooth transitions and micro-interactions (150–300ms)
- Minimum touch target size: 44×44px (Fitts's Law)
- Modern, clean, sleek UI — no outdated patterns
