import { useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Check,
  MessageCircle,
  Download,
  ShoppingBag,
  ArrowLeft,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import SeoHead from '@/components/SeoHead';
import OrderInvoiceSheet from '@/components/OrderInvoiceSheet';
import { SITE_CONFIG } from '@/data/site';
import { generateOrderPdfFromElement } from '@/lib/orderPdf';
import {
  buildWhatsAppFallbackMessage,
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
} from '@/lib/whatsappOrder';
import { orderToCartEntries, readLastOrder } from '@/lib/orderView';
import { formatInrPaise, fromPaise } from '@sv/config';
import type { Order } from '@sv/types';

function formatDateTime(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function OrderSuccessPage() {
  const location = useLocation();
  const stateOrder = (location.state as { order?: Order } | null)?.order ?? null;
  const [order] = useState<Order | null>(() => readLastOrder() ?? stateOrder);
  const [pdfDownloading, setPdfDownloading] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  if (!order) {
    return (
      <div className="bg-cream min-h-screen">
        <SeoHead
          title="Order Status | Siddhivinayak Sports"
          description="Check the status of your recent Siddhivinayak Sports order."
          canonicalPath="/order-success/"
          noindex
        />
        <section className="py-10 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="rounded-3xl bg-white border border-teal-deep/10 shadow-sm p-10 sm:p-14 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-cream-soft border border-teal-deep/10 mx-auto flex items-center justify-center">
                <ShoppingBag className="w-7 h-7 text-teal-deep/60" />
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold uppercase text-teal-deep">
                No order to show
              </h1>
              <p className="text-sm text-teal-deep/70 max-w-sm mx-auto">
                We couldn&apos;t find a recent order on this device. If you have just placed one,
                contact the store on {SITE_CONFIG.phoneDisplay} with your order reference.
              </p>
              <Link
                to="/products/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-teal-deep hover:bg-eyellow text-cream hover:text-teal-deep text-xs font-bold uppercase tracking-[0.14em] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Browse Products</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const activeOrder: Order = order;
  const entries = orderToCartEntries(activeOrder);
  const total = fromPaise(activeOrder.totalPaise);
  const detailedMessage = buildWhatsAppOrderMessage(
    entries,
    activeOrder.customer,
    total,
    activeOrder.orderNo,
  );
  const { url: detailedUrl, isTooLong } = buildWhatsAppUrl(detailedMessage);
  const whatsappUrl = isTooLong
    ? buildWhatsAppUrl(
        buildWhatsAppFallbackMessage(
          activeOrder.customer,
          activeOrder.itemCount,
          activeOrder.orderNo,
        ),
      ).url
    : detailedUrl;

  async function handleDownloadPdf() {
    const element = sheetRef.current;
    if (!element) {
      setPdfError('Could not prepare the PDF. Please try again.');
      return;
    }
    setPdfDownloading(true);
    setPdfError(null);
    try {
      await generateOrderPdfFromElement(element, activeOrder.orderNo);
    } catch {
      setPdfError('Could not prepare the PDF. Please try again.');
    } finally {
      setPdfDownloading(false);
    }
  }

  return (
    <div className="bg-cream min-h-screen">
      <SeoHead
        title={`Order ${activeOrder.orderNo} Placed | Siddhivinayak Sports`}
        description="Your order has been placed with Siddhivinayak Sports, Velachery. The store will contact you on your provided number to confirm."
        canonicalPath="/order-success/"
        noindex
      />

      <section className="py-8 sm:py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="rounded-3xl bg-white border-2 border-teal-deep/25 shadow-sm p-6 sm:p-10">
            {/* Confirmation */}
            <div className="text-center space-y-2.5">
              <div className="mx-auto w-16 h-16 rounded-full bg-teal-deep text-eyellow flex items-center justify-center">
                <Check className="w-8 h-8" strokeWidth={2.5} />
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-teal-deep">
                Order placed successfully
              </h1>
              <p className="font-mono text-sm font-bold tracking-wider text-teal-deep">
                {activeOrder.orderNo}
              </p>
              <p className="text-xs text-teal-deep/60">{formatDateTime(activeOrder.createdAt)}</p>
              <p className="text-sm text-teal-deep/80 max-w-md mx-auto leading-relaxed">
                We&apos;ll WhatsApp you at{' '}
                <strong className="text-teal-deep">{activeOrder.customer.phone}</strong> to confirm
                availability, pricing, and your{' '}
                {activeOrder.customer.preference === 'Store Pickup' ? 'pickup' : 'delivery'}.
              </p>
            </div>

            {/* CTAs */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[52px] inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-teal-deep hover:bg-eyellow text-cream hover:text-teal-deep text-xs font-bold uppercase tracking-[0.14em] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={pdfDownloading}
                className="w-full min-h-[52px] inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-white border border-teal-deep/30 hover:border-teal-deep text-teal-deep text-xs font-bold uppercase tracking-[0.14em] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {pdfDownloading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Download className="w-4 h-4" />
                )}
                <span>{pdfDownloading ? 'Preparing PDF...' : 'Download order copy'}</span>
              </button>
            </div>

            {pdfError && (
              <p
                role="alert"
                className="mt-3 flex items-center justify-center gap-2 text-xs font-semibold text-red-600"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                {pdfError}
              </p>
            )}

            {/* Compact recap */}
            <div className="mt-8 pt-6 border-t border-teal-deep/10 space-y-4">
              <ol className="space-y-2.5">
                {activeOrder.lines.map((line, index) => (
                  <li
                    key={line.productId}
                    className="flex items-start justify-between gap-4 text-sm text-teal-deep"
                  >
                    <span className="min-w-0">
                      <span className="text-teal-deep/50 font-semibold mr-1.5">{index + 1}.</span>{' '}
                      {line.name}
                      {line.variant ? ` · ${line.variant}` : ''} × {line.quantity}
                    </span>
                    <span className="font-semibold whitespace-nowrap">
                      {formatInrPaise(line.lineTotalPaise)}
                    </span>
                  </li>
                ))}
              </ol>

              <div className="rounded-2xl bg-eyellow/20 border border-eyellow/60 px-5 py-3.5 flex items-center justify-between gap-4">
                <span className="font-display text-lg font-bold uppercase text-teal-deep">
                  Estimated Total
                </span>
                <span className="font-display text-2xl font-bold text-teal-deep whitespace-nowrap">
                  {formatInrPaise(activeOrder.totalPaise)}
                </span>
              </div>

              <p className="text-center text-xs text-teal-deep/60">
                {activeOrder.lines.length} line{activeOrder.lines.length === 1 ? '' : 's'} ·{' '}
                {activeOrder.itemCount} item{activeOrder.itemCount === 1 ? '' : 's'}
              </p>

              <div className="text-center pt-1">
                <Link
                  to="/products/"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-teal-deep hover:underline"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Continue shopping</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hidden offscreen invoice template captured for the PDF download */}
      <OrderInvoiceSheet ref={sheetRef} order={activeOrder} />
    </div>
  );
}
