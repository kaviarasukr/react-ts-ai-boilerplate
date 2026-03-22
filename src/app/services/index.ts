/**
 * src/app/services/index.ts
 * Barrel export for all developer-owned API services.
 * Import services from here rather than from individual service files.
 *
 * Usage:
 *   import api, { isApiError } from 'app/services';
 *   import { userService } from 'app/services';  // once user.service.ts is added
 */

// ─── Base HTTP Client ─────────────────────────────────────────────────────────
export { default as api } from './api.service';
export type { ApiResponse, ApiError, RequestOptions } from './api.service';
export { isApiError } from './api.service';

// ─── Feature Services ─────────────────────────────────────────────────────────
// TODO: Export feature-specific services here as they are created.
// Example:
// export { userService } from './user.service';
// export { authService } from './auth.service';
