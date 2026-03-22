# Setup Guide — React + TypeScript + shadcn Boilerplate

## What This Is

A production-ready boilerplate for AI-assisted UI development with a two-zone architecture:
- **AI Zone** (`src/ui-generated/`) — generated components, safe to regenerate
- **Developer Zone** (`src/app/`) — business logic, never overwritten by AI

---

## Step 1 — Clone or Copy the Boilerplate

```bash
git clone <this-repo-url> my-new-app
cd my-new-app
```

Or download as ZIP and rename the folder.

---

## Step 2 — Run the Automated Setup Script

The setup script handles everything interactively:

```cmd
scripts\setup.bat
```

It will ask for all required values and configure the project automatically. Skip to **Step 8** if using the script.

---

## Step 3 — Configure Your Figma Design System URL

1. Open your Figma design system file
2. Copy the file URL from the browser (e.g. `https://www.figma.com/design/XXXX/...`)
3. Paste it into `.env` as `FIGMA_DESIGN_SYSTEM_URL`
4. Replace `{{FIGMA_DESIGN_SYSTEM_URL}}` in these files:
   - `CLAUDE.md`
   - `guidelines/ARCHITECTURE.md`
   - `guidelines/DESIGN_SYSTEM.md`
   - `guidelines/SESSION_START.md`

---

## Step 4 — Configure Your Figma Output File URL

1. Create a new Figma file for your generated UI (e.g. `my-app — Generated UI`)
2. Copy the URL
3. Paste it into `.env` as `FIGMA_OUTPUT_FILE_URL`
4. Replace `{{FIGMA_OUTPUT_FILE_URL}}` in:
   - `guidelines/ARCHITECTURE.md`

---

## Step 5 — Add Your Figma API Token

1. Go to Figma → Account Settings → Personal Access Tokens
2. Create a new token with read access
3. Add it to `.env` as `FIGMA_API_KEY`
4. Add it to your MCP config:

```json
// .mcp.json
{
  "mcpServers": {
    "figma": {
      "command": "npx",
      "args": ["-y", "figma-developer-mcp", "--figma-api-key=YOUR_TOKEN_HERE", "--stdio"]
    }
  }
}
```

---

## Step 6 — Add Your ngrok Auth Token

1. Sign up at https://ngrok.com and get your auth token
2. Add it to `.env` as `NGROK_AUTH_TOKEN`
3. Authenticate ngrok:

```cmd
ngrok config add-authtoken YOUR_NGROK_TOKEN
```

4. (Optional) Reserve a static URL in the ngrok dashboard and update `start.bat`

---

## Step 7 — Set Your App Name

1. Set `APP_NAME` in `.env`
2. Replace `{{APP_NAME}}` in:
   - `CLAUDE.md` (title line)
   - `package.json` (name field)

---

## Step 8 — Install Dependencies

```bash
npm install
```

---

## Step 9 — Start the Project

**Option A — all-in-one launcher (recommended):**
```cmd
start.bat
```
This opens npm and ngrok in separate terminal windows.

**Option B — manual:**
```bash
# Terminal 1
npm start

# Terminal 2
ngrok http 3000
```

App runs at: http://localhost:3000

---

## Step 10 — Configure Your AI Tool

### Claude Code (recommended)
- `.mcp.json` is read automatically from the project root
- `CLAUDE.md` provides all project context
- Claude reads all `guidelines/` files for rules

### Codex / OpenAI
- Point Codex at `CLAUDE.md` as the system prompt source
- All guideline files in `guidelines/` apply equally

### Stitch (Figma AI)
- Connect to the Figma design system URL in your Figma variables
- Use the output file URL as the target file

---

## Environment Variables Reference

Copy `.env.example` to `.env` and fill in all values:

| Variable | Description |
|---|---|
| `FIGMA_API_KEY` | Figma Personal Access Token |
| `FIGMA_DESIGN_SYSTEM_URL` | URL of your Figma design system file |
| `FIGMA_OUTPUT_FILE_URL` | URL of your Figma generated UI file |
| `NGROK_AUTH_TOKEN` | ngrok authentication token |
| `APP_NAME` | Your application name |
