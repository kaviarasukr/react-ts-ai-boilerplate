/**
 * src/app/types/index.ts
 * Developer-owned type extensions and application-level TypeScript interfaces.
 * Extend or augment shared types from src/ui-generated/types/ here.
 *
 * Rules:
 *   - NEVER modify src/ui-generated/types/ — extend here instead
 *   - Import base types from ui-generated and re-export extended versions
 *   - Add any app-specific domain models, API response shapes, and enums here
 */

// ─── Re-exports from ui-generated (for convenience) ───────────────────────────
export type {
  AsyncState,
  NavItem,
  ToastNotification,
} from '../../ui-generated/types';

export { ThemeMode, AlertSeverity } from '../../ui-generated/types';

// ─── Application Domain Types ─────────────────────────────────────────────────

/**
 * Generic paginated API response wrapper.
 * Use this as the shape for list endpoints that return paginated data.
 */
export interface PaginatedResponse<T> {
  /** Array of items for the current page */
  items: T[];
  /** Total number of items across all pages */
  total: number;
  /** Current page number (1-indexed) */
  page: number;
  /** Number of items per page */
  pageSize: number;
  /** Whether there are more pages after this one */
  hasNextPage: boolean;
}

/**
 * Standard API error response shape from the server.
 * Maps to the error body returned by backend endpoints.
 */
export interface ServerError {
  /** Machine-readable error code */
  code: string;
  /** Human-readable error description */
  message: string;
  /** Optional field-level validation errors (key = field name) */
  fieldErrors?: Record<string, string[]>;
}

// ─── Auth Types ───────────────────────────────────────────────────────────────

// TODO: Define auth/user types here when authentication is implemented.
// Example:
// export interface User { id: string; name: string; email: string; role: UserRole; }
// export enum UserRole { Admin = 'admin', Editor = 'editor', Viewer = 'viewer' }

// ─── Route Types ──────────────────────────────────────────────────────────────

/**
 * Application route definition — used to build nav and protected route wrappers.
 */
export interface AppRoute {
  /** Unique route key */
  key: string;
  /** URL path */
  path: string;
  /** Page title for <title> and breadcrumbs */
  title: string;
  /** Whether authentication is required to access this route */
  requiresAuth: boolean;
  /** Optional icon key from lucide-react */
  icon?: string;
}
