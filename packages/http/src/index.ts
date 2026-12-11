/**
 * @sv/http — handler glue: typed errors, JSON I/O, method guards, auth.
 * Runtime-agnostic: works in Vercel functions and the local Vite dev shim.
 * No business logic. No collection access.
 */
import type { ApiErrorBody, ErrorCode } from '@sv/types';

/** Minimal request surface shared by Vercel and node:http. */
export interface ApiRequest {
  method?: string;
  url?: string;
  headers: Record<string, string | string[] | undefined>;
  /** Vercel parses query + body; the dev shim fills these in too. */
  query?: Record<string, string | string[] | undefined>;
  body?: unknown;
  /** Raw node request when available (dev shim body parsing). */
  raw?: unknown;
}

/** Minimal response surface shared by Vercel and node:http. */
export interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string | string[]) => void;
  getHeader?: (name: string) => string | string[] | undefined;
  end?: (data?: unknown) => void;
}

export type ApiHandler = (req: ApiRequest, res: ApiResponse) => void | Promise<void>;

const STATUS_FOR_CODE: Record<ErrorCode, number> = {
  VALIDATION_ERROR: 400,
  PRODUCT_INACTIVE: 400,
  PRODUCT_UNAVAILABLE: 400,
  INSUFFICIENT_STOCK: 400,
  INVALID_STATUS_TRANSITION: 400,
  PRODUCT_REFERENCED: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  METHOD_NOT_ALLOWED: 405,
  DB_NOT_CONFIGURED: 500,
  INTERNAL_ERROR: 500,
};

export class HttpError extends Error {
  readonly code: ErrorCode;
  readonly status: number;
  readonly details?: unknown;

  constructor(code: ErrorCode, message: string, details?: unknown) {
    super(message);
    this.name = 'HttpError';
    this.code = code;
    this.status = STATUS_FOR_CODE[code];
    this.details = details;
  }
}

export function sendJson(res: ApiResponse, status: number, data: unknown): void {
  res.status(status).json(data);
}

export function sendError(res: ApiResponse, code: ErrorCode, message: string, details?: unknown): void {
  const body: ApiErrorBody = { error: { code, message, ...(details === undefined ? {} : { details }) } };
  sendJson(res, STATUS_FOR_CODE[code], body);
}

/** Wrap a handler: HttpError / DomainError -> typed JSON, anything else -> 500 (no stack). */
export function handle(fn: ApiHandler): ApiHandler {
  return async (req, res) => {
    try {
      await fn(req, res);
    } catch (err) {
      // Domain errors cross the package boundary structurally ({ code, status }).
      const typed = err as { code?: unknown; status?: unknown; message?: unknown };
      if (
        typeof typed?.code === 'string' &&
        typeof typed?.status === 'number' &&
        typeof typed?.message === 'string' &&
        (STATUS_FOR_CODE as Record<string, number>)[typed.code] === typed.status
      ) {
        sendError(res, typed.code as ErrorCode, typed.message, (err as { details?: unknown }).details);
        return;
      }
      if (err instanceof HttpError) {
        sendError(res, err.code, err.message, err.details);
        return;
      }
      sendError(res, 'INTERNAL_ERROR', 'Something went wrong. Please try again.');
    }
  };
}

/**
 * Check order per skill §7.3: auth is checked by the caller first,
 * then method, then params. This helper enforces method AFTER auth.
 */
export function requireMethod(req: ApiRequest, ...methods: string[]): void {
  const method = (req.method ?? '').toUpperCase();
  if (!methods.map((m) => m.toUpperCase()).includes(method)) {
    throw new HttpError('METHOD_NOT_ALLOWED', `Method ${req.method ?? 'unknown'} not allowed.`);
  }
}

/** Single string query param (first value wins). */
export function queryParam(req: ApiRequest, name: string): string | undefined {
  const v = req.query?.[name];
  if (Array.isArray(v)) return v[0];
  return v;
}

/** Parse a JSON body. Works with Vercel (pre-parsed) and raw node streams. */
export async function readJsonBody(req: ApiRequest): Promise<unknown> {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') {
      const raw = req.body.trim();
      if (!raw) return undefined;
      try {
        return JSON.parse(raw);
      } catch {
        throw new HttpError('VALIDATION_ERROR', 'Request body must be valid JSON.');
      }
    }
    return req.body;
  }
  const rawReq = req.raw as
    | { on?: (ev: string, cb: (chunk?: unknown) => void) => void }
    | undefined;
  if (rawReq?.on) {
    const text = await new Promise<string>((resolve, reject) => {
      const chunks: Buffer[] = [];
      (rawReq as NodeJS.ReadableStream).on('data', (c: Buffer) => chunks.push(Buffer.from(c)));
      (rawReq as NodeJS.ReadableStream).on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
      (rawReq as NodeJS.ReadableStream).on('error', reject);
    });
    if (!text.trim()) return undefined;
    try {
      return JSON.parse(text);
    } catch {
      throw new HttpError('VALIDATION_ERROR', 'Request body must be valid JSON.');
    }
  }
  return undefined;
}

export function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}
