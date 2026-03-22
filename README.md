# {{APP_NAME}} — React + TypeScript + shadcn Boilerplate

A production-ready boilerplate for AI-assisted UI development. Designed so AI tools generate
clean, isolated UI components while developers retain full control of business logic.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Design System | shadcn/ui |
| Styling | CSS Custom Properties (no Tailwind runtime) |
| Font | Inter |
| Icons | lucide-react |
| Tunnel | ngrok |
| AI Tools | Claude Code, Codex, Stitch |

---

## Two-Zone Architecture

The core idea: **AI writes UI. Developers write logic. Neither breaks the other.**

```
src/
├── ui-generated/        ← AI ZONE — safe to regenerate any time
│   ├── components/      ← *.generated.tsx — pure presentational UI
│   ├── types/           ← TypeScript prop interfaces (the contract)
│   ├── manifest.ts      ← Registry of every generated component
│   └── index.ts         ← Barrel exports
│
└── app/                 ← DEVELOPER ZONE — never overwritten by AI
    ├── components/      ← *Container.tsx — business logic wrappers
    ├── hooks/           ← Custom React hooks
    ├── services/        ← API calls
    └── types/           ← App-level type extensions
```

### How It Works

```
AI generates:                     Developer wires up:
Button.generated.tsx   ──────►   ButtonContainer.tsx
  - renders the button              - handles onClick API call
  - uses CSS variables              - manages loading state
  - follows Figma exactly           - passes data as props
  - NO business logic               - NO styling decisions
```

The **manifest** (`src/ui-generated/manifest.ts`) tracks every component:
- `needs-container` → AI generated it, developer hasn't wired it yet
- `integrated` → fully connected and in use

---

## How AI Generates UI Without Breaking Developer Code

1. AI reads `CLAUDE.md` and all files in `guidelines/` for project rules
2. AI reads the Figma design system for exact tokens (colors, spacing, type)
3. AI generates a `*.generated.tsx` file — pure UI, no API calls, CSS vars only
4. AI updates `manifest.ts` and exports from `index.ts`
5. Developer creates a `*Container.tsx` to add logic
6. AI never touches the container — only the generated file

The prop interface (in `src/ui-generated/types/`) is the contract between both zones.
AI can regenerate the UI component any time without affecting the container.

---

## Compatible AI Tools

| Tool | How to use |
|---|---|
| **Claude Code** | `.mcp.json` + `CLAUDE.md` — reads all guidelines automatically |
| **Codex** | Use `CLAUDE.md` as system prompt, point at `guidelines/` folder |
| **Stitch** | Connect to Figma file, use design system URL for variables |

---

## Quick Start in 5 Steps

**1. Clone and enter the project**
```bash
git clone <repo-url> my-app && cd my-app
```

**2. Run the setup wizard**
```cmd
scripts\setup.bat
```
Enter your app name, Figma API key, Figma URLs, and ngrok token when prompted.

**3. Start the development environment**
```cmd
start.bat
```
Opens npm and ngrok in separate windows automatically.

**4. Open in your AI tool**
```bash
claude  # Claude Code reads CLAUDE.md automatically
```

**5. Ask AI to generate a component**
```
Generate a Login screen with email + password inputs and a submit button,
following the Figma design system.
```

The AI generates the component, updates the manifest, and confirms the app still runs.

---

## Project Files

| File | Purpose |
|---|---|
| `CLAUDE.md` | AI context — master index and golden rules |
| `SETUP.md` | Detailed setup instructions |
| `guidelines/` | All coding, styling, and workflow rules |
| `.env.example` | Required environment variables template |
| `scripts/setup.bat` | Interactive setup wizard |
| `start.bat` | Launch npm + ngrok together |
| `src/styles/theme.css` | All design tokens as CSS variables |
| `src/ui-generated/manifest.ts` | Component registry |

---

## Environment Variables

Copy `.env.example` to `.env` and fill in:

```env
FIGMA_API_KEY=your_figma_api_key_here
FIGMA_DESIGN_SYSTEM_URL=your_figma_design_system_url_here
FIGMA_OUTPUT_FILE_URL=your_figma_output_file_url_here
NGROK_AUTH_TOKEN=your_ngrok_token_here
APP_NAME=your_app_name_here
```

---

## License

MIT — use freely for personal and commercial projects.
