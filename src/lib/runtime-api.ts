// ─── Runtime API V0.4.1 — Response Envelope & Error Codes ─────

/** Standard success envelope */
export interface RuntimeApiResponse<T> {
  ok: true;
  data: T;
  meta: {
    mock: true;
    version: string;
  };
}

/** Standard error envelope */
export interface RuntimeApiError {
  ok: false;
  error: {
    code: RuntimeErrorCode;
    message: string;
    details?: Record<string, unknown>;
  };
  meta: {
    mock: true;
    version: string;
  };
}

/** Union of all possible API responses */
export type RuntimeApiResult<T> = RuntimeApiResponse<T> | RuntimeApiError;

/** Error codes */
export type RuntimeErrorCode =
  | 'UNAUTHORIZED'
  | 'AGENT_NOT_FOUND'
  | 'AGENT_BLOCKED'
  | 'INVALID_INPUT'
  | 'INSUFFICIENT_CREDITS'
  | 'RUN_NOT_FOUND'
  | 'RUNTIME_MOCK_ONLY'
  | 'METHOD_NOT_ALLOWED';

export const RUNTIME_VERSION = 'v0.4.1';

/** Create a success response (use in NextResponse.json()) */
export function ok<T>(data: T): RuntimeApiResponse<T> {
  return {
    ok: true,
    data,
    meta: { mock: true, version: RUNTIME_VERSION },
  };
}

/** Create an error response (use in NextResponse.json()) */
export function err(code: RuntimeErrorCode, message: string, details?: Record<string, unknown>): RuntimeApiError {
  return {
    ok: false,
    error: { code, message, ...(details ? { details } : {}) },
    meta: { mock: true, version: RUNTIME_VERSION },
  };
}

/** Validate the mock Authorization header */
export function validateMockAuth(request: Request): boolean {
  const auth = request.headers.get('authorization') || '';
  return auth.startsWith('Bearer aghr_mock_');
}
