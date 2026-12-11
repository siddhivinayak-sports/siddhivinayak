import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileDown,
  MessageCircle,
  Plus,
  Minus,
  Trash2,
  ArrowLeft,
  AlertCircle,
  CheckCircle2,
  ShoppingBag,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatInr } from '@/components/CartDrawer';
import Breadcrumbs from '@/components/Breadcrumbs';
import HeroPixelOverlay from '@/components/HeroPixelOverlay';
import SeoHead from '@/components/SeoHead';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  CustomerOrderDetails,
  FulfillmentPreference,
} from '@/lib/whatsappOrder';
import { generateOrderPdf } from '@/lib/orderPdf';
import { placeOrder } from '@/lib/api';
import { PRODUCTS_CATALOGUE, ProductItem } from '@/data/products';
import { fromPaise } from '@sv/config';
import type { Order } from '@sv/types';
import { SITE_CONFIG } from '@/data/site';
import type { CartEntry } from '@/context/CartContext';

export default function CheckoutPage() {
  const { items, totalItems, subtotal, incrementItem, decrementItem, removeItem } = useCart();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [preference, setPreference] = useState<FulfillmentPreference>('Store Pickup');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [placing, setPlacing] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [whatsappHandoff, setWhatsappHandoff] = useState<{
    orderRef: string;
    tooLong: boolean;
    url: string;
  } | null>(null);
  const [pdfDownloading, setPdfDownloading] = useState(false);

  function getCustomerDetails(): CustomerOrderDetails {
    return {
      fullName,
      phone,
      preference,
      address,
      notes,
    };
  }

  function validateInputs(): string | null {
    if (items.length === 0) {
      return 'Your cart is empty. Please add at least one product before checking out.';
    }
    if (fullName.trim().length < 2) {
      return 'Please enter your full name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      return 'Please enter a valid 10-digit mobile number.';
    }
    if (preference === 'Home Delivery' && address.trim().length < 8) {
      return 'Please enter your complete delivery address.';
    }
    return null;
  }

  /** Server snapshot lines -> cart-shaped rows for the message + PDF builders. */
  function orderToCartEntries(order: Order): CartEntry[] {
    return order.lines.map((line) => {
      const staticProduct = PRODUCTS_CATALOGUE.find((p) => p.id === line.productId);
      const variant = line.variant ?? staticProduct?.variant;
      const product: ProductItem = {
        id: line.productId,
        name: line.name,
        sport: staticProduct?.sport ?? ('' as ProductItem['sport']),
        category: staticProduct?.category ?? '',
        brand: line.brand ?? staticProduct?.brand ?? '',
        ...(staticProduct?.brandLogoPath ? { brandLogoPath: staticProduct.brandLogoPath } : {}),
        ...(variant ? { variant } : {}),
        price: fromPaise(line.unitPricePaise),
        description: staticProduct?.description ?? '',
      };
      return { product, quantity: line.quantity };
    });
  }

  /**
   * One `Place order` action per the storefront contract: submit lines +
   * customer form to the server, which snapshots prices/names and creates a
   * single unconfirmed order (no stock move). Both handoffs reuse it.
   */
  async function ensurePlacedOrder(): Promise<Order | null> {
    if (placedOrder) return placedOrder;
    const validationError = validateInputs();
    if (validationError) {
      setError(validationError);
      return null;
    }
    setError(null);
    setPlacing(true);
    try {
      const { order } = await placeOrder(
        items.map(({ product, quantity }) => ({ productId: product.id, quantity })),
        getCustomerDetails(),
      );
      setPlacedOrder(order);
      return order;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not place the order. Please try again.');
      return null;
    } finally {
      setPlacing(false);
    }
  }

  async function handleWhatsAppOrder() {
    const order = await ensurePlacedOrder();
    if (!order) return;

    const entries = orderToCartEntries(order);
    const message = buildWhatsAppOrderMessage(entries, order.customer, order.totalPaise / 100, order.orderNo);
    const { url, isTooLong } = buildWhatsAppUrl(message);

    setWhatsappHandoff({
      orderRef: order.orderNo,
      tooLong: isTooLong,
      url,
    });

    if (!isTooLong) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  }

  async function handleDownloadPdf() {
    const order = await ensurePlacedOrder();
    if (!order) return;
    setPdfDownloading(true);
    try {
      await generateOrderPdf(
        orderToCartEntries(order),
        order.customer,
        order.totalPaise / 100,
        order.orderNo,
        new Date(order.createdAt),
      );
    } finally {
      setPdfDownloading(false);
    }
  }

  return (
    <div className="bg-cream min-h-screen">
      <SeoHead
        title="Checkout & WhatsApp Order | Siddhivinayak Sports, Velachery"
        description="Review your Siddhivinayak Sports cart, download your A4 PDF order summary, and send your order enquiry to our Velachery store via WhatsApp."
        canonicalPath="/checkout/"
        noindex
      />

      {/* Header Banner */}
      <section className="pt-5 pb-10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="relative overflow-hidden bg-teal-deep rounded-4xl px-6 py-10 sm:p-12 text-cream">
            <HeroPixelOverlay mosaicPositionClass="right-8 bottom-6" />
            <div className="relative z-10">
              <Breadcrumbs
                items={[
                  { label: 'Home', href: '/' },
                  { label: 'Products', href: '/products/' },
                  { label: 'Checkout', href: '/checkout/' },
                ]}
              />
              <span className="inline-block px-3.5 py-1.5 rounded-full bg-cream/10 text-eyellow text-[11px] font-bold tracking-[0.2em] uppercase mb-3">
                WHATSAPP ORDER CHECKOUT
              </span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight leading-[0.95]">
                REVIEW ORDER &amp; SEND TO STORE.
              </h1>
              <p className="text-sm sm:text-base text-cream/85 max-w-2xl mt-3 leading-relaxed">
                Enter your contact details below to download an A4 PDF order summary or open WhatsApp
                with your prefilled order message for Siddhivinayak Sports.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          {items.length === 0 ? (
            <div className="rounded-4xl bg-cream-soft border border-teal-deep/12 p-12 text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-cream mx-auto flex items-center justify-center border border-teal-deep/10">
                <ShoppingBag className="w-7 h-7 text-teal-deep/60" />
              </div>
              <h2 className="font-display text-3xl font-bold uppercase text-teal-deep">
                Your Cart Is Currently Empty
              </h2>
              <p className="text-sm text-teal-deep/80 max-w-md mx-auto">
                Add products from our sports catalogue before proceeding to WhatsApp checkout or
                downloading an order summary PDF.
              </p>
              <Link
                to="/products/"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-teal-deep hover:bg-eyellow text-cream hover:text-teal-deep text-xs font-bold uppercase tracking-[0.15em] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Browse Products</span>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Customer Details Form */}
              <div className="lg:col-span-6 bg-cream-card rounded-3xl border border-teal-deep/12 p-7 sm:p-9 space-y-6">
                <div className="flex items-center justify-between border-b border-teal-deep/10 pb-4">
                  <div>
                    <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-teal-deep/70">
                      STEP 1 · CUSTOMER DETAILS
                    </span>
                    <h2 className="font-display text-3xl font-bold uppercase text-teal-deep mt-1">
                      YOUR INFORMATION
                    </h2>
                  </div>
                  <span className="text-xs font-bold text-teal-deep bg-cream-soft px-3 py-1.5 rounded-full">
                    Ref: {placedOrder ? placedOrder.orderNo : 'Pending'}
                  </span>
                </div>

                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-xs font-bold uppercase tracking-[0.15em] text-teal-deep mb-2"
                    >
                      Customer Full Name *
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full rounded-2xl border border-teal-deep/15 bg-cream px-4 py-3.5 text-sm text-teal-deep placeholder:text-teal-deep/60 focus:border-teal-deep focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-xs font-bold uppercase tracking-[0.15em] text-teal-deep mb-2"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-2xl border border-teal-deep/15 bg-cream px-4 py-3.5 text-sm text-teal-deep placeholder:text-teal-deep/60 focus:border-teal-deep focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-bold uppercase tracking-[0.15em] text-teal-deep mb-2">
                      Delivery or Store Pickup Preference *
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {(['Store Pickup', 'Home Delivery'] as FulfillmentPreference[]).map((opt) => {
                        const selected = preference === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setPreference(opt)}
                            className={`px-4 py-3.5 rounded-2xl border text-left text-xs font-bold uppercase tracking-wider transition-colors ${
                              selected
                                ? 'bg-teal-deep text-eyellow border-teal-deep'
                                : 'bg-cream text-teal-deep border-teal-deep/15 hover:border-teal-deep'
                            }`}
                          >
                            {opt === 'Store Pickup'
                              ? 'Store Pickup (Velachery)'
                              : 'Home Delivery'}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {preference === 'Home Delivery' && (
                    <div>
                      <label
                        htmlFor="checkout-address"
                        className="block text-xs font-bold uppercase tracking-[0.15em] text-teal-deep mb-2"
                      >
                        Delivery Address *
                      </label>
                      <textarea
                        id="checkout-address"
                        rows={3}
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="House/Flat no., Street, Locality, Chennai PIN code"
                        className="w-full rounded-2xl border border-teal-deep/15 bg-cream px-4 py-3.5 text-sm text-teal-deep placeholder:text-teal-deep/60 focus:border-teal-deep focus:outline-none resize-none"
                      />
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="checkout-notes"
                      className="block text-xs font-bold uppercase tracking-[0.15em] text-teal-deep mb-2"
                    >
                      Additional Order Notes (Optional)
                    </label>
                    <textarea
                      id="checkout-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Preferred size, grip, weight, or pickup timing..."
                      className="w-full rounded-2xl border border-teal-deep/15 bg-cream px-4 py-3.5 text-sm text-teal-deep placeholder:text-teal-deep/60 focus:border-teal-deep focus:outline-none resize-none"
                    />
                  </div>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="rounded-2xl bg-peach-soft border border-peach p-4 flex items-start gap-3 text-sm text-teal-deep"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <p>{error}</p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={handleWhatsAppOrder}
                    disabled={placing}
                    className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-teal-deep hover:bg-eyellow text-cream hover:text-teal-deep text-xs font-bold uppercase tracking-[0.15em] transition-colors disabled:opacity-60"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{placing ? 'Placing Order...' : 'Place Order on WhatsApp'}</span>
                  </button>

                  <button
                    type="button"
                    disabled={pdfDownloading || placing}
                    onClick={handleDownloadPdf}
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-cream border border-teal-deep/25 hover:border-teal-deep text-teal-deep text-xs font-bold uppercase tracking-[0.15em] transition-colors disabled:opacity-60"
                  >
                    <FileDown className="w-4 h-4" />
                    <span>{pdfDownloading ? 'Generating PDF...' : 'Download Order PDF'}</span>
                  </button>
                </div>

                {/* WhatsApp Handoff Instructions (Never claims auto-confirmed) */}
                {whatsappHandoff && (
                  <div
                    role="status"
                    className="rounded-2xl bg-cream-soft border border-teal-deep/20 p-5 space-y-3 text-sm text-teal-deep"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-teal-deep shrink-0 mt-0.5" />
                      <div className="space-y-1.5">
                        {whatsappHandoff.tooLong ? (
                          <>
                            <p className="font-bold">
                              Order list is too long for a single WhatsApp URL.
                            </p>
                            <p className="text-xs text-teal-deep/80 leading-relaxed">
                              Please click <strong>Download Order PDF</strong> above and send the
                              PDF directly to Siddhivinayak Sports on WhatsApp (
                              <strong>{SITE_CONFIG.phoneDisplay}</strong>).
                            </p>
                          </>
                        ) : (
                          <>
                            <p className="font-bold">
                              Order {whatsappHandoff.orderRef} recorded — WhatsApp opened with your prefilled order.
                            </p>
                            <p className="text-xs text-teal-deep/80 leading-relaxed">
                              Please press <strong>Send</strong> inside WhatsApp to deliver your
                              order enquiry to {SITE_CONFIG.phoneDisplay}. Your order is not
                              confirmed until our store team replies.
                            </p>
                            <a
                              href={whatsappHandoff.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-block text-xs font-bold uppercase tracking-wider underline pt-1"
                            >
                              Re-open WhatsApp Message
                            </a>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Right: Order Items & Summary */}
              <div className="lg:col-span-6 bg-cream-soft rounded-3xl border border-teal-deep/12 p-7 sm:p-9 space-y-6">
                <div className="flex items-center justify-between border-b border-teal-deep/10 pb-4">
                  <div>
                    <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-teal-deep/70">
                      STEP 2 · ORDER SUMMARY
                    </span>
                    <h2 className="font-display text-3xl font-bold uppercase text-teal-deep mt-1">
                      SELECTED ITEMS ({totalItems})
                    </h2>
                  </div>
                  <Link
                    to="/products/"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-deep hover:underline"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Add More</span>
                  </Link>
                </div>

                <div className="rounded-2xl bg-peach-soft border border-peach px-4 py-3 text-xs text-teal-deep">
                  <strong>Demo Pricing Notice:</strong> Listed prices are temporary demonstration
                  prices and must be confirmed by Siddhivinayak Sports.
                </div>

                <div className="space-y-3">
                  {items.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="rounded-2xl bg-cream border border-teal-deep/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold tracking-[0.18em] uppercase text-teal-deep/70">
                          {product.brand} · {product.sport} / {product.category}
                        </span>
                        <h3 className="font-display text-lg font-bold uppercase text-teal-deep leading-snug">
                          {product.name}
                        </h3>
                        <p className="text-xs text-teal-deep/75">
                          Unit Price: {formatInr(product.price)}
                          {product.variant ? ` · ${product.variant}` : ''}
                        </p>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                        <div className="inline-flex items-center gap-1 rounded-full bg-cream-soft border border-teal-deep/15 p-1">
                          <button
                            type="button"
                            onClick={() => decrementItem(product.id)}
                            aria-label={`Decrease quantity of ${product.name}`}
                            className="w-7 h-7 rounded-full hover:bg-cream flex items-center justify-center text-teal-deep"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-6 text-center text-xs font-bold text-teal-deep">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => incrementItem(product.id)}
                            aria-label={`Increase quantity of ${product.name}`}
                            className="w-7 h-7 rounded-full hover:bg-cream flex items-center justify-center text-teal-deep"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-right min-w-[78px]">
                          <span className="font-display text-lg font-bold text-teal-deep">
                            {formatInr(product.price * quantity)}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="text-teal-deep/50 hover:text-teal-deep p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="pt-5 border-t border-teal-deep/15 space-y-2.5">
                  <div className="flex items-center justify-between text-sm text-teal-deep/85">
                    <span>Subtotal ({totalItems} items)</span>
                    <span className="font-semibold">{formatInr(subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-teal-deep/10">
                    <span className="font-display text-2xl font-bold uppercase text-teal-deep">
                      Estimated Total
                    </span>
                    <span className="font-display text-3xl font-bold text-teal-deep">
                      {formatInr(subtotal)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
