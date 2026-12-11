import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowUpRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function CartDrawer() {
  const {
    items,
    totalItems,
    subtotal,
    isDrawerOpen,
    closeDrawer,
    incrementItem,
    decrementItem,
    removeItem,
    clearCart,
  } = useCart();

  useEffect(() => {
    if (!isDrawerOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') closeDrawer();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-teal-950/60 backdrop-blur-xs"
        onClick={closeDrawer}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-md bg-cream text-teal-deep h-full flex flex-col shadow-2xl border-l border-teal-deep/15">
        {/* Header */}
        <div className="px-6 py-5 bg-teal-deep text-cream flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-eyellow" />
            <div>
              <h2 className="font-display text-xl font-bold uppercase tracking-wide">
                Your Cart ({totalItems})
              </h2>
              <p className="text-[11px] text-cream/75 uppercase tracking-wider">
                WhatsApp Order &amp; PDF Summary
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart drawer"
            className="w-9 h-9 rounded-full bg-cream/10 hover:bg-eyellow hover:text-teal-deep flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-cream-soft border border-teal-deep/10 flex items-center justify-center">
                <ShoppingBag className="w-7 h-7 text-teal-deep/50" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-2xl font-bold uppercase text-teal-deep">
                  Your Cart is Empty
                </h3>
                <p className="text-sm text-teal-deep/75 max-w-xs">
                  Browse cricket, football, badminton, tennis, table tennis, volleyball,
                  basketball, carrom, and chess gear to build your order.
                </p>
              </div>
              <Link
                to="/products/"
                onClick={closeDrawer}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-teal-deep hover:bg-eyellow text-cream hover:text-teal-deep text-xs font-bold uppercase tracking-[0.15em] transition-colors"
              >
                <span>Browse Products</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <>
              <div className="rounded-2xl bg-peach-soft border border-peach px-4 py-2.5 text-xs text-teal-deep leading-relaxed">
                <strong>Note:</strong> Prices shown are temporary demonstration prices and must be
                confirmed by Siddhivinayak Sports.
              </div>

              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="rounded-2xl bg-cream-card border border-teal-deep/12 p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-bold tracking-[0.18em] uppercase text-teal-deep/65">
                        {product.brand} · {product.sport}
                      </span>
                      <h3 className="font-display text-lg font-bold uppercase tracking-tight text-teal-deep leading-snug">
                        {product.name}
                      </h3>
                      {product.variant && (
                        <span className="text-[11px] text-teal-deep/70">{product.variant}</span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(product.id)}
                      aria-label={`Remove ${product.name}`}
                      className="text-teal-deep/50 hover:text-teal-deep p-1.5 rounded-lg hover:bg-cream-soft transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-teal-deep/10">
                    <div className="inline-flex items-center gap-1 rounded-full bg-cream border border-teal-deep/15 p-1">
                      <button
                        type="button"
                        onClick={() => decrementItem(product.id)}
                        aria-label={`Decrease quantity of ${product.name}`}
                        className="w-7 h-7 rounded-full hover:bg-cream-soft flex items-center justify-center text-teal-deep transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-7 text-center text-xs font-bold text-teal-deep">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => incrementItem(product.id)}
                        aria-label={`Increase quantity of ${product.name}`}
                        className="w-7 h-7 rounded-full hover:bg-cream-soft flex items-center justify-center text-teal-deep transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="block text-[11px] text-teal-deep/65">
                        {formatInr(product.price)} each
                      </span>
                      <span className="font-display text-lg font-bold text-teal-deep">
                        {formatInr(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 bg-cream-soft border-t border-teal-deep/12 space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-teal-deep/80">
                <span>Subtotal ({totalItems} items)</span>
                <span className="font-semibold">{formatInr(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-display text-xl font-bold uppercase text-teal-deep">
                  Estimated Total
                </span>
                <span className="font-display text-2xl font-bold text-teal-deep">
                  {formatInr(subtotal)}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Link
                to="/checkout/"
                onClick={closeDrawer}
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-teal-deep hover:bg-eyellow text-cream hover:text-teal-deep text-xs font-bold uppercase tracking-[0.16em] transition-colors"
              >
                <span>Proceed to Checkout</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <div className="flex items-center justify-between pt-1">
                <Link
                  to="/products/"
                  onClick={closeDrawer}
                  className="text-xs font-bold uppercase tracking-wider text-teal-deep/80 hover:text-teal-deep hover:underline"
                >
                  Continue Shopping
                </Link>
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs font-bold uppercase tracking-wider text-teal-deep/60 hover:text-teal-deep"
                >
                  Clear Cart
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
