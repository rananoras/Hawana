import { useState } from 'react';

interface HawanaCrestProps {
  variant?: 'full' | 'compact';
  className?: string;
}

export const OFFICIAL_LOGO_PATH = '/assets/aistudio/__________350_8b078e47.png';

export function HawanaCrest({ variant = 'full', className = '' }: HawanaCrestProps) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <span className={`font-display tracking-[0.18em] text-[#E2C67C] ${className}`}>
        HAWANA
      </span>
    );
  }

  if (variant === 'compact') {
    return (
      <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
        <img
          src={OFFICIAL_LOGO_PATH}
          alt="Hawana Restaurant Official Emblem"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-12 w-auto object-contain"
        />
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center select-none ${className}`}>
      <img
        src={OFFICIAL_LOGO_PATH}
        alt="Hawana Restaurant"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="h-36 w-36 sm:h-44 sm:w-44 object-contain drop-shadow-[0_6px_24px_rgba(198,162,83,0.22)]"
      />
    </div>
  );
}
