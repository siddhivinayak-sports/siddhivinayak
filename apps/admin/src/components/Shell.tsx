import { Link, Navigate, useNavigate } from 'react-router-dom';
import { LogOut, Package, ShoppingCart, Boxes } from 'lucide-react';
import type { ReactNode } from 'react';
import { useAuth } from '@/context/AuthContext';

export function RequireAuth({ children }: { children: ReactNode }) {
  const { username, loading } = useAuth();
  if (loading) {
    return <div className="min-h-screen bg-cream flex items-center justify-center text-teal-deep">Loading...</div>;
  }
  if (!username) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

const NAV = [
  { to: '/', label: 'Dashboard' },
  { to: '/products', label: 'Products' },
  { to: '/orders', label: 'Orders' },
  { to: '/inventory', label: 'Inventory' },
];

export function Shell({ children }: { children: ReactNode }) {
  const { username, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-cream text-teal-deep">
      <header className="bg-teal-deep text-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <Link to="/" className="font-display text-xl font-bold uppercase tracking-wide">
            Siddhivinayak <span className="text-eyellow">Admin</span>
          </Link>
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden sm:inline text-cream/70">{username}</span>
            <button
              type="button"
              onClick={() => logout().then(() => navigate('/login', { replace: true }))}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-cream/10 hover:bg-eyellow hover:text-teal-deep text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
        <nav className="border-t border-cream/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex gap-1 overflow-x-auto">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-cream/70 hover:text-eyellow"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">{children}</main>
    </div>
  );
}

export function StatCard({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-cream-card border border-teal-deep/10 p-5 flex items-center gap-4">
      <span className="w-11 h-11 rounded-2xl bg-teal-deep text-eyellow flex items-center justify-center shrink-0">
        {icon}
      </span>
      <span>
        <span className="block font-display text-2xl font-bold leading-none">{value}</span>
        <span className="block text-[11px] font-bold uppercase tracking-wider text-teal-deep/60 mt-1">{label}</span>
      </span>
    </div>
  );
}

export { Package as PackageIcon, ShoppingCart as OrdersIcon, Boxes as StockIcon };
