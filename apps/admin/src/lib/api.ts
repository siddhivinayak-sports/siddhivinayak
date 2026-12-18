import type { Order, OrderStatus, Page, Product, ProductInput } from '@sv/types';

async function readError(res: Response): Promise<Error> {
  try {
    const data = (await res.json()) as { error?: { message?: string } };
    return new Error(data.error?.message ?? `Request failed (${res.status}).`);
  } catch {
    return new Error(`Request failed (${res.status}). Please try again.`);
  }
}

async function request<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
  const res = await fetch(path, {
    method,
    headers: {
      Accept: 'application/json',
      ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
    },
    credentials: 'same-origin',
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  if (res.status === 401) throw new Error('__unauthorized__');
  if (!res.ok) throw await readError(res);
  return (await res.json()) as T;
}

export const adminApi = {
  me: () => request<{ authenticated: boolean; username?: string }>('/api/auth/me'),
  login: (username: string, password: string) =>
    request<{ ok: boolean; username: string }>('/api/auth/login', 'POST', { username, password }),
  logout: () => request<{ ok: boolean }>('/api/auth/logout', 'POST'),
  products: (params: Record<string, string> = {}) => {
    const q = new URLSearchParams(params).toString();
    return request<Page<Product>>(`/api/products${q ? `?${q}` : ''}`);
  },
  createProduct: (id: string, input: ProductInput) =>
    request<{ product: Product }>('/api/products', 'POST', { id, ...input }),
  updateProduct: (id: string, input: Partial<ProductInput>) =>
    request<{ product: Product }>(`/api/products/${encodeURIComponent(id)}`, 'PATCH', input),
  deleteProduct: (id: string) =>
    request<{ ok: boolean }>(`/api/products/${encodeURIComponent(id)}`, 'DELETE'),
  cloudinarySign: () =>
    request<{
      cloudName: string;
      apiKey: string;
      folder: string;
      timestamp: number;
      signature: string;
    }>('/api/cloudinary-sign', 'POST'),
  orders: (params: Record<string, string> = {}) => {
    const q = new URLSearchParams(params).toString();
    return request<Page<Order>>(`/api/orders${q ? `?${q}` : ''}`);
  },
  updateOrderStatus: (orderNo: string, status: OrderStatus) =>
    request<{ order: Order }>(`/api/orders/${encodeURIComponent(orderNo)}`, 'PATCH', { status }),
  deleteOrder: (orderNo: string) =>
    request<{ ok: boolean }>(`/api/orders/${encodeURIComponent(orderNo)}`, 'DELETE'),
};

export function isUnauthorized(err: unknown): boolean {
  return err instanceof Error && err.message === '__unauthorized__';
}
