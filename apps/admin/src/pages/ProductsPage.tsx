import { useEffect, useState } from 'react';
import { adminApi } from '@/lib/api';
import type { Product } from '@sv/types';

export default function ProductsPage() {
  const [items, setItems] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [q, setQ] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  async function load(search: string) {
    setLoading(true);
    setError(null);
    try {
      const page = await adminApi.products({ ...(search ? { q: search } : {}), pageSize: '50' });
      setItems(page.items);
      setTotal(page.total);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load products.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold uppercase">Products</h1>
          <p className="text-sm text-teal-deep/70 mt-1">{total} in catalog. Catalog ops land in the next pass.</p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void load(q);
          }}
          className="flex gap-2"
        >
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search products..."
            aria-label="Search products"
            className="rounded-xl border border-teal-deep/15 bg-cream-card px-3.5 py-2.5 text-sm focus:outline-none focus:border-teal-deep"
          />
          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-teal-deep text-cream text-xs font-bold uppercase tracking-wider"
          >
            Search
          </button>
        </form>
      </div>
      {error && (
        <p role="alert" className="rounded-2xl bg-red-50 border border-red-200 text-red-900 text-sm px-4 py-3">
          {error}
        </p>
      )}
      <div className="rounded-2xl bg-cream-card border border-teal-deep/10 overflow-x-auto">
        <table className="w-full text-sm min-w-[640px]">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-wider text-teal-deep/60 border-b border-teal-deep/10">
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Sport / Category</th>
              <th className="px-4 py-3 text-right">Price</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-teal-deep/60">
                  Loading...
                </td>
              </tr>
            ) : (
              items.map((p) => (
                <tr key={p._id} className="border-b border-teal-deep/5 last:border-0">
                  <td className="px-4 py-3 font-mono text-xs">{p._id}</td>
                  <td className="px-4 py-3 font-semibold">{p.name}</td>
                  <td className="px-4 py-3 text-teal-deep/70">
                    {p.sport} / {p.category}
                  </td>
                  <td className="px-4 py-3 text-right">₹{(p.pricePaise / 100).toLocaleString('en-IN')}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        p.active ? 'bg-green-100 text-green-900' : 'bg-stone-200 text-stone-600'
                      }`}
                    >
                      {p.active ? 'Active' : 'Archived'}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
