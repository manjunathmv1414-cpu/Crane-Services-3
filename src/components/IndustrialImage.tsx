import { useState } from 'react';

interface IndustrialImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  fallbackLabel?: string;
  priority?: boolean;
}

export function IndustrialImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  wrapperClassName = 'relative overflow-hidden bg-[#242631]',
  fallbackLabel = 'Industrial Crane Operation',
  priority = false,
}: IndustrialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={wrapperClassName}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={className}
        />
      ) : (
        <div className="w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 bg-[#030712] blueprint-grid-purple border border-white/10 text-center">
          <svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            fill="none"
            className="mb-3 text-[#F7C800]"
            aria-hidden="true"
          >
            <path d="M8 40L24 8L40 40" stroke="currentColor" strokeWidth="2" />
            <path d="M16 24H32" stroke="#DCED31" strokeWidth="2" />
            <path d="M24 8V32" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
            <path d="M21 32C21 34.5 24 36 26.5 34.5" stroke="#F7C800" strokeWidth="2" />
          </svg>
          <span className="font-mono text-xs tracking-wider uppercase text-white/75">{fallbackLabel}</span>
        </div>
      )}
    </div>
  );
}
