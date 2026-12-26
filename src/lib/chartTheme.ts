/** Warna grafik. Samakan dengan token --color-* di index.css bila palet diganti. */
export const CHART = {
  plum: '#3D0063',
  gold: '#F7D417',
  /** Kuning lebih tua supaya garis terbaca di latar putih. */
  goldLine: '#DFAE00',
  grape: '#7A28A8',
  gray: '#E8E1EE',
} as const;

/** Gaya tooltip yang dipakai semua grafik Recharts. */
export const CHART_TOOLTIP = {
  contentStyle: {
    backgroundColor: CHART.plum,
    border: 'none',
    borderRadius: '10px',
    color: '#FFFFFF',
    fontSize: '12px',
    boxShadow: '0 8px 24px rgb(61 0 99 / 0.25)',
  },
  itemStyle: { color: '#EADCF5' },
  labelStyle: { color: '#FFFFFF', fontWeight: 600 },
};
