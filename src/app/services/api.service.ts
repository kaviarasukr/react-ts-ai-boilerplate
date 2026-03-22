/**
 * src/app/services/api.service.ts
 * Base HTTP client — the single source of truth for all API communication.
 * Wraps the native fetch API with error handling, typed responses,
 * default headers, and a configurable base URL.
 *
 * All other service files (e.g. user.service.ts) should import and use
 * the helpers exported from this file.
 *
 * TODO: Set REACT_APP_API_BASE_URL in your .env file before going to production.
 */

// ─── Configuration ────────────────────────────────────────────────────────────

/** Base URL read from the environment. Falls back to an empty string (same origin). */
const BASE_URL: string = process.env.REACT_APP_API_BASE_URL ?? '';

/** Default request timeout in milliseconds */
const DEFAULT_TIMEOUT_MS = 30_000;

// ─── Types ────────────────────────────────────────────────────────────────────

/** Shape of a successful API response envelope */
export interface ApiResponse<T> {
  /** The parsed response data */
  data: T;
  /** HTTP status code */
  status: number;
  /** Whether the request succeeded (status 200–299) */
  ok: boolean;
}

/** Shape of a failed API response */
export interface ApiError {
  /** Human-readable error message */
  message: string;
  /** HTTP status code, or 0 for network errors */
  status: number;
  /** Raw error detail from the server, if available */
  detail?: unknown;
}

/** Options passed to every request — extends native RequestInit */
export interface RequestOptions extends Omit<RequestInit, 'body'> {
  /** Request body — will be JSON-serialized automatically */
  body?: unknown;
  /** Per-request timeout override in milliseconds */
  timeoutMs?: number;
}

// ─── Internal Helpers ─────────────────────────────────────────────────────────

/**
 * Merges default headers with any headers provided in options.
 * Always sets Content-Type to application/json unless explicitly overridden.
 */
function buildHeaders(options?: RequestOptions): HeadersInit {
  return {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    ...options?.headers,
  };
}

/**
 * Creates an AbortController-based timeout signal.
 * Returns both the signal and a cleanup function to cancel the timer.
 */
function createTimeoutSignal(ms: number): { signal: AbortSignal; clear: () => void } {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  return {
    signal: controller.signal,
    clear: () => clearTimeout(timer),
  };
}

/**
 * Core fetch wrapper. Handles:
 * - Base URL prepending
 * - JSON serialization of request bodies
 * - Timeout via AbortController
 * - Response parsing (JSON or text fallback)
 * - Throwing typed ApiError on non-2xx responses
 */
async function request<T>(
  method: string,
  endpoint: string,
  options?: RequestOptions,
): Promise<ApiResponse<T>> {
  const url = `${BASE_URL}${endpoint}`;
  const timeoutMs = options?.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const { signal, clear } = createTimeoutSignal(timeoutMs);

  const init: RequestInit = {
    method,
    headers: buildHeaders(options),
    signal,
    ...(options?.body !== undefined && { body: JSON.stringify(options.body) }),
  };

  try {
    const response = await fetch(url, init);
    clear();

    // Parse response body — try JSON first, fall back to text
    let data: T;
    const contentType = response.headers.get('Content-Type') ?? '';
    if (contentType.includes('application/json')) {
      data = (await response.json()) as T;
    } else {
      data = (await response.text()) as unknown as T;
    }

    if (!response.ok) {
      const error: ApiError = {
        message: `HTTP ${response.status}: ${response.statusText}`,
        status: response.status,
        detail: data,
      };
      throw error;
    }

    return { data, status: response.status, ok: true };
  } catch (err: unknown) {
    clear();

    // Re-throw typed ApiError as-is
    if (isApiError(err)) throw err;

    // Wrap AbortError (timeout)
    if (err instanceof DOMException && err.name === 'AbortError') {
      const error: ApiError = {
        message: `Request timed out after ${timeoutMs}ms`,
        status: 0,
      };
      throw error;
    }

    // Wrap unexpected network or parsing errors
    const error: ApiError = {
      message: err instanceof Error ? err.message : 'Unknown network error',
      status: 0,
      detail: err,
    };
    throw error;
  }
}

/**
 * Type guard — returns true if the value is a typed ApiError.
 */
export function isApiError(value: unknown): value is ApiError {
  return (
    typeof value === 'object' &&
    value !== null &&
    'message' in value &&
    'status' in value
  );
}

// ─── Public HTTP Methods ──────────────────────────────────────────────────────

/**
 * Performs a GET request to the given endpoint.
 * @param endpoint - Path relative to BASE_URL (e.g. '/users')
 * @param options  - Optional fetch options (headers, timeout, etc.)
 */
export function get<T>(endpoint: string, options?: RequestOptions): Promise<ApiResponse<T>> {
  return request<T>('GET', endpoint, options);
}

/**
 * Performs a POST request with a JSON body.
 * @param endpoint - Path relative to BASE_URL
 * @param body     - Data to send (will be JSON-serialized)
 * @param options  - Optional fetch options
 */
export function post<T>(
  endpoint: string,
  body: unknown,
  options?: RequestOptions,
): Promise<ApiResponse<T>> {
  return request<T>('POST', endpoint, { ...options, body });
}

/**
 * Performs a PUT request — full resource replacement.
 * @param endpoint - Path relative to BASE_URL
 * @param body     - Full replacement data (will be JSON-serialized)
 * @param options  - Optional fetch options
 */
export function put<T>(
  endpoint: string,
  body: unknown,
  options?: RequestOptions,
): Promise<ApiResponse<T>> {
  return request<T>('PUT', endpoint, { ...options, body });
}

/**
 * Performs a PATCH request — partial resource update.
 * @param endpoint - Path relative to BASE_URL
 * @param body     - Partial update data (will be JSON-serialized)
 * @param options  - Optional fetch options
 */
export function patch<T>(
  endpoint: string,
  body: unknown,
  options?: RequestOptions,
): Promise<ApiResponse<T>> {
  return request<T>('PATCH', endpoint, { ...options, body });
}

/**
 * Performs a DELETE request.
 * @param endpoint - Path relative to BASE_URL
 * @param options  - Optional fetch options
 */
export function del<T = void>(
  endpoint: string,
  options?: RequestOptions,
): Promise<ApiResponse<T>> {
  return request<T>('DELETE', endpoint, options);
}

// ─── Default Export ───────────────────────────────────────────────────────────

/** Convenience namespace — import as `import api from 'app/services/api.service'` */
const api = { get, post, put, patch, delete: del, isApiError };
export default api;
