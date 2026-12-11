import type { Order, Page, Product, StockLevelRow } from '@sv/types';

async function readError(res: Response): Promise<Error> {
  try {
    const data = (await res.json()) as { error?: { message?: string } };
    return new Error(data.error?.message ?? `Request failed (${res.status}).`);
  } catch {
    return new Error(`Request failed (${res.status}). Please try again.`);
  }
}

async function get<T>(path: string): Promise<T> {
  const res = await fetch(path, { headers: { Accept: 'application/json' }, credentials: 'same-origin' });
  if (res.status === 401) throw new Error('__unauthorized__');
  if (!res.ok) throw await readError(res);
  return (await res.json()) as T;
}

async function post<T>(path: string, body?: unknown): Promise<T> {
  const res = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    credentials: 'same-origin',
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (res.status === 401) throw new Error('__unauthorized__');
  if (!res.ok) throw await readError(res);
  return (await res.json()) as T;
}

export const adminApi = {
  session: () => get<{ authenticated: boolean; username: string }>('/api/auth/session'),
  login: (username: string, password: string) =>
    post<{ ok: boolean; username: string }>('/api/auth/login', { username, password }),
  logout: () => post<{ ok: boolean }>('/api/auth/logout'),
  products: (params: Record<string, string> = {}) => {
    const q = new URLSearchParams(params).toString();
    return get<Page<Product>>(`/api/products${q ? `?${q}` : ''}`);
  },
  orders: (params: Record<string, string> = {}) => {
    const q = new URLSearchParams(params).toString();
    return get<Page<Order>>(`/api/orders${q ? `?${q}` : ''}`);
  },
  stockLevels: () => get<{ levels: StockLevelRow[]; updatedAt: string }>('/api/stock'),
};

export function isUnauthorized(err: unknown): boolean {
  return err instanceof Error && err.message === '__unauthorized__';
}
