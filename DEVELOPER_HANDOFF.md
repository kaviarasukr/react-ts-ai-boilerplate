# Developer Handoff Guide

> **Boilerplate Status:** This document covers integration patterns, deployment, and the switch from mock/placeholder data to real APIs.
> Replace `{{APP_NAME}}`, `{{API_BASE_URL}}`, etc. with your actual values before sharing.

---

## Table of Contents

1. [API Endpoints Needed](#1-api-endpoints-needed)
2. [Files to Modify per Integration](#2-files-to-modify-per-integration)
3. [Files That Must Never Be Touched](#3-files-that-must-never-be-touched)
4. [Environment Variables Setup](#4-environment-variables-setup)
5. [Azure Static Web Apps Deployment](#5-azure-static-web-apps-deployment)
6. [Switching from Mock Data to Real API](#6-switching-from-mock-data-to-real-api)

---

## 1. API Endpoints Needed

This is a boilerplate template. The endpoints below are **common patterns** — replace with your actual API contract. Each container component will call one or more of these.

### Authentication
| Method | Endpoint | Payload | Response | Used By |
|--------|----------|---------|----------|---------|
| POST | `/auth/login` | `{ email, password }` | `{ token, user }` | Login form container |
| POST | `/auth/logout` | — | `204` | Nav/session container |
| POST | `/auth/refresh` | `{ refreshToken }` | `{ token }` | `api.service.ts` interceptor |
| POST | `/auth/register` | `{ email, password, name }` | `{ user }` | Register form container |
| POST | `/auth/forgot-password` | `{ email }` | `204` | Forgot password container |

### User / Profile
| Method | Endpoint | Payload | Response | Used By |
|--------|----------|---------|----------|---------|
| GET | `/users/me` | — | `User` | Profile/Avatar container |
| PUT | `/users/me` | `Partial<User>` | `User` | Profile edit container |
| PATCH | `/users/me/password` | `{ current, next }` | `204` | Password change container |

### Core Business Resources *(replace with your domain)*
| Method | Endpoint | Payload | Response | Used By |
|--------|----------|---------|----------|---------|
| GET | `/items` | `?page&limit&search` | `PaginatedResponse<Item>` | DataTable container |
| GET | `/items/:id` | — | `Item` | Detail view container |
| POST | `/items` | `Item` | `Item` | Create form container |
| PUT | `/items/:id` | `Item` | `Item` | Edit form container |
| DELETE | `/items/:id` | — | `204` | Delete dialog container |

### Lookup / Reference Data
| Method | Endpoint | Response | Used By |
|--------|----------|---------|---------|
| GET | `/enums/categories` | `Category[]` | Select/Combobox containers |
| GET | `/enums/statuses` | `Status[]` | Badge/filter containers |

> **Tip:** Add endpoints to this table as the backend contract is finalised. Each row maps 1:1 to a service method you will write in `src/app/services/`.

---

## 2. Files to Modify per Integration

### Step-by-step: adding a new feature (e.g. "Items list")

#### a. Create a service
**File to create:** `src/app/services/item.service.ts`

```typescript
import api from './api.service';
import type { Item, PaginatedResponse } from '../types';

export const itemService = {
  list: (page = 1, limit = 20) =>
    api.get<PaginatedResponse<Item>>(`/items?page=${page}&limit=${limit}`),

  getById: (id: string) =>
    api.get<Item>(`/items/${id}`),

  create: (payload: Omit<Item, 'id'>) =>
    api.post<Item>('/items', payload),

  update: (id: string, payload: Partial<Item>) =>
    api.put<Item>(`/items/${id}`, payload),

  remove: (id: string) =>
    api.del<void>(`/items/${id}`),
};
```

**Then export it:** `src/app/services/index.ts`
Add: `export { itemService } from './item.service';`

---

#### b. Create a hook
**File to create:** `src/app/hooks/useItems.ts`

```typescript
import { useState, useEffect } from 'react';
import { itemService } from '../services';
import type { AsyncState } from '../../ui-generated/types';
import type { Item } from '../types';

export function useItems(page: number) {
  const [state, setState] = useState<AsyncState<Item[]>>({
    data: null,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;
    setState(s => ({ ...s, isLoading: true, error: null }));
    itemService.list(page)
      .then(res => { if (!cancelled) setState({ data: res.data.items, isLoading: false, error: null }); })
      .catch(err => { if (!cancelled) setState({ data: null, isLoading: false, error: err.message }); });
    return () => { cancelled = true; };
  }, [page]);

  return state;
}
```

**Then export it:** `src/app/hooks/index.ts`
Add: `export { useItems } from './useItems';`

---

#### c. Create a container
**File to create:** `src/app/components/ItemsTableContainer.tsx`

```typescript
import React from 'react';
import { useItems } from '../hooks';
// import { DataTable } from '../../ui-generated'; // once generated

export function ItemsTableContainer() {
  const { data, isLoading, error } = useItems(1);

  if (isLoading) return <p>Loading…</p>;
  if (error)     return <p>Error: {error}</p>;

  // return <DataTable rows={data ?? []} columns={columns} />;
  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}
```

---

#### d. Add domain types
**File to modify:** `src/app/types/index.ts`

```typescript
export interface Item {
  id: string;
  name: string;
  status: string;
  createdAt: string;
}
```

---

#### e. Update the manifest (if wiring a generated component)
**File to modify:** `src/ui-generated/manifest.ts`

Change `status` from `'needs-container'` to `'integrated'` and fill in `containerPath`:

```typescript
{
  name: 'DataTable',
  status: 'integrated',
  containerPath: 'src/app/components/ItemsTableContainer.tsx',
  // ...rest unchanged
}
```

---

### Summary table — which file to touch for each concern

| Concern | File(s) to modify |
|---------|-------------------|
| New API endpoint | `src/app/services/<feature>.service.ts` → export in `src/app/services/index.ts` |
| Reusable data logic | `src/app/hooks/use<Feature>.ts` → export in `src/app/hooks/index.ts` |
| Wiring UI to data | `src/app/components/<Feature>Container.tsx` |
| New domain types | `src/app/types/index.ts` |
| Register integrated component | `src/ui-generated/manifest.ts` (status + containerPath only) |
| Global env / base URL | `.env.local` |
| Auth token injection | `src/app/services/api.service.ts` — add `Authorization` header in the `headers` block |

---

## 3. Files That Must Never Be Touched

These files are either auto-generated or foundational contracts. Editing them manually will cause regressions.

| File / Folder | Reason |
|---------------|--------|
| `src/ui-generated/components/*.generated.tsx` | AI-owned; regenerated on design changes — any manual edit will be overwritten |
| `src/ui-generated/types/index.ts` | Shared prop contract between AI and developer layers; only extend via `src/app/types/index.ts` |
| `src/ui-generated/index.ts` | Barrel managed by generation workflow |
| `src/styles/theme.css` | Design-system tokens — change only via Figma variables sync |
| `src/styles/fonts.css` | Typography baseline |
| `src/styles/index.css` | Style import orchestrator |
| `tsconfig.json` | Strict mode must remain on; changing paths breaks the two-zone model |
| `public/index.html` | CRA entry point — only touch for meta tags |
| `src/index.tsx` | App bootstrap; never add business logic here |

> **Rule of thumb:** if the file lives in `src/ui-generated/` or `src/styles/` (except `overrides.css`), do not edit it manually.

---

## 4. Environment Variables Setup

Create React App exposes only variables prefixed with `REACT_APP_`.

### Required variables

| Variable | Description | Example |
|----------|-------------|---------|
| `REACT_APP_API_BASE_URL` | Base URL for all API calls | `https://api.yourapp.com` |

### Optional / tooling variables

| Variable | Description | Example |
|----------|-------------|---------|
| `REACT_APP_ENV` | Runtime environment label | `production` |
| `FIGMA_API_KEY` | Figma token for design sync scripts | `figd_…` |
| `FIGMA_DESIGN_SYSTEM_URL` | Figma design system file URL | `https://www.figma.com/file/…` |
| `NGROK_AUTH_TOKEN` | ngrok tunnel for local preview sharing | `2abc…` |

### Setup steps

```bash
# 1. Copy the example file
cp .env.example .env.local

# 2. Fill in your values (.env.local is git-ignored)
REACT_APP_API_BASE_URL=https://api.yourapp.com

# 3. Restart the dev server — CRA does NOT hot-reload env changes
npm start
```

### Where the base URL is consumed

`src/app/services/api.service.ts` line ~10:

```typescript
const BASE_URL = process.env.REACT_APP_API_BASE_URL ?? '';
```

An empty string means requests go to the same origin (useful for Azure Static Web Apps proxy — see section 5).

### Adding an auth token

In `src/app/services/api.service.ts`, locate the `buildHeaders` block and add:

```typescript
const token = localStorage.getItem('auth_token');
if (token) headers['Authorization'] = `Bearer ${token}`;
```

---

## 5. Azure Static Web Apps Deployment

### Prerequisites

- Azure account with a Static Web Apps resource created
- GitHub Actions (or Azure DevOps) CI/CD
- `REACT_APP_API_BASE_URL` set as an application setting in Azure (or use the built-in API proxy)

---

### Step 1 — Create `staticwebapp.config.json`

Place this file in the project root (next to `package.json`):

```json
{
  "routes": [
    {
      "route": "/api/*",
      "allowedRoles": ["anonymous"]
    },
    {
      "route": "/*",
      "serve": "/index.html",
      "statusCode": 200
    }
  ],
  "navigationFallback": {
    "rewrite": "/index.html",
    "exclude": ["/images/*.{png,jpg,gif,ico}", "/css/*", "/js/*"]
  },
  "responseOverrides": {
    "404": {
      "rewrite": "/index.html",
      "statusCode": 200
    }
  },
  "globalHeaders": {
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Content-Security-Policy": "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'"
  },
  "mimeTypes": {
    ".json": "text/json"
  }
}
```

> The `/*` → `index.html` fallback is essential for React Router to work on deep links.

---

### Step 2 — Add GitHub Actions workflow

Create `.github/workflows/azure-static-web-apps.yml`:

```yaml
name: Azure Static Web Apps CI/CD

on:
  push:
    branches: [master]
  pull_request:
    types: [opened, synchronize, reopened, closed]
    branches: [master]

jobs:
  build_and_deploy:
    if: github.event_name == 'push' || (github.event_name == 'pull_request' && github.event.action != 'closed')
    runs-on: ubuntu-latest
    name: Build and Deploy

    steps:
      - uses: actions/checkout@v4

      - name: Build and Deploy
        uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
          repo_token: ${{ secrets.GITHUB_TOKEN }}
          action: upload
          app_location: "/"           # Root of repo
          api_location: ""            # Leave empty if no Azure Functions API
          output_location: "build"    # CRA output folder

        env:
          REACT_APP_API_BASE_URL: ${{ secrets.REACT_APP_API_BASE_URL }}

  close_pull_request:
    if: github.event_name == 'pull_request' && github.event.action == 'closed'
    runs-on: ubuntu-latest
    name: Close Pull Request

    steps:
      - name: Close Pull Request
        uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
          action: close
```

---

### Step 3 — Set GitHub secrets

In your GitHub repo → **Settings → Secrets and variables → Actions**, add:

| Secret | Value |
|--------|-------|
| `AZURE_STATIC_WEB_APPS_API_TOKEN` | From Azure Portal → Static Web App → Manage deployment token |
| `REACT_APP_API_BASE_URL` | Your production API base URL |

---

### Step 4 — Configure API proxy (optional but recommended)

If your API is a separate Azure service, add a proxy rule to `staticwebapp.config.json` to avoid CORS issues:

```json
"routes": [
  {
    "route": "/api/*",
    "rewrite": "https://your-backend.azurewebsites.net/api/*"
  }
]
```

Then set `REACT_APP_API_BASE_URL=` (empty) so all fetch calls go to `/api/…` on the same origin.

---

### Step 5 — Verify deployment

```bash
# Local production build test before pushing
npm run build
npx serve -s build   # Install serve: npm i -g serve

# Check for TypeScript errors
npx tsc --noEmit

# Check for lint errors
npx eslint src --ext .ts,.tsx
```

---

## 6. Switching from Mock Data to Real API

The boilerplate ships with no mock layer by design — all components use `AsyncState<T>` from `src/ui-generated/types/index.ts`. The recommended pattern is to add mocks only inside hooks during development, then remove them.

### Pattern: mock-first hook

```typescript
// src/app/hooks/useItems.ts

const MOCK_ITEMS: Item[] = [
  { id: '1', name: 'Sample Item', status: 'active', createdAt: '2026-01-01' },
];

const USE_MOCK = process.env.REACT_APP_USE_MOCK === 'true';

export function useItems(page: number) {
  const [state, setState] = useState<AsyncState<Item[]>>({
    data: USE_MOCK ? MOCK_ITEMS : null,
    isLoading: !USE_MOCK,
    error: null,
  });

  useEffect(() => {
    if (USE_MOCK) return;           // ← remove this block when real API is ready

    let cancelled = false;
    itemService.list(page)
      .then(res => { if (!cancelled) setState({ data: res.data.items, isLoading: false, error: null }); })
      .catch(err => { if (!cancelled) setState({ data: null, isLoading: false, error: err.message }); });
    return () => { cancelled = true; };
  }, [page]);

  return state;
}
```

**.env.local** during development:
```
REACT_APP_USE_MOCK=true
```

**.env.local** when switching to real API:
```
REACT_APP_USE_MOCK=false
REACT_APP_API_BASE_URL=https://api.yourapp.com
```

---

### Checklist: switching to real API

- [ ] `REACT_APP_API_BASE_URL` is set in `.env.local` (local) and Azure secrets (production)
- [ ] Auth token is injected in `src/app/services/api.service.ts` `Authorization` header
- [ ] Each hook has the `USE_MOCK` guard removed (or `REACT_APP_USE_MOCK=false`)
- [ ] Error states in every container render a user-facing message (not `undefined`)
- [ ] Loading states use `Skeleton` generated component (not blank space)
- [ ] `npm run build` passes with zero TypeScript or ESLint errors
- [ ] Network requests visible in browser DevTools with correct base URL
- [ ] CORS is configured on the API (or proxy rule added to `staticwebapp.config.json`)
- [ ] Manifest entries updated to `status: 'integrated'` for all wired containers

---

## Quick Reference

```
src/
├── app/                        ← YOUR ZONE — edit freely
│   ├── services/               ← Add *.service.ts files here
│   │   ├── api.service.ts      ← Base HTTP client (add auth header here)
│   │   └── index.ts            ← Export new services here
│   ├── hooks/                  ← Add use*.ts hooks here
│   │   └── index.ts            ← Export new hooks here
│   ├── components/             ← Add *Container.tsx files here
│   └── types/
│       └── index.ts            ← Add domain interfaces here
│
└── ui-generated/               ← AI ZONE — do not edit manually
    ├── components/*.generated.tsx
    ├── types/index.ts          ← Prop contracts (read-only)
    ├── manifest.ts             ← Update status/containerPath only
    └── index.ts                ← Barrel (auto-managed)
```
