import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Plus,
  Minus,
  Trash2,
  ArrowLeft,
  AlertCircle,
  ShoppingBag,
  Loader2,
  User,
  Phone,
  Store,
  Truck,
  MapPin,
  CalendarDays,
  MessageSquare,
  Info,
  Package,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import SeoHead from '@/components/SeoHead';
import type { CustomerOrderDetails, FulfillmentPreference } from '@/lib/whatsappOrder';
import { placeOrder } from '@/lib/api';
import { rememberLastOrder } from '@/lib/orderView';
import { formatInr } from '@sv/config';

function todayIsoDate(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function SectionHeader({ step, label, hint }: { step: number; label: string; hint?: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-7 h-7 rounded-full bg-teal-deep text-cream text-xs font-bold flex items-center justify-center shrink-0">
        {step}
      </span>
      <h2 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-teal-deep">
        {label}
      </h2>
      <span className="flex-1 h-px bg-teal-deep/15" />
      {hint && (
        <span className="text-[11px] font-semibold text-teal-deep/60 whitespace-nowrap">{hint}</span>
      )}
    </div>
  );
}

const fieldInputClass =
  'w-full rounded-2xl border bg-white pl-11 pr-4 py-3.5 text-sm text-teal-deep placeholder:text-teal-deep/45 focus:outline-none transition-colors';
const fieldIconClass = 'w-4 h-4';
const fieldLabelClass =
  'block text-xs font-bold uppercase tracking-[0.15em] text-teal-deep mb-2';
const fieldErrorClass = 'mt-1.5 text-xs font-semibold text-red-600';

type FieldKey = 'name' | 'phone' | 'address' | 'pickupDate';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, totalItems, subtotal, incrementItem, decrementItem, removeItem, clearCart } = useCart();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [preference, setPreference] = useState<FulfillmentPreference>('Store Pickup');
  const [address, setAddress] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [notes, setNotes] = useState('');
  const [touched, setTouched] = useState<Record<FieldKey, boolean>>({
    name: false,
    phone: false,
    address: false,
    pickupDate: false,
  });
  const [error, setError] = useState<string | null>(null);
  const [placing, setPlacing] = useState(false);

  const minPickupDate = todayIsoDate();

  function markTouched(field: FieldKey) {
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
  }

  const nameError = fullName.trim().length < 2 ? 'Enter your full name.' : null;
  const phoneError =
    phone.replace(/\D/g, '').length < 10 ? 'Enter a valid 10-digit mobile number.' : null;
  const addressError =
    preference === 'Home Delivery' && address.trim().length < 8
      ? 'Enter your complete delivery address.'
      : null;
  const pickupDateError =
    preference === 'Store Pickup'
      ? !pickupDate
        ? 'Choose a tentative pickup date.'
        : pickupDate < minPickupDate
          ? 'Pickup date cannot be in the past.'
          : null
      : null;

  const canSubmit = !nameError && !phoneError && !addressError && !pickupDateError;

  function getCustomerDetails(): CustomerOrderDetails {
    return {
      fullName,
      phone,
      preference,
      address,
      preferredPickupDate: pickupDate,
      notes,
    };
  }

  function handleClearCart() {
    if (items.length === 0) return;
    if (window.confirm('Remove all items from your cart?')) {
      clearCart();
      setError(null);
    }
  }

  async function handlePlaceOrder() {
    if (!canSubmit || placing) {
      setTouched({ name: true, phone: true, address: true, pickupDate: true });
      return;
    }
    setError(null);
    setPlacing(true);
    try {
      const { order } = await placeOrder(
        items.map(({ product, quantity }) => ({ productId: product.id, quantity })),
        getCustomerDetails(),
      );
      rememberLastOrder(order);
      clearCart();
      navigate('/order-success/', { replace: true, state: { order } });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not place the order. Please try again.');
    } finally {
      setPlacing(false);
    }
  }

  return (
    <div className="bg-cream min-h-screen">
      <SeoHead
        title="Checkout | Siddhivinayak Sports, Velachery"
        description="Review your Siddhivinayak Sports cart, enter your contact details, and place your order for store pickup or home delivery in Chennai."
        canonicalPath="/checkout/"
        noindex
      />

      <section className="py-8 sm:py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6">
          {/* Header card */}
          <header className="rounded-3xl bg-white border border-teal-deep/10 shadow-sm px-5 sm:px-8 py-5 sm:py-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-teal-deep">
                  Your Cart
                </h1>
                <p className="text-sm text-teal-deep/70 mt-1">
                  Review your items, add your details, and place your order.
                </p>
              </div>
              {items.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearCart}
                  className="shrink-0 text-xs font-bold uppercase tracking-[0.12em] text-teal-deep/70 hover:text-red-600 underline underline-offset-4 transition-colors"
                >
                  Clear cart
                </button>
              )}
            </div>
            <div className="mt-4 h-px bg-teal-deep/10" />
          </header>

          {items.length === 0 ? (
            <div className="rounded-3xl bg-white border border-teal-deep/10 shadow-sm p-10 sm:p-14 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-cream-soft border border-teal-deep/10 mx-auto flex items-center justify-center">
                <ShoppingBag className="w-7 h-7 text-teal-deep/60" />
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-teal-deep">
                Your cart is empty
              </h2>
              <p className="text-sm text-teal-deep/70 max-w-sm mx-auto">
                Browse our catalogue and add products to place an order.
              </p>
              <Link
                to="/products/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-teal-deep hover:bg-eyellow text-cream hover:text-teal-deep text-xs font-bold uppercase tracking-[0.14em] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Browse Products</span>
              </Link>
            </div>
          ) : (
            <>
              {/* Block 1 — Your Items */}
              <section className="rounded-3xl bg-white border border-teal-deep/10 shadow-sm p-5 sm:p-8 space-y-4">
                <SectionHeader step={1} label="Your Items" />

                <div className="space-y-3">
                  {items.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="rounded-2xl border border-teal-deep/10 bg-white p-4 space-y-3"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-14 h-14 rounded-xl bg-cream-soft border border-teal-deep/10 flex items-center justify-center overflow-hidden shrink-0">
                          {(product.image ?? product.brandLogoPath) ? (
                            <img
                              src={product.image ?? product.brandLogoPath}
                              alt={product.image ? product.name : product.brand}
                              className="w-full h-full object-contain p-1.5"
                            />
                          ) : (
                            <Package className="w-6 h-6 text-teal-deep/40" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-display text-base sm:text-lg font-bold uppercase leading-snug text-teal-deep">
                            {product.name}
                          </h3>
                          <p className="text-[11px] text-teal-deep/65 mt-0.5">
                            {[product.brand, [product.sport, product.category].filter(Boolean).join(' / ')]
                              .filter(Boolean)
                              .join(' · ')}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="w-10 h-10 -mr-2 -mt-2 rounded-full flex items-center justify-center text-teal-deep/50 hover:text-red-600 hover:bg-red-50 transition-colors shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        {product.variant && (
                          <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-cream-soft text-[11px] font-bold uppercase tracking-wide text-teal-deep">
                            {product.variant}
                          </span>
                        )}
                        <div className="inline-flex items-center rounded-full border border-teal-deep/15 bg-white">
                          <button
                            type="button"
                            onClick={() => decrementItem(product.id)}
                            aria-label={`Decrease quantity of ${product.name}`}
                            className="w-10 h-10 rounded-full flex items-center justify-center text-teal-deep hover:bg-cream-soft transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center text-sm font-bold text-teal-deep">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => incrementItem(product.id)}
                            aria-label={`Increase quantity of ${product.name}`}
                            className="w-10 h-10 rounded-full flex items-center justify-center text-teal-deep hover:bg-cream-soft transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="ml-auto text-right">
                          <div className="font-display text-lg font-bold text-teal-deep leading-none">
                            {formatInr(product.price * quantity)}
                          </div>
                          <div className="text-[11px] text-teal-deep/60 mt-1">
                            {formatInr(product.price)} × {quantity}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <Link
                    to="/products/"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-teal-deep/75 hover:text-teal-deep hover:underline"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Continue shopping</span>
                  </Link>
                </div>

                <div className="rounded-2xl bg-teal-deep text-cream px-5 py-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-cream/75">
                      Subtotal
                    </div>
                    <div className="text-xs text-cream/70 mt-0.5">
                      {items.length} line{items.length === 1 ? '' : 's'} · {totalItems} item
                      {totalItems === 1 ? '' : 's'}
                    </div>
                  </div>
                  <div className="font-display text-2xl font-bold whitespace-nowrap">
                    {formatInr(subtotal)}
                  </div>
                </div>
              </section>

              {/* Block 2 — Contact & Delivery */}
              <section className="rounded-3xl bg-white border border-teal-deep/10 shadow-sm p-5 sm:p-8 space-y-5">
                <SectionHeader step={2} label="Contact & Delivery" hint="* Required" />

                {/* Full name */}
                <div>
                  <label htmlFor="checkout-name" className={fieldLabelClass}>
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className={`${fieldIconClass} absolute left-4 top-1/2 -translate-y-1/2 text-teal-deep/50 pointer-events-none`} />
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      onBlur={() => markTouched('name')}
                      placeholder="Enter your full name"
                      className={`${fieldInputClass} ${
                        touched.name && nameError
                          ? 'border-red-400 focus:border-red-500'
                          : 'border-teal-deep/15 focus:border-teal-deep'
                      }`}
                    />
                  </div>
                  {touched.name && nameError && (
                    <p role="alert" className={fieldErrorClass}>
                      {nameError}
                    </p>
                  )}
                </div>

                {/* Mobile */}
                <div>
                  <label htmlFor="checkout-phone" className={fieldLabelClass}>
                    Mobile Number *
                  </label>
                  <div className="relative">
                    <Phone className={`${fieldIconClass} absolute left-4 top-1/2 -translate-y-1/2 text-teal-deep/50 pointer-events-none`} />
                    <input
                      id="checkout-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      onBlur={() => markTouched('phone')}
                      placeholder="+91 98XXX XXXXX"
                      className={`${fieldInputClass} ${
                        touched.phone && phoneError
                          ? 'border-red-400 focus:border-red-500'
                          : 'border-teal-deep/15 focus:border-teal-deep'
                      }`}
                    />
                  </div>
                  {touched.phone && phoneError && (
                    <p role="alert" className={fieldErrorClass}>
                      {phoneError}
                    </p>
                  )}
                </div>

                {/* Preference */}
                <div>
                  <span className={fieldLabelClass}>Fulfilment Preference *</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {(['Store Pickup', 'Home Delivery'] as FulfillmentPreference[]).map((opt) => {
                      const selected = preference === opt;
                      const Icon = opt === 'Store Pickup' ? Store : Truck;
                      return (
                        <button
                          key={opt}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setPreference(opt)}
                          className={`min-h-[48px] px-4 py-3 rounded-2xl border flex items-center gap-2.5 text-left text-xs font-bold uppercase tracking-wider transition-colors ${
                            selected
                              ? 'bg-teal-deep text-eyellow border-teal-deep'
                              : 'bg-white text-teal-deep border-teal-deep/15 hover:border-teal-deep'
                          }`}
                        >
                          <Icon className="w-4 h-4 shrink-0" />
                          <span>{opt === 'Store Pickup' ? 'Store Pickup (Velachery)' : 'Home Delivery'}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {preference === 'Home Delivery' ? (
                  <div>
                    <label htmlFor="checkout-address" className={fieldLabelClass}>
                      Delivery Address *
                    </label>
                    <div className="relative">
                      <MapPin className={`${fieldIconClass} absolute left-4 top-4 text-teal-deep/50 pointer-events-none`} />
                      <textarea
                        id="checkout-address"
                        rows={3}
                        required
                        autoComplete="street-address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        onBlur={() => markTouched('address')}
                        placeholder="House/Flat no., Street, Locality, Chennai PIN code"
                        className={`${fieldInputClass} resize-none ${
                          touched.address && addressError
                            ? 'border-red-400 focus:border-red-500'
                            : 'border-teal-deep/15 focus:border-teal-deep'
                        }`}
                      />
                    </div>
                    {touched.address && addressError && (
                      <p role="alert" className={fieldErrorClass}>
                        {addressError}
                      </p>
                    )}
                  </div>
                ) : (
                  <div>
                    <label htmlFor="checkout-pickup-date" className={fieldLabelClass}>
                      Tentative Pickup Date *
                    </label>
                    <div className="relative">
                      <CalendarDays className={`${fieldIconClass} absolute left-4 top-1/2 -translate-y-1/2 text-teal-deep/50 pointer-events-none`} />
                      <input
                        id="checkout-pickup-date"
                        type="date"
                        required
                        min={minPickupDate}
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        onBlur={() => markTouched('pickupDate')}
                        className={`${fieldInputClass} ${
                          touched.pickupDate && pickupDateError
                            ? 'border-red-400 focus:border-red-500'
                            : 'border-teal-deep/15 focus:border-teal-deep'
                        }`}
                      />
                    </div>
                    {touched.pickupDate && pickupDateError ? (
                      <p role="alert" className={fieldErrorClass}>
                        {pickupDateError}
                      </p>
                    ) : (
                      <p className="mt-1.5 text-xs text-teal-deep/60">
                        Pick a date you plan to collect your order from our Velachery store.
                      </p>
                    )}
                  </div>
                )}

                {/* Optional notes */}
                <div>
                  <label htmlFor="checkout-notes" className={fieldLabelClass}>
                    Order Instructions (Optional)
                  </label>
                  <div className="relative">
                    <MessageSquare className={`${fieldIconClass} absolute left-4 top-4 text-teal-deep/50 pointer-events-none`} />
                    <textarea
                      id="checkout-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Preferred size, grip, weight, or pickup timing..."
                      className={`${fieldInputClass} resize-none border-teal-deep/15 focus:border-teal-deep`}
                    />
                  </div>
                </div>

                {/* No online payment banner */}
                <div className="flex items-start gap-3 rounded-2xl bg-eyellow/20 border border-eyellow/70 px-4 py-3 text-xs text-teal-deep leading-relaxed">
                  <Info className="w-4 h-4 shrink-0 mt-0.5" />
                  <p>
                    No online payment needed — our store team will contact you on your mobile
                    number to confirm availability, pricing, and fulfilment.
                  </p>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="rounded-2xl bg-red-50 border border-red-200 p-4 flex items-start gap-3 text-sm text-red-700"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <p>{error}</p>
                  </div>
                )}

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={handlePlaceOrder}
                    disabled={!canSubmit || placing}
                    className="w-full min-h-[52px] inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-teal-deep hover:bg-eyellow text-cream hover:text-teal-deep font-display text-base sm:text-lg font-bold uppercase tracking-[0.08em] transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-teal-deep disabled:hover:text-cream"
                  >
                    {placing && <Loader2 className="w-5 h-5 animate-spin" />}
                    <span>
                      {placing ? 'Placing order...' : `Place order for ${formatInr(subtotal)}`}
                    </span>
                  </button>
                  <p className="text-center text-[11px] text-teal-deep/60 leading-relaxed">
                    By placing this order, you agree to be contacted by our store team to confirm
                    availability and pricing.
                  </p>
                </div>
              </section>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
