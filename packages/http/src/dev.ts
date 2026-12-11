/**
 * @sv/http/dev — LOCAL-ONLY Vite plugin. Never imported by api routes,
 * never deployed. Routes /api/* to the same handler files Vercel runs.
 */
import type { IncomingMessage, ServerResponse } from 'node:http';
import { readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import type { Plugin, ViteDevServer } from 'vite';
import type { ApiRequest, ApiResponse } from './index.js';

interface Route {
  pattern: RegExp;
  paramNames: string[];
  file: string;
}

function scanApiDir(apiDir: string): Route[] {
  const routes: Route[] = [];
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith('_')) continue;
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
        continue;
      }
      if (!entry.name.endsWith('.ts')) continue;
      const rel = relative(apiDir, full).slice(0, -3).split(sep).join('/');
      const paramNames: string[] = [];
      const regex = rel
        .split('/')
        .map((seg) => {
          const m = /^\[(.+)\]$/.exec(seg);
          if (m) {
            paramNames.push(m[1]!);
            return '([^/]+)';
          }
          return seg.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        })
        .join('/');
      routes.push({ pattern: new RegExp(`^${regex}$`), paramNames, file: full });
    }
  };
  try {
    if (statSync(apiDir).isDirectory()) walk(apiDir);
  } catch {
    // No api dir yet — plugin stays idle.
  }
  // Static routes before dynamic ones.
  routes.sort((a, b) => a.paramNames.length - b.paramNames.length);
  return routes;
}

function toApiResponse(nodeRes: ServerResponse): ApiResponse {
  let statusCode = 200;
  const apiRes: ApiResponse = {
    status(code: number) {
      statusCode = code;
      return apiRes;
    },
    json(data: unknown) {
      const body = JSON.stringify(data);
      nodeRes.writeHead(statusCode, { 'Content-Type': 'application/json' });
      nodeRes.end(body);
    },
    setHeader(name: string, value: string | string[]) {
      nodeRes.setHeader(name, value);
    },
    getHeader(name: string) {
      const v = nodeRes.getHeader(name);
      return v as string | string[] | undefined;
    },
    end(data?: unknown) {
      if (data === undefined) nodeRes.end();
      else if (typeof data === 'string') nodeRes.end(data);
      else nodeRes.end(JSON.stringify(data));
    },
  };
  return apiRes;
}

function readRawBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (c: Buffer) => chunks.push(Buffer.from(c)));
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

/**
 * Serve api/*.ts handlers in dev with Vercel-compatible semantics:
 * same-origin /api/*, [param] matching, parsed query + JSON body.
 */
export function apiRoutesPlugin(apiDir: string): Plugin {
  let server: ViteDevServer | null = null;
  let routes: Route[] = [];
  return {
    name: 'sv-api-routes',
    configureServer(devServer: ViteDevServer) {
      server = devServer;
      routes = scanApiDir(apiDir);
      devServer.middlewares.use(async (req: IncomingMessage, res: ServerResponse, next: () => void) => {
        try {
          const url = new URL(req.url ?? '/', 'http://localhost');
          if (!url.pathname.startsWith('/api/')) {
            next();
            return;
          }
          const sub = url.pathname.slice('/api/'.length);
          const route = routes.find((r) => r.pattern.test(sub));
          if (!route) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: { code: 'NOT_FOUND', message: 'Not found.' } }));
            return;
          }
          const match = route.pattern.exec(sub);
          const params: Record<string, string> = {};
          route.paramNames.forEach((name, i) => {
            params[name] = decodeURIComponent(match?.[i + 1] ?? '');
          });
          const query: Record<string, string | string[] | undefined> = { ...params };
          url.searchParams.forEach((value, key) => {
            const existing = query[key];
            if (existing === undefined) query[key] = value;
            else if (Array.isArray(existing)) existing.push(value);
            else query[key] = [existing, value];
          });
          const headers: Record<string, string | string[] | undefined> = {};
          for (const [k, v] of Object.entries(req.headers)) headers[k] = v;
          // Load env files for this app so process.env matches Vercel scoping.
          const mod = (await server!.ssrLoadModule(route.file)) as {
            default?: (req: ApiRequest, res: ApiResponse) => void | Promise<void>;
          };
          if (typeof mod.default !== 'function') {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: { code: 'INTERNAL_ERROR', message: 'Something went wrong.' } }));
            return;
          }
          const contentType = String(req.headers['content-type'] ?? '');
          let body: unknown;
          if (req.method !== 'GET' && req.method !== 'HEAD' && contentType.includes('application/json')) {
            const text = await readRawBody(req);
            body = text;
          }
          const apiReq: ApiRequest = {
            method: req.method,
            url: req.url,
            headers,
            query,
            body,
            raw: req,
          };
          await mod.default(apiReq, toApiResponse(res));
        } catch (err) {
          // eslint-disable-next-line no-console
          console.error('[api]', err);
          if (!res.headersSent) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: { code: 'INTERNAL_ERROR', message: 'Something went wrong.' } }));
          }
        }
      });
    },
  };
}
