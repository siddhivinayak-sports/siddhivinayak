import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PackageIcon, OrdersIcon, StockIcon, StatCard } from '@/components/Shell';
import { adminApi } from '@/lib/api';

export default function DashboardPage() {
  const [stats, setStats] = useState({ unconfirmed: 0, products: 0, lowStock: 0 });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      adminApi.orders({ status: 'unconfirmed', pageSize: '1' }),
      adminApi.products({ pageSize: '1' }),
      adminApi.stockLevels(),
    ])
      .then(([orders, products, stock]) => {
        setStats({
          unconfirmed: orders.total,
          products: products.total,
          lowStock: stock.levels.filter((l) => l.onHand <= 5).length,
        });
      })
      .catch((err: unknown) => setError(err instanceof Error ? err.message : 'Could not load dashboard.'));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold uppercase">Dashboard</h1>
        <p className="text-sm text-teal-deep/70 mt-1">Orders, catalog, and stock at a glance.</p>
      </div>
      {error && (
        <p role="alert" className="rounded-2xl bg-red-50 border border-red-200 text-red-900 text-sm px-4 py-3">
          {error}
        </p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={<OrdersIcon className="w-5 h-5" />} label="Unconfirmed orders" value={String(stats.unconfirmed)} />
        <StatCard icon={<PackageIcon className="w-5 h-5" />} label="Active products" value={String(stats.products)} />
        <StatCard icon={<StockIcon className="w-5 h-5" />} label="Low stock (≤ 5)" value={String(stats.lowStock)} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link to="/orders?status=unconfirmed" className="rounded-2xl bg-teal-deep text-cream p-5 hover:bg-teal-dark transition-colors">
          <span className="font-display text-lg font-bold uppercase">Review new orders</span>
          <span className="block text-xs text-cream/70 mt-1">Confirm to deduct stock, cancel to release.</span>
        </Link>
        <Link to="/inventory" className="rounded-2xl bg-cream-card border border-teal-deep/10 p-5 hover:border-teal-deep transition-colors">
          <span className="font-display text-lg font-bold uppercase">Check inventory</span>
          <span className="block text-xs text-teal-deep/70 mt-1">On-hand levels derived from the stock ledger.</span>
        </Link>
        <Link to="/products" className="rounded-2xl bg-cream-card border border-teal-deep/10 p-5 hover:border-teal-deep transition-colors">
          <span className="font-display text-lg font-bold uppercase">Manage catalog</span>
          <span className="block text-xs text-teal-deep/70 mt-1">Create, edit, archive products.</span>
        </Link>
      </div>
    </div>
  );
}
