import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { CartEntry } from '@/context/CartContext';
import { CustomerOrderDetails } from './whatsappOrder';
import { SITE_CONFIG } from '@/data/site';

function formatPdfInr(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-IN')}`;
}

async function loadLogoDataUrl(): Promise<string | null> {
  try {
    const res = await fetch('/images/siddhivinayak-logo.png');
    if (!res.ok) return null;
    const blob = await res.blob();
    return await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : null);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export async function generateOrderPdf(
  items: CartEntry[],
  customer: CustomerOrderDetails,
  subtotal: number,
  orderRef: string,
  orderDate: Date
): Promise<void> {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;

  const deepTeal: [number, number, number] = [14, 79, 74];
  const creamBg: [number, number, number] = [241, 238, 232];
  const electricYellow: [number, number, number] = [245, 229, 0];
  const darkText: [number, number, number] = [14, 52, 49];

  // Header Banner (Deep Teal)
  doc.setFillColor(...deepTeal);
  doc.rect(0, 0, pageWidth, 42, 'F');

  // Electric Yellow accent strip
  doc.setFillColor(...electricYellow);
  doc.rect(0, 42, pageWidth, 2, 'F');

  // Shop Logo
  const logoDataUrl = await loadLogoDataUrl();
  if (logoDataUrl) {
    doc.addImage(logoDataUrl, 'PNG', margin, 8, 24, 24);
  }

  const textLeft = logoDataUrl ? margin + 29 : margin;
  doc.setTextColor(241, 238, 232);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.text('SIDDHIVINAYAK SPORTS', textLeft, 16);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(
    'Door No. 109, 1st Floor, Velachery Bypass Road, Above Punjab Handloom,',
    textLeft,
    22.5
  );
  doc.text('Velachery, Chennai, Tamil Nadu - 600042, India', textLeft, 27);
  doc.text(`Phone / WhatsApp: ${SITE_CONFIG.phoneDisplay}`, textLeft, 32);

  // Document Title on right
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(...electricYellow);
  doc.text('ORDER SUMMARY', pageWidth - margin, 17, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(241, 238, 232);
  doc.text(`Ref: ${orderRef}`, pageWidth - margin, 23.5, { align: 'right' });
  doc.text(
    `Date: ${orderDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })}`,
    pageWidth - margin,
    28.5,
    { align: 'right' }
  );

  // Customer Details Box (Cream)
  doc.setFillColor(...creamBg);
  doc.roundedRect(margin, 50, pageWidth - margin * 2, 34, 3, 3, 'F');

  doc.setTextColor(...deepTeal);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('CUSTOMER DETAILS', margin + 5, 57);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...darkText);
  doc.text(`Name: ${customer.fullName.trim()}`, margin + 5, 63.5);
  doc.text(`Mobile: ${customer.phone.trim()}`, margin + 5, 69);
  doc.text(`Preference: ${customer.preference}`, margin + 95, 63.5);

  const addressLine =
    customer.preference === 'Home Delivery' && customer.address.trim()
      ? `Address: ${customer.address.trim()}`
      : 'Pickup: Siddhivinayak Sports, Velachery Bypass Road, Chennai';
  const wrappedAddress = doc.splitTextToSize(addressLine, pageWidth - margin * 2 - 10);
  doc.text(wrappedAddress.slice(0, 2), margin + 5, 74.5);

  // Order Items Table
  const tableRows = items.map(({ product, quantity }, index) => [
    String(index + 1),
    product.variant ? `${product.name} (${product.variant})` : product.name,
    product.brand,
    `${product.sport} / ${product.category}`,
    String(quantity),
    formatPdfInr(product.price),
    formatPdfInr(product.price * quantity),
  ]);

  autoTable(doc, {
    startY: 90,
    margin: { left: margin, right: margin, bottom: 32 },
    head: [['S.No.', 'Product Name', 'Brand', 'Sport / Category', 'Qty', 'Unit Price', 'Line Total']],
    body: tableRows,
    showHead: 'everyPage',
    theme: 'grid',
    headStyles: {
      fillColor: deepTeal,
      textColor: [241, 238, 232],
      fontStyle: 'bold',
      fontSize: 8.5,
      halign: 'left',
    },
    bodyStyles: {
      textColor: darkText,
      fontSize: 8.2,
      cellPadding: 3,
      valign: 'middle',
    },
    alternateRowStyles: {
      fillColor: [248, 246, 242],
    },
    columnStyles: {
      0: { cellWidth: 12, halign: 'center' },
      1: { cellWidth: 52 },
      2: { cellWidth: 22 },
      3: { cellWidth: 38 },
      4: { cellWidth: 12, halign: 'center' },
      5: { cellWidth: 23, halign: 'right' },
      6: { cellWidth: 23, halign: 'right' },
    },
  });

  // Order Totals Block
  const finalY = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? 140;
  let summaryY = finalY + 8;

  if (summaryY + 42 > pageHeight - 25) {
    doc.addPage();
    summaryY = 20;
  }

  doc.setFillColor(...creamBg);
  doc.roundedRect(pageWidth - margin - 78, summaryY, 78, 24, 3, 3, 'F');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...darkText);
  doc.text('Subtotal:', pageWidth - margin - 73, summaryY + 8);
  doc.text(formatPdfInr(subtotal), pageWidth - margin - 5, summaryY + 8, { align: 'right' });

  doc.setDrawColor(...deepTeal);
  doc.line(pageWidth - margin - 73, summaryY + 12, pageWidth - margin - 5, summaryY + 12);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...deepTeal);
  doc.text('Estimated Total:', pageWidth - margin - 73, summaryY + 19);
  doc.text(formatPdfInr(subtotal), pageWidth - margin - 5, summaryY + 19, { align: 'right' });

  if (customer.notes.trim()) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...deepTeal);
    doc.text('Order Notes:', margin, summaryY + 6);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...darkText);
    const wrappedNotes = doc.splitTextToSize(customer.notes.trim(), 95);
    doc.text(wrappedNotes.slice(0, 3), margin, summaryY + 12);
  }

  // Footer on every page
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setDrawColor(200, 195, 185);
    doc.line(margin, pageHeight - 22, pageWidth - margin, pageHeight - 22);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...deepTeal);
    doc.text(
      'Note: Prices are temporary demonstration prices and subject to confirmation by Siddhivinayak Sports.',
      margin,
      pageHeight - 17
    );

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...darkText);
    doc.text(
      `Siddhivinayak Sports · ${SITE_CONFIG.phoneDisplay} · Instagram: ${SITE_CONFIG.instagramHandle} · Thank you for choosing Siddhivinayak Sports!`,
      margin,
      pageHeight - 12
    );
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - margin, pageHeight - 12, { align: 'right' });
  }

  doc.save(`Siddhivinayak-Sports-Order-${orderRef}.pdf`);
}
