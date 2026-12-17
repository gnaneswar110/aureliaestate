import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function ResilientImage({ src, alt, className = '' }: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-light-surface-container via-light-surface-container-low to-light-surface-variant text-light-on-surface-variant p-6 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-headline-md text-light-secondary mb-2" aria-hidden="true">
          villa
        </span>
        <span className="font-headline text-title-md text-light-on-surface">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
