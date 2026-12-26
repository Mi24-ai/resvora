/** Nama dan aset merek. Ganti gambar di src/assets/brand untuk memperbarui semuanya. */
export const BRAND_NAME = 'RESVORA';
export const BRAND_TAGLINE = 'Turn Resources into Value';

export const BRAND_ASSETS = {
  /** Logo lengkap (ikon + tulisan) untuk latar terang. */
  logo: new URL('../assets/brand/resvora-logo.png', import.meta.url).href,
  /** Ikon saja. */
  icon: new URL('../assets/brand/resvora-icon.png', import.meta.url).href,
  /** Tulisan putih untuk latar gelap. */
  wordmarkWhite: new URL('../assets/brand/resvora-wordmark-white.png', import.meta.url).href,
} as const;

/** Pose maskot. */
export const MASCOT_POSES = {
  jempol: {
    src: new URL('../assets/brand/resvora-mascot-jempol.webp', import.meta.url).href,
    alt: 'Maskot RESVORA mengacungkan jempol sambil membawa tablet',
  },
  panel: {
    src: new URL('../assets/brand/resvora-mascot-panel.webp', import.meta.url).href,
    alt: 'Maskot RESVORA memegang panel grafik energi, air, dan bahan baku',
  },
  laptop: {
    src: new URL('../assets/brand/resvora-mascot-laptop.webp', import.meta.url).href,
    alt: 'Maskot RESVORA duduk bekerja dengan laptop',
  },
  lambai: {
    src: new URL('../assets/brand/resvora-mascot-lambai.webp', import.meta.url).href,
    alt: 'Maskot RESVORA melambaikan tangan',
  },
} as const;
