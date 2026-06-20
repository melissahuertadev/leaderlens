import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export async function downloadReportAsPng(element: HTMLElement, fileName = 'leaderlens-report.png') {
  const canvas = await html2canvas(element, { backgroundColor: '#f8fbff', scale: 2 });
  const link = document.createElement('a');
  link.download = fileName;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export async function downloadReportAsPdf(element: HTMLElement, fileName = 'leaderlens-report.pdf') {
  const canvas = await html2canvas(element, { backgroundColor: '#f8fbff', scale: 2 });
  const image = canvas.toDataURL('image/png');
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const imageHeight = (canvas.height * pageWidth) / canvas.width;
  let position = 0;

  pdf.addImage(image, 'PNG', 0, position, pageWidth, imageHeight);
  while (imageHeight + position > pageHeight) {
    position -= pageHeight;
    pdf.addPage();
    pdf.addImage(image, 'PNG', 0, position, pageWidth, imageHeight);
  }

  pdf.save(fileName);
}
