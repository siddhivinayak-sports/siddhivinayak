import { Fragment, useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { adminApi } from '@/lib/api';
import type { Order, OrderStatus } from '@sv/types';

const STATUSES: (OrderStatus | 'all')[] = ['all', 'unconfirmed', 'completed'];

export default function OrdersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const status = (searchParams.get('status') as OrderStatus | null) ?? 'all';
  const [items, setItems] = useState<Order[]>([]);
  const [total, setTotal] = useState(0);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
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

  useEffect(() => {
    load();
  }, [load]);

  async function markCompleted(orderNo: string) {
    setBusy(orderNo);
    setError(null);
    try {
      await adminApi.updateOrderStatus(orderNo, 'completed');
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not update order.');
    } finally {
      setBusy(null);
    }
  }

  async function removeOrder(orderNo: string) {
    if (!window.confirm(`Delete order ${orderNo}? This cannot be undone.`)) return;
    setBusy(orderNo);
    setError(null);
    try {
      await adminApi.deleteOrder(orderNo);
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not delete order.');
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-3xl font-bold uppercase">Orders</h1>
        <p className="text-sm text-teal-deep/70 mt-1">
          {total} orders. Click a row to see items and customer details.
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
        <table className="w-full text-sm min-w-[820px]">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-wider text-teal-deep/60 border-b border-teal-deep/10">
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Items</th>
              <th className="px-4 py-3 text-right">Total</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Source</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="px-4 py-6 text-center text-teal-deep/60">
                  Loading...
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-6 text-center text-teal-deep/60">
                  No orders yet.
                </td>
              </tr>
            ) : (
              items.map((o) => (
                <Fragment key={o.orderNo}>
                  <tr
                    onClick={() => setExpanded(expanded === o.orderNo ? null : o.orderNo)}
                    className="border-b border-teal-deep/5 cursor-pointer hover:bg-cream/60"
                  >
                    <td className="px-4 py-3 font-mono text-xs">{o.orderNo}</td>
                    <td className="px-4 py-3">
                      <span className="font-semibold">{o.customer.fullName}</span>
                      <span className="block text-xs text-teal-deep/60">{o.customer.phone}</span>
                    </td>
                    <td className="px-4 py-3">{o.itemCount}</td>
                    <td className="px-4 py-3 text-right">₹{(o.totalPaise / 100).toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-bold ${
                          o.status === 'completed' ? 'bg-green-100 text-green-900' : 'bg-amber-100 text-amber-900'
                        }`}
                      >
                        {o.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-teal-deep/70">{o.source}</td>
                    <td className="px-4 py-3 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                      {o.status === 'unconfirmed' && (
                        <button
                          type="button"
                          disabled={busy === o.orderNo}
                          onClick={() => markCompleted(o.orderNo)}
                          className="px-3 py-1.5 rounded-full bg-teal-deep text-cream text-[11px] font-bold uppercase tracking-wider hover:bg-eyellow hover:text-teal-deep transition-colors disabled:opacity-50"
                        >
                          Mark completed
                        </button>
                      )}
                      <button
                        type="button"
                        disabled={busy === o.orderNo}
                        onClick={() => removeOrder(o.orderNo)}
                        className="ml-2 px-3 py-1.5 rounded-full border border-red-200 text-red-800 text-[11px] font-bold uppercase tracking-wider hover:bg-red-50 transition-colors disabled:opacity-50"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                  {expanded === o.orderNo && (
                    <tr className="border-b border-teal-deep/10 bg-cream/50">
                      <td colSpan={7} className="px-4 py-4">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-teal-deep/60 mb-2">
                              Items
                            </p>
                            <table className="w-full text-xs">
                              <tbody>
                                {o.lines.map((line) => (
                                  <tr key={line.productId} className="border-b border-teal-deep/5 last:border-0">
                                    <td className="py-1.5 font-semibold">
                                      {line.name}
                                      {line.variant ? ` · ${line.variant}` : ''}
                                    </td>
                                    <td className="py-1.5 text-right whitespace-nowrap">
                                      {line.quantity} × ₹{(line.unitPricePaise / 100).toLocaleString('en-IN')}
                                    </td>
                                    <td className="py-1.5 text-right whitespace-nowrap font-semibold">
                                      ₹{(line.lineTotalPaise / 100).toLocaleString('en-IN')}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                          <div className="text-xs space-y-1.5 text-teal-deep/80">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-teal-deep/60 mb-2">
                              Fulfilment
                            </p>
                            <p>
                              <span className="font-semibold text-teal-deep">{o.customer.preference}</span>
                              {o.customer.address ? ` — ${o.customer.address}` : ''}
                            </p>
                            {o.customer.preference === 'Store Pickup' && o.customer.preferredPickupDate && (
                              <p>
                                <span className="font-semibold text-teal-deep">Pickup date:</span>{' '}
                                {new Date(`${o.customer.preferredPickupDate}T00:00:00`).toLocaleDateString('en-IN', {
                                  day: '2-digit',
                                  month: 'short',
                                  year: 'numeric',
                                })}
                              </p>
                            )}
                            {o.customer.notes && <p>Notes: {o.customer.notes}</p>}
                            <p>Placed: {new Date(o.createdAt).toLocaleString('en-IN')}</p>
                            {o.completedAt && <p>Completed: {new Date(o.completedAt).toLocaleString('en-IN')}</p>}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
