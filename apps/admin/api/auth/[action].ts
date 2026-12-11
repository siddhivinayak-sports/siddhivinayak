import type { ApiRequest, ApiResponse } from '@sv/http';
import { HttpError, handle, isRecord, queryParam, readJsonBody, requireMethod, sendJson } from '@sv/http';
import {
  checkCredentials,
  clearSessionCookie,
  isSecureRequest,
  mintSession,
  parseCookies,
  sessionCookie,
  verifySession,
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
 * - POST login   { username, password } -> session cookie
 * - GET  session -> { authenticated, username? }
 * - POST logout  -> clears cookie
 */
export default handle(async (req: ApiRequest, res: ApiResponse) => {
  const action = queryParam(req, 'action');
  const secure = isSecureRequest(req);

  if (action === 'login') {
    requireMethod(req, 'POST');
    // Attach parsed body for the credential check (Vercel pre-parses; dev shim streams).
    const raw = await readJsonBody(req);
    (req as { body?: unknown }).body = raw;
    const { user, passHash, secret } = adminEnv();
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

  if (action === 'session') {
    requireMethod(req, 'GET');
    const { secret } = adminEnv();
    const token = parseCookies(req)['admin_session'];
    const session = secret && token ? verifySession(secret, token) : null;
    if (!session) throw new HttpError('UNAUTHORIZED', 'Invalid credentials.');
    if (session.renew) {
      res.setHeader('Set-Cookie', sessionCookie(mintSession(secret as string, session.username), { secure }));
    }
    sendJson(res, 200, { authenticated: true, username: session.username });
    return;
  }

  throw new HttpError('NOT_FOUND', 'Not found.');
});
