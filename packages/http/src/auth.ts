/**
 * @sv/http/auth — per-app credential check + HMAC session cookies.
 * Each app mints with its OWN secret. Compromising one never yields another.
 */
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type { ApiRequest } from './index.js';
import { HttpError } from './index.js';

export const SESSION_COOKIE = 'admin_session';
const SESSION_TTL_SECONDS = 30 * 60;

export function sha256Hex(value: string): string {
  return createHash('sha256').update(value, 'utf8').digest('hex');
}

/** Constant-time credential compare. Generic errors only — no hints. */
export function checkCredentials(
  req: ApiRequest,
  expectedUser: string | undefined,
  expectedPassHash: string | undefined,
): string {
  const body = (req.body ?? {}) as Record<string, unknown>;
  const username = typeof body.username === 'string' ? body.username : '';
  const password = typeof body.password === 'string' ? body.password : '';
  const ok =
    typeof expectedUser === 'string' &&
    expectedUser.length > 0 &&
    typeof expectedPassHash === 'string' &&
    expectedPassHash.length === 64 &&
    timingSafeEqualStr(username, expectedUser) &&
    timingSafeEqualStr(sha256Hex(password), expectedPassHash.toLowerCase());
  if (!ok) throw new HttpError('UNAUTHORIZED', 'Invalid credentials.');
  return expectedUser as string;
}

function timingSafeEqualStr(a: string, b: string): boolean {
  const ab = Buffer.from(a, 'utf8');
  const bb = Buffer.from(b, 'utf8');
  if (ab.length !== bb.length) {
    // Compare fixed-length hashes to avoid leaking length fast-paths.
    const ha = createHash('sha256').update(ab).digest();
    const hb = createHash('sha256').update(bb).digest();
    return timingSafeEqual(ha, hb) && false;
  }
  return timingSafeEqual(ab, bb);
}

interface SessionPayload {
  u: string;
  iat: number;
  exp: number;
}

function b64urlEncode(input: string): string {
  return Buffer.from(input, 'utf8').toString('base64url');
}

function b64urlDecode(input: string): string {
  return Buffer.from(input, 'base64url').toString('utf8');
}

export function mintSession(secret: string, username: string, ttlSeconds = SESSION_TTL_SECONDS): string {
  const now = Math.floor(Date.now() / 1000);
  const payload: SessionPayload = { u: username, iat: now, exp: now + ttlSeconds };
  const body = b64urlEncode(JSON.stringify(payload));
  const sig = createHmac('sha256', secret).update(body).digest('base64url');
  return `${body}.${sig}`;
}

export function verifySession(secret: string, token: string): { username: string } | null {
  const dot = token.lastIndexOf('.');
  if (dot < 1) return null;
  const body = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  let expected: string;
  try {
    expected = createHmac('sha256', secret).update(body).digest('base64url');
  } catch {
    return null;
  }
  const a = Buffer.from(sig, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  let payload: SessionPayload;
  try {
    payload = JSON.parse(b64urlDecode(body)) as SessionPayload;
  } catch {
    return null;
  }
  if (typeof payload.u !== 'string' || typeof payload.exp !== 'number') return null;
  const now = Math.floor(Date.now() / 1000);
  if (payload.exp <= now) return null;
  return { username: payload.u };
}

export function parseCookies(req: ApiRequest): Record<string, string> {
  const header = req.headers.cookie ?? req.headers.Cookie;
  const raw = Array.isArray(header) ? header.join('; ') : (header ?? '');
  const out: Record<string, string> = {};
  for (const part of String(raw).split(';')) {
    const eq = part.indexOf('=');
    if (eq < 1) continue;
    out[part.slice(0, eq).trim()] = decodeURIComponent(part.slice(eq + 1).trim());
  }
  return out;
}

export function sessionCookie(token: string, opts: { secure: boolean }): string {
  const parts = [
    `${SESSION_COOKIE}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    `Max-Age=${SESSION_TTL_SECONDS}`,
  ];
  if (opts.secure) parts.push('Secure');
  return parts.join('; ');
}

export function clearSessionCookie(opts: { secure: boolean }): string {
  const parts = [
    `${SESSION_COOKIE}=`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    'Max-Age=0',
  ];
  if (opts.secure) parts.push('Secure');
  return parts.join('; ');
}

/**
 * Auth guard. Call FIRST in every protected handler (auth -> method -> params).
 * 30-minute fixed TTL: no renewal, re-login on expiry.
 */
export function requireSession(req: ApiRequest, secret: string | undefined): string {
  const username = readSession(req, secret);
  if (!username) throw new HttpError('UNAUTHORIZED', 'Invalid credentials.');
  return username;
}

/** Non-throwing session read, for the login probe and idempotent login. */
export function readSession(req: ApiRequest, secret: string | undefined): string | null {
  if (!secret) return null;
  const token = parseCookies(req)[SESSION_COOKIE];
  if (!token) return null;
  const session = verifySession(secret, token);
  return session ? session.username : null;
}

export function isSecureRequest(req: ApiRequest): boolean {
  const proto = req.headers['x-forwarded-proto'] ?? req.headers['X-Forwarded-Proto'];
  const first = Array.isArray(proto) ? proto[0] : proto;
  if (typeof first === 'string' && first.length > 0) return first.split(',')[0].trim() === 'https';
  return process.env['NODE_ENV'] === 'production';
}
