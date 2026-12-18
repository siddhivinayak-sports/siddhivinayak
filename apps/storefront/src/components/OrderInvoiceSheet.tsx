import { forwardRef } from 'react';
import type { CSSProperties } from 'react';
import type { Order } from '@sv/types';
import { formatInrPaise } from '@sv/config';
import { SITE_CONFIG } from '@/data/site';

const TEAL = '#0E4F4A';
const CREAM = '#F1EEE8';
const CREAM_CARD = '#F7F5F0';
const YELLOW = '#F5E500';
const BORDER = '#DCD6CB';
const MUTED = '#4A6B68';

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

function formatPickupDate(value?: string): string {
  if (!value) return '—';
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

const thStyle: CSSProperties = {
  padding: '8px 10px',
  textAlign: 'left',
  fontSize: 10.5,
  fontWeight: 700,
  color: CREAM,
  letterSpacing: '0.04em',
  textTransform: 'uppercase',
  border: `1px solid ${TEAL}`,
};
const tdStyle: CSSProperties = {
  padding: '8px 10px',
  border: `1px solid ${BORDER}`,
  color: TEAL,
  verticalAlign: 'top',
};

/**
 * Hidden offscreen invoice/receipt template. The same order snapshot that
 * drives the success page drives this sheet; the PDF is a capture of it.
 */
const OrderInvoiceSheet = forwardRef<HTMLDivElement, { order: Order }>(
  function OrderInvoiceSheet({ order }, ref) {
    const customer = order.customer;
    const isPickup = customer.preference === 'Store Pickup';

    return (
      <div
        aria-hidden="true"
        style={{ position: 'fixed', left: -10000, top: 0, pointerEvents: 'none', zIndex: -1 }}
      >
        <div
          ref={ref}
          style={{
            width: 794,
            background: '#ffffff',
            color: TEAL,
            fontFamily: "'Manrope', Arial, sans-serif",
            fontSize: 12.5,
            lineHeight: 1.45,
          }}
        >
          {/* Header band */}
          <div style={{ background: TEAL, padding: '24px 40px 22px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <tbody>
                <tr>
                  <td style={{ verticalAlign: 'top', width: '58%' }}>
                    <img
                      src="/images/siddhivinayak-logo.png"
                      alt=""
                      style={{
                        width: 52,
                        height: 52,
                        objectFit: 'contain',
                        display: 'block',
                        marginBottom: 10,
                        background: CREAM,
                        borderRadius: 8,
                        padding: 4,
                      }}
                    />
                    <div
                      style={{
                        fontFamily: "'Oswald', Arial, sans-serif",
                        fontWeight: 700,
                        fontSize: 22,
                        letterSpacing: '0.05em',
                        color: CREAM,
                        lineHeight: 1.1,
                      }}
                    >
                      SIDDHIVINAYAK SPORTS
                    </div>
                    <div style={{ fontSize: 10.5, color: '#D7DFDD', marginTop: 6 }}>
                      {SITE_CONFIG.address.full}
                    </div>
                    <div style={{ fontSize: 10.5, color: '#D7DFDD' }}>
                      Phone / WhatsApp: {SITE_CONFIG.phoneDisplay}
                    </div>
                  </td>
                  <td style={{ verticalAlign: 'top', textAlign: 'right' }}>
                    <div
                      style={{
                        fontFamily: "'Oswald', Arial, sans-serif",
                        fontWeight: 700,
                        fontSize: 19,
                        letterSpacing: '0.08em',
                        color: YELLOW,
                      }}
                    >
                      ORDER SUMMARY
                    </div>
                    <div style={{ fontSize: 12.5, color: CREAM, marginTop: 8 }}>
                      Order No: <strong>{order.orderNo}</strong>
                    </div>
                    <div style={{ fontSize: 10.5, color: '#D7DFDD', marginTop: 3 }}>
                      Placed: {formatDateTime(order.createdAt)}
                    </div>
                    <div style={{ fontSize: 10.5, color: '#D7DFDD' }}>
                      Status: Awaiting store confirmation
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={{ height: 6, background: YELLOW }} />

          <div style={{ padding: '22px 40px 30px' }}>
            {/* Customer + fulfilment */}
            <div
              style={{
                background: CREAM,
                borderRadius: 10,
                padding: '14px 16px',
                marginBottom: 18,
              }}
            >
              <div
                style={{
                  fontFamily: "'Oswald', Arial, sans-serif",
                  fontWeight: 700,
                  fontSize: 13,
                  letterSpacing: '0.08em',
                  marginBottom: 8,
                }}
              >
                CUSTOMER &amp; FULFILMENT
              </div>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11.5 }}>
                <tbody>
                  <tr>
                    <td style={{ padding: '2px 0', width: '50%' }}>
                      <span style={{ color: MUTED }}>Name: </span>
                      <strong>{customer.fullName}</strong>
                    </td>
                    <td style={{ padding: '2px 0' }}>
                      <span style={{ color: MUTED }}>Mobile: </span>
                      <strong>{customer.phone}</strong>
                    </td>
                  </tr>
                  <tr>
                    <td style={{ padding: '2px 0' }}>
                      <span style={{ color: MUTED }}>Preference: </span>
                      {customer.preference}
                    </td>
                    <td style={{ padding: '2px 0' }}>
                      {isPickup ? (
                        <>
                          <span style={{ color: MUTED }}>Tentative pickup: </span>
                          {formatPickupDate(customer.preferredPickupDate)}
                        </>
                      ) : null}
                    </td>
                  </tr>
                  {!isPickup && customer.address ? (
                    <tr>
                      <td colSpan={2} style={{ padding: '2px 0' }}>
                        <span style={{ color: MUTED }}>Delivery address: </span>
                        {customer.address}
                      </td>
                    </tr>
                  ) : null}
                  {customer.notes ? (
                    <tr>
                      <td colSpan={2} style={{ padding: '2px 0' }}>
                        <span style={{ color: MUTED }}>Notes: </span>
                        {customer.notes}
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>

            {/* Items table */}
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11.5 }}>
              <thead>
                <tr>
                  <th style={{ ...thStyle, width: 26, textAlign: 'center' }}>#</th>
                  <th style={thStyle}>Item</th>
                  <th style={{ ...thStyle, width: 100 }}>Brand</th>
                  <th style={{ ...thStyle, width: 40, textAlign: 'center' }}>Qty</th>
                  <th style={{ ...thStyle, width: 82, textAlign: 'right' }}>Unit Price</th>
                  <th style={{ ...thStyle, width: 86, textAlign: 'right' }}>Line Total</th>
                </tr>
              </thead>
              <tbody>
                {order.lines.map((line, index) => (
                  <tr
                    key={line.productId}
                    style={{ background: index % 2 === 1 ? CREAM_CARD : '#ffffff' }}
                  >
                    <td style={{ ...tdStyle, textAlign: 'center' }}>{index + 1}</td>
                    <td style={tdStyle}>
                      <strong>{line.name}</strong>
                      {line.variant ? (
                        <span style={{ color: MUTED }}> ({line.variant})</span>
                      ) : null}
                    </td>
                    <td style={tdStyle}>{line.brand ?? '—'}</td>
                    <td style={{ ...tdStyle, textAlign: 'center' }}>{line.quantity}</td>
                    <td style={{ ...tdStyle, textAlign: 'right', whiteSpace: 'nowrap' }}>
                      {formatInrPaise(line.unitPricePaise)}
                    </td>
                    <td
                      style={{
                        ...tdStyle,
                        textAlign: 'right',
                        whiteSpace: 'nowrap',
                        fontWeight: 700,
                      }}
                    >
                      {formatInrPaise(line.lineTotalPaise)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Totals */}
            <table
              style={{
                marginLeft: 'auto',
                marginTop: 14,
                width: 270,
                borderCollapse: 'collapse',
                fontSize: 12,
              }}
            >
              <tbody>
                <tr>
                  <td style={{ padding: '4px 0', color: MUTED }}>
                    Subtotal ({order.itemCount} item{order.itemCount === 1 ? '' : 's'})
                  </td>
                  <td style={{ padding: '4px 0', textAlign: 'right' }}>
                    {formatInrPaise(order.subtotalPaise)}
                  </td>
                </tr>
                <tr>
                  <td
                    style={{
                      padding: '8px 0 2px',
                      borderTop: `2px solid ${TEAL}`,
                      fontFamily: "'Oswald', Arial, sans-serif",
                      fontWeight: 700,
                      fontSize: 14,
                      letterSpacing: '0.04em',
                    }}
                  >
                    ESTIMATED TOTAL
                  </td>
                  <td
                    style={{
                      padding: '8px 0 2px',
                      borderTop: `2px solid ${TEAL}`,
                      textAlign: 'right',
                      fontFamily: "'Oswald', Arial, sans-serif",
                      fontWeight: 700,
                      fontSize: 16,
                    }}
                  >
                    {formatInrPaise(order.totalPaise)}
                  </td>
                </tr>
              </tbody>
            </table>

            {/* Footer */}
            <div
              style={{
                borderTop: `1px solid ${BORDER}`,
                marginTop: 24,
                paddingTop: 12,
                textAlign: 'center',
                fontSize: 10,
                color: MUTED,
              }}
            >
              Thank you for choosing Siddhivinayak Sports! · {SITE_CONFIG.phoneDisplay} · Instagram:{' '}
              {SITE_CONFIG.instagramHandle}
            </div>
          </div>
        </div>
      </div>
    );
  },
);

export default OrderInvoiceSheet;
