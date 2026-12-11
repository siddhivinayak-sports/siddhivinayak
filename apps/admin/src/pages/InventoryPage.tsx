import { useEffect, useState } from 'react';
import { adminApi } from '@/lib/api';
import type { StockLevelRow } from '@sv/types';

export default function InventoryPage() {
  const [levels, setLevels] = useState<StockLevelRow[]>([]);
  const [lowOnly, setLowOnly] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setError(null);
    adminApi
      .stockLevels()
      .then((res) => setLevels(res.levels))
      .catch((err: unknown) => setError(err instanceof Error ? err.message : 'Could not load inventory.'))
      .finally(() => setLoading(false));
  }, []);

  const visible = lowOnly ? levels.filter((l) => l.onHand <= 5) : levels;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold uppercase">Inventory</h1>
          <p className="text-sm text-teal-deep/70 mt-1">
            On-hand = sum of the stock ledger. Adjustments land in the next pass.
          </p>
        </div>
        <label className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
          <input type="checkbox" checked={lowOnly} onChange={(e) => setLowOnly(e.target.checked)} />
          <span>Low stock only (≤ 5)</span>
        </label>
      </div>
      {error && (
        <p role="alert" className="rounded-2xl bg-red-50 border border-red-200 text-red-900 text-sm px-4 py-3">
          {error}
        </p>
      )}
      <div className="rounded-2xl bg-cream-card border border-teal-deep/10 overflow-x-auto">
        <table className="w-full text-sm min-w-[560px]">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-wider text-teal-deep/60 border-b border-teal-deep/10">
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3 text-right">On hand</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={3} className="px-4 py-6 text-center text-teal-deep/60">
                  Loading...
                </td>
              </tr>
            ) : (
              visible.map((l) => (
                <tr key={l.productId} className="border-b border-teal-deep/5 last:border-0">
                  <td className="px-4 py-3 font-semibold">{l.productName}</td>
                  <td className="px-4 py-3 font-mono text-xs">{l.productId}</td>
                  <td className="px-4 py-3 text-right">
                    <span
                      className={`inline-block min-w-[2.5rem] px-2.5 py-1 rounded-full text-xs font-bold ${
                        l.onHand <= 0
                          ? 'bg-red-100 text-red-900'
                          : l.onHand <= 5
                            ? 'bg-amber-100 text-amber-900'
                            : 'bg-green-100 text-green-900'
                      }`}
                    >
                      {l.onHand}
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
