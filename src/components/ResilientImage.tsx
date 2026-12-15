import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#161B16] via-[#0B0D0B] to-[#1A1610] ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex flex-col items-center gap-3 px-6 text-center">
          <svg
            className="h-8 w-8 text-[#C99E4C]/60"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <path d="M12 21V11" />
            <path d="M12 11C12 6.5 16 4 19 4c0 4.5-2.5 7-7 7Z" />
            <path d="M12 14C12 10.5 8 8 5 8c0 4.5 2.5 6 7 6Z" />
          </svg>
          {fallbackTitle && (
            <span className="font-display text-lg tracking-wide text-[#F4EFE6]/70">
              {fallbackTitle}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
