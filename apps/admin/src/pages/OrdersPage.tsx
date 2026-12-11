import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { adminApi } from '@/lib/api';
import type { Order, OrderStatus } from '@sv/types';

const STATUSES: (OrderStatus | 'all')[] = ['all', 'unconfirmed', 'confirmed', 'completed', 'cancelled'];

export default function OrdersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const status = (searchParams.get('status') as OrderStatus | null) ?? 'all';
  const [items, setItems] = useState<Order[]>([]);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setError(null);
    adminApi
      .orders({ ...(status !== 'all' ? { status } : {}), pageSize: '50' })
      .then((page) => {
        setItems(page.items);
        setTotal(page.total);
      })
      .catch((err: unknown) => setError(err instanceof Error ? err.message : 'Could not load orders.'))
      .finally(() => setLoading(false));
  }, [status]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-3xl font-bold uppercase">Orders</h1>
        <p className="text-sm text-teal-deep/70 mt-1">
          {total} orders. Confirm / cancel actions land in the next pass.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {STATUSES.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSearchParams(s === 'all' ? {} : { status: s })}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors ${
              status === s || (s === 'all' && !searchParams.get('status'))
                ? 'bg-teal-deep text-eyellow'
                : 'bg-cream-card text-teal-deep border border-teal-deep/15'
            }`}
          >
            {s}
          </button>
        ))}
      </div>
      {error && (
        <p role="alert" className="rounded-2xl bg-red-50 border border-red-200 text-red-900 text-sm px-4 py-3">
          {error}
        </p>
      )}
      <div className="rounded-2xl bg-cream-card border border-teal-deep/10 overflow-x-auto">
        <table className="w-full text-sm min-w-[720px]">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-wider text-teal-deep/60 border-b border-teal-deep/10">
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Items</th>
              <th className="px-4 py-3 text-right">Total</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Source</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-teal-deep/60">
                  Loading...
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-teal-deep/60">
                  No orders yet.
                </td>
              </tr>
            ) : (
              items.map((o) => (
                <tr key={o.orderNo} className="border-b border-teal-deep/5 last:border-0">
                  <td className="px-4 py-3 font-mono text-xs">{o.orderNo}</td>
                  <td className="px-4 py-3">
                    <span className="font-semibold">{o.customer.fullName}</span>
                    <span className="block text-xs text-teal-deep/60">{o.customer.phone}</span>
                  </td>
                  <td className="px-4 py-3">{o.itemCount}</td>
                  <td className="px-4 py-3 text-right">₹{(o.totalPaise / 100).toLocaleString('en-IN')}</td>
                  <td className="px-4 py-3">
                    <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-bold bg-teal-deep/10">
                      {o.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-teal-deep/70">{o.source}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
