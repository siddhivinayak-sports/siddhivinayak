import type { ApiRequest, ApiResponse } from '@sv/http';
import { HttpError, handle, queryParam, readJsonBody, requireMethod, sendJson } from '@sv/http';
import {
  checkCredentials,
  clearSessionCookie,
  isSecureRequest,
  mintSession,
  readSession,
  sessionCookie,
} from '@sv/http/auth';

function adminEnv(): { user?: string; passHash?: string; secret?: string } {
  return {
    user: process.env['ADMIN_USER'],
    passHash: process.env['ADMIN_PASS_SHA256'],
    secret: process.env['AUTH_SECRET'],
  };
}

/**
 * Dispatch file: /api/auth/[action]
 * - POST login   { username, password } -> session cookie (idempotent if already signed in)
 * - GET  me      -> always 200 { authenticated, username? } probe
 * - POST logout  -> clears cookie
 */
export default handle(async (req: ApiRequest, res: ApiResponse) => {
  const action = queryParam(req, 'action');
  const secure = isSecureRequest(req);

  if (action === 'login') {
    requireMethod(req, 'POST');
    const { user, passHash, secret } = adminEnv();
    const existing = readSession(req, secret);
    if (existing) {
      sendJson(res, 200, { ok: true, username: existing });
      return;
    }
    // Attach parsed body for the credential check (Vercel pre-parses; dev shim streams).
    const raw = await readJsonBody(req);
    (req as { body?: unknown }).body = raw;
    const username = checkCredentials(req, user, passHash);
    if (!secret) throw new HttpError('UNAUTHORIZED', 'Invalid credentials.');
    res.setHeader('Set-Cookie', sessionCookie(mintSession(secret, username), { secure }));
    sendJson(res, 200, { ok: true, username });
    return;
  }

  if (action === 'logout') {
    requireMethod(req, 'POST');
    res.setHeader('Set-Cookie', clearSessionCookie({ secure }));
    sendJson(res, 200, { ok: true });
    return;
  }

  if (action === 'me') {
    requireMethod(req, 'GET');
    const { secret } = adminEnv();
    const username = readSession(req, secret);
    sendJson(res, 200, username ? { authenticated: true, username } : { authenticated: false });
    return;
  }

  throw new HttpError('NOT_FOUND', 'Not found.');
});
