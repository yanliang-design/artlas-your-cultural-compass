import jsPDF from 'jspdf';
import type { SavedRoute } from '@/data/mockData';

const PRIMARY_COLOR: [number, number, number] = [180, 90, 70];
const MUTED_COLOR: [number, number, number] = [140, 130, 120];
const DARK_COLOR: [number, number, number] = [50, 40, 30];
const BG_COLOR: [number, number, number] = [252, 248, 240];
const CARD_BG: [number, number, number] = [248, 244, 235];

export function generateRoutePDF(route: SavedRoute, durationKey: string) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = 210;
  const pageH = 297;
  const margin = 18;
  const contentW = pageW - margin * 2;
  let y = margin;

  const addNewPage = () => {
    doc.addPage();
    y = margin;
    // Background
    doc.setFillColor(...BG_COLOR);
    doc.rect(0, 0, pageW, pageH, 'F');
  };

  // === PAGE 1: Cover ===
  doc.setFillColor(...BG_COLOR);
  doc.rect(0, 0, pageW, pageH, 'F');

  // Decorative border
  doc.setDrawColor(...PRIMARY_COLOR);
  doc.setLineWidth(0.5);
  doc.roundedRect(10, 10, pageW - 20, pageH - 20, 3, 3, 'S');

  // Stamp
  doc.setDrawColor(150, 60, 60);
  doc.setLineWidth(0.8);
  const stampX = pageW / 2 - 15;
  doc.roundedRect(stampX, 35, 30, 12, 1, 1, 'S');
  doc.setFontSize(8);
  doc.setTextColor(150, 60, 60);
  doc.text('YOUR ROUTE', pageW / 2, 42.5, { align: 'center' });

  // Title
  doc.setFontSize(32);
  doc.setTextColor(...DARK_COLOR);
  doc.setFont('helvetica', 'bold');
  doc.text('Artlas', pageW / 2, 72, { align: 'center' });

  doc.setFontSize(10);
  doc.setTextColor(...MUTED_COLOR);
  doc.setFont('helvetica', 'normal');
  doc.text('Your Cultural Itinerary', pageW / 2, 80, { align: 'center' });

  // Route name
  doc.setFontSize(18);
  doc.setTextColor(...DARK_COLOR);
  doc.setFont('helvetica', 'bold');
  doc.text(route.name, pageW / 2, 105, { align: 'center' });

  // Details
  doc.setFontSize(11);
  doc.setTextColor(...MUTED_COLOR);
  doc.setFont('helvetica', 'normal');
  doc.text(`${route.city}  ·  ${route.duration}  ·  ${route.stops.length} stops`, pageW / 2, 115, { align: 'center' });

  const dateStr = new Date(route.createdAt).toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
  });
  doc.text(dateStr, pageW / 2, 123, { align: 'center' });

  // Decorative divider
  doc.setDrawColor(...PRIMARY_COLOR);
  doc.setLineWidth(0.3);
  doc.line(pageW / 2 - 25, 132, pageW / 2 + 25, 132);
  doc.setFontSize(10);
  doc.setTextColor(...PRIMARY_COLOR);
  doc.text('✦', pageW / 2, 136, { align: 'center' });

  // Overview section
  y = 150;
  doc.setFontSize(14);
  doc.setTextColor(...DARK_COLOR);
  doc.setFont('helvetica', 'bold');
  doc.text('Route Overview', margin, y);
  y += 10;

  route.stops.forEach((stop, i) => {
    doc.setFillColor(...CARD_BG);
    doc.roundedRect(margin, y - 3, contentW, 18, 2, 2, 'F');

    // Stop number circle
    doc.setFillColor(...PRIMARY_COLOR);
    doc.circle(margin + 6, y + 5, 4, 'F');
    doc.setFontSize(10);
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.text(String(i + 1), margin + 6, y + 6.5, { align: 'center' });

    doc.setTextColor(...DARK_COLOR);
    doc.setFontSize(11);
    doc.text(stop.museum, margin + 15, y + 4);

    doc.setTextColor(...MUTED_COLOR);
    doc.setFontSize(8);
    doc.text(`${stop.artworks.length} artworks · ${stop.dwellTime}`, margin + 15, y + 10);
    doc.text(stop.address, margin + 15, y + 14);

    y += 22;
  });

  // === PAGE 2+: Detailed stops ===
  let startMinutes = 10 * 60;

  route.stops.forEach((stop, stopIndex) => {
    addNewPage();

    // Stop header
    doc.setFillColor(...PRIMARY_COLOR);
    doc.roundedRect(margin, y, contentW, 22, 2, 2, 'F');

    doc.setFontSize(12);
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.text(`Stop ${stopIndex + 1}`, margin + 6, y + 8);

    doc.setFontSize(14);
    doc.text(stop.museum, margin + 6, y + 16);

    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.text(stop.dwellTime, margin + contentW - 5, y + 8, { align: 'right' });
    doc.text(stop.address, margin + contentW - 5, y + 16, { align: 'right' });

    y += 28;

    // Artworks
    stop.artworks.forEach((artwork, ai) => {
      if (y > pageH - 60) addNewPage();

      const cardH = 44;
      doc.setFillColor(...CARD_BG);
      doc.roundedRect(margin, y, contentW, cardH, 2, 2, 'F');

      // Dashed border
      doc.setDrawColor(210, 200, 190);
      doc.setLineWidth(0.3);
      doc.setLineDashPattern([2, 2], 0);
      doc.roundedRect(margin, y, contentW, cardH, 2, 2, 'S');
      doc.setLineDashPattern([], 0);

      // Time
      const timeMin = startMinutes + ai * parseInt(artwork.viewingTime || '10');
      const timeStr = `${Math.floor(timeMin / 60)}:${String(timeMin % 60).padStart(2, '0')}`;

      doc.setFontSize(8);
      doc.setTextColor(...MUTED_COLOR);
      doc.setFont('helvetica', 'normal');
      doc.text(timeStr, margin + 4, y + 6);
      doc.text(artwork.viewingTime || '10 min', margin + contentW - 4, y + 6, { align: 'right' });

      // Title
      doc.setFontSize(13);
      doc.setTextColor(...DARK_COLOR);
      doc.setFont('helvetica', 'bold');
      doc.text(artwork.title, margin + 4, y + 14, { maxWidth: contentW - 10 });

      // Artist + year
      doc.setFontSize(9);
      doc.setTextColor(...MUTED_COLOR);
      doc.setFont('helvetica', 'normal');
      doc.text(`${artwork.artist}, ${artwork.year}`, margin + 4, y + 20);

      // Floor location
      if (artwork.museumFloor) {
        doc.setFontSize(8);
        doc.text(`📍 ${artwork.museumFloor}`, margin + 4, y + 26);
      }

      // Description
      doc.setFontSize(8);
      doc.setTextColor(...MUTED_COLOR);
      const descLines = doc.splitTextToSize(artwork.whyAppeared, contentW - 10);
      doc.text(descLines.slice(0, 2), margin + 4, y + 33);

      y += cardH + 4;

      if (ai === stop.artworks.length - 1) {
        startMinutes = timeMin + parseInt(artwork.viewingTime || '10') + 8;
      }
    });

    // Transport to next stop
    if (stopIndex < route.stops.length - 1 && route.transport[stopIndex]) {
      if (y > pageH - 30) addNewPage();

      y += 4;
      doc.setDrawColor(...PRIMARY_COLOR);
      doc.setLineWidth(0.3);
      doc.setLineDashPattern([2, 2], 0);
      doc.line(margin + 10, y, margin + 10, y + 12);
      doc.setLineDashPattern([], 0);

      doc.setFontSize(9);
      doc.setTextColor(...MUTED_COLOR);
      const t = route.transport[stopIndex];
      doc.text(`🚶 ${t.method} · ${t.duration} — ${t.description}`, margin + 16, y + 8);
      y += 18;
    }
  });

  // Footer on last page
  y = Math.max(y + 10, pageH - 40);
  if (y > pageH - 20) addNewPage();
  doc.setDrawColor(...PRIMARY_COLOR);
  doc.setLineWidth(0.3);
  doc.line(margin, pageH - 25, pageW - margin, pageH - 25);
  doc.setFontSize(9);
  doc.setTextColor(...PRIMARY_COLOR);
  doc.setFont('helvetica', 'bold');
  doc.text('Artlas ✦', pageW / 2, pageH - 18, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.setTextColor(...MUTED_COLOR);
  doc.text('Your personal cultural itinerary — crafted with care', pageW / 2, pageH - 13, { align: 'center' });

  doc.save(`artlas-route-${durationKey}.pdf`);
}
