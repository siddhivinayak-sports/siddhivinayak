import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

/**
 * Renders the hidden order invoice template to a one-page A4 PDF.
 * The template element (see OrderInvoiceSheet) is the single source of layout —
 * this function only captures it, never rebuilds the layout in JS.
 */
export async function generateOrderPdfFromElement(
  element: HTMLElement,
  orderNo: string,
): Promise<void> {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  // Ensure the logo image has finished decoding before the capture.
  const images = Array.from(element.querySelectorAll('img'));
  await Promise.all(
    images.map(
      (img) =>
        new Promise<void>((resolve) => {
          if (img.complete) resolve();
          else {
            img.onload = () => resolve();
            img.onerror = () => resolve();
          }
        }),
    ),
  );

  const canvas = await html2canvas(element, {
    scale: 2,
    backgroundColor: '#ffffff',
    useCORS: true,
    logging: false,
  });

  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 10;
  const maxWidth = pageWidth - margin * 2;
  const maxHeight = pageHeight - margin * 2;

  const ratio = Math.min(maxWidth / canvas.width, maxHeight / canvas.height);
  const imageWidth = canvas.width * ratio;
  const imageHeight = canvas.height * ratio;
  const x = (pageWidth - imageWidth) / 2;
  const y = margin;

  const imageData = canvas.toDataURL('image/jpeg', 0.95);
  pdf.addImage(imageData, 'JPEG', x, y, imageWidth, imageHeight);
  pdf.save(`Order-${orderNo}.pdf`);
}
