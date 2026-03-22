# Performance Guidelines

- Always lazy load pages and heavy components with `React.lazy` + `Suspense`
- Always optimize images (WebP format, explicit `width` and `height` attributes)
- Never import entire libraries — use tree-shaking imports:

```tsx
// Good
import { debounce } from 'lodash-es';

// Bad
import _ from 'lodash';
```

- Always debounce search inputs and resize handlers
- Always memoize expensive API calls
- Always use loading skeleton states — not just spinners
- Always use `React.memo` for components that receive stable props
- Always use `useCallback` and `useMemo` to avoid unnecessary re-renders

---

## Code Splitting

Page-level components should always be lazy loaded:

```tsx
const Dashboard = React.lazy(() => import('app/pages/Dashboard'));

<Suspense fallback={<PageSkeleton />}>
  <Dashboard />
</Suspense>
```

---

## Bundle Size

- Audit imports — prefer smaller focused packages over large all-in-one libraries
- Use dynamic `import()` for features only needed in certain paths
- Never import icon libraries wholesale — import individual icons:

```tsx
// Good
import { ChevronDown } from 'lucide-react';

// Bad
import * as Icons from 'lucide-react';
```
