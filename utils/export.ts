import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export async function exportToPNG(element: HTMLElement, filename: string = 'quotation'): Promise<void> {
  const canvas = await html2canvas(element, {
    scale: 3, // High DPI
    useCORS: true,
    logging: false,
    backgroundColor: '#faf8f3', // Beige background from reference
  });

  const link = document.createElement('a');
  link.download = `${filename}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export async function exportToPDF(element: HTMLElement, filename: string = 'quotation'): Promise<void> {
  // Use html2canvas for better visual fidelity, then convert to PDF
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: '#faf8f3',
    windowWidth: element.scrollWidth,
    windowHeight: element.scrollHeight,
  });

  const imgData = canvas.toDataURL('image/png', 1.0);
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();
  const imgWidth = canvas.width;
  const imgHeight = canvas.height;
  
  // Calculate ratio to fit A4
  const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
  const imgX = (pdfWidth - imgWidth * ratio) / 2;
  const imgY = 0;
  const scaledWidth = imgWidth * ratio;
  const scaledHeight = imgHeight * ratio;

  // Add image to PDF
  pdf.addImage(imgData, 'PNG', imgX, imgY, scaledWidth, scaledHeight);
  
  // Save PDF
  pdf.save(`${filename}.pdf`);
}

