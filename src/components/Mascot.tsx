import type { ReactNode } from 'react';
import { MASCOT_POSES } from '../lib/brand';

interface MascotProps {
  pose?: keyof typeof MASCOT_POSES;
  /** Atur ukuran lewat lebar, misalnya "w-40". */
  className?: string;
  /** true = diam, tanpa bayangan. */
  still?: boolean;
}

/** Maskot RESVORA dengan gerakan mengambang halus. */
export function Mascot({ pose = 'jempol', className = 'w-40', still = false }: MascotProps) {
  const { src, alt } = MASCOT_POSES[pose];
  return (
    <span className={`relative block shrink-0 select-none ${className}`}>
      {!still && (
        <span
          aria-hidden="true"
          className="mascot-shadow absolute left-[16%] right-[18%] -bottom-[2%] h-[6%] rounded-[50%] bg-plum-deep/35"
        />
      )}
      <img src={src} alt={alt} draggable={false} className={`relative w-full h-auto ${still ? '' : 'mascot-float'}`} />
    </span>
  );
}

const TAIL = {
  right: 'left-full top-1/2 -translate-x-1/2 -translate-y-1/2',
  left: 'right-full top-1/2 translate-x-1/2 -translate-y-1/2',
  bottom: 'top-full left-1/2 -translate-x-1/2 -translate-y-1/2',
};

/** Balon ucapan. `tail` = sisi tempat maskot berada. */
export function SpeechBubble({
  children,
  tail,
  className = '',
}: {
  children: ReactNode;
  tail: keyof typeof TAIL;
  className?: string;
}) {
  return (
    <div className={`relative bg-white text-plum rounded-2xl px-4 py-3 text-sm font-semibold leading-snug shadow-card ${className}`}>
      <span aria-hidden="true" className={`absolute w-3 h-3 rotate-45 bg-white ${TAIL[tail]}`} />
      <span className="relative">{children}</span>
    </div>
  );
}
