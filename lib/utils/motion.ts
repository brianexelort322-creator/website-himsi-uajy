/**
 * Kelas transisi editorial bersama agar garis aksen emas, judul, dan ikon
 * bergerak serempak (duration & easing sama) dan menghormati reduced motion.
 */

export const EDITORIAL_EASE = 'ease-[cubic-bezier(0.22,1,0.36,1)]';

/** Judul kartu: geser halus 3px via GPU transform + berubah warna jadi maroon. */
export const CARD_TITLE_CLASS =
  'transition-[transform,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform [transform:translate3d(0,0,0)] group-hover:[transform:translate3d(3px,0,0)] group-hover:text-maroon motion-reduce:transition-none motion-reduce:transform-none motion-reduce:group-hover:[transform:none]';

/** Ikon panah di tombol kartu: geser tipis ke kanan saat kartu di-hover. */
export const CARD_ARROW_CLASS =
  'transition-[transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform [transform:translate3d(0,0,0)] group-hover:[transform:translate3d(4px,0,0)] motion-reduce:transition-none motion-reduce:transform-none motion-reduce:group-hover:[transform:none]';
