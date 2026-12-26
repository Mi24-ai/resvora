import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { formatIDR, formatNumber } from '../shared/analytics';
import type { DashboardPayload } from '../shared/types';
import { BRAND_ASSETS, BRAND_NAME } from './brand';

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export function downloadTextFile(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export async function exportDashboardPdf(data: DashboardPayload, reportTitle: string): Promise<void> {
  const logo = await loadImage(BRAND_ASSETS.logo);
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();

  // Header band
  doc.setFillColor(61, 0, 99);
  doc.rect(0, 0, pageWidth, 32, 'F');
  if (logo) {
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(14, 5, 54, 15, 2.5, 2.5, 'F');
    doc.addImage(logo, 'PNG', 18, 8.3, 46, (46 * logo.naturalHeight) / logo.naturalWidth);
  }
  doc.setFillColor(247, 212, 23);
  doc.rect(0, 32, pageWidth, 1.5, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  if (!logo) doc.text(BRAND_NAME, 14, 14);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text('Turn Resources into Value', 14, 27.5);
  doc.setFontSize(9);
  doc.text(
    `Dibuat: ${new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })}`,
    pageWidth - 14,
    14,
    { align: 'right' }
  );
  if (data.business.isDemo) {
    doc.text('DATA SIMULASI / DEMO', pageWidth - 14, 21, { align: 'right' });
  }

  // Title & Business Meta
  doc.setTextColor(42, 26, 54);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text(reportTitle, 14, 44);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(102, 90, 115);
  doc.text(
    `${data.business.name} · ${data.business.businessType} · ${data.business.industry} · ${data.business.location}`,
    14,
    51
  );
  doc.text(`Periode analisis: ${data.period.toUpperCase()}`, 14, 57);

  // KPI Summary Table
  autoTable(doc, {
    startY: 64,
    head: [['Indikator', 'Nilai', 'Keterangan']],
    body: [
      ['Total Biaya Sumber Daya', formatIDR(data.kpis.totalCostIdr), 'Energi, air, dan bahan baku'],
      ['Konsumsi Energi Listrik', `${formatNumber(data.kpis.energyKwh)} kWh`, formatIDR(data.kpis.energyCostIdr)],
      ['Konsumsi Air Bersih', `${formatNumber(data.kpis.waterM3, 2)} m³`, formatIDR(data.kpis.waterCostIdr)],
      ['Bahan Baku Masuk / Waste', `${formatNumber(data.kpis.materialKg)} kg / ${formatNumber(data.kpis.materialWasteKg)} kg`, `Efisiensi ${formatNumber(data.kpis.materialEfficiencyPct)}%`],
      ['Estimasi Penghematan / bln', formatIDR(data.savings.projectedSavingsIdr), `Terealisasi: ${formatIDR(data.savings.completedSavingsIdr)}`],
      ['Estimasi Penurunan CO2e', `${formatNumber(data.savings.co2ReductionKg)} kg CO2e/bln`, 'Berdasarkan faktor konversi konfigurasi'],
      ['Skor Efisiensi', `${data.kpis.efficiencyScore.overall}/100`, data.kpis.efficiencyScore.label],
    ],
    headStyles: { fillColor: [122, 40, 168] },
    styles: { fontSize: 9, cellPadding: 3 },
  });

  const afterKpiY = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? 125;

  // Anomalies Table
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(61, 0, 99);
  doc.text(`Temuan Anomali & Potensi Pemborosan (${data.anomalies.length})`, 14, afterKpiY + 10);

  autoTable(doc, {
    startY: afterKpiY + 14,
    head: [['Tanggal', 'Sumber Daya', 'Tingkat', 'Deviasi', 'Dampak Biaya']],
    body:
      data.anomalies.length > 0
        ? data.anomalies.slice(0, 8).map((a) => [
            a.date,
            a.resourceType === 'energy' ? 'Energi' : a.resourceType === 'water' ? 'Air' : 'Bahan Baku',
            a.severity,
            `+${formatNumber(a.deviationPct)}%`,
            formatIDR(a.potentialCostImpactIdr),
          ])
        : [['-', '-', '-', 'Tidak ada anomali signifikan', '-']],
    headStyles: { fillColor: [61, 0, 99] },
    styles: { fontSize: 8.5, cellPadding: 2.5 },
  });

  const afterAnomY = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? 185;

  // Recommendations Table
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(61, 0, 99);
  doc.text(`Rekomendasi Penghematan (${data.recommendations.length})`, 14, afterAnomY + 10);

  autoTable(doc, {
    startY: afterAnomY + 14,
    head: [['Rekomendasi', 'Prioritas', 'Status', 'Est. Hemat / bln']],
    body:
      data.recommendations.length > 0
        ? data.recommendations.map((r) => [
            r.title,
            r.priority,
            r.status,
            formatIDR(r.estimatedSavingsIdrPerMonth),
          ])
        : [['Belum cukup data untuk rekomendasi', '-', '-', '-']],
    headStyles: { fillColor: [122, 40, 168] },
    styles: { fontSize: 8.5, cellPadding: 2.5 },
  });

  const footerY = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? 240;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(102, 90, 115);
  const splitNote = doc.splitTextToSize(data.savings.assumptionsNote.replace(/₂/g, '2'), pageWidth - 28);
  // Pindah ke halaman baru kalau sisa ruang tidak cukup, supaya tidak menimpa tabel.
  const noteFits = footerY + 10 + splitNote.length * 3.5 <= 287;
  if (!noteFits) doc.addPage();
  doc.text(splitNote, 14, noteFits ? footerY + 10 : 20);

  const slug = data.business.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  doc.save(`RESVORA-${slug}-${data.period}.pdf`);
}
