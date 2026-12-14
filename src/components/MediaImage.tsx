import { useState, type CSSProperties } from 'react';
import { Aperture } from 'lucide-react';

interface MediaImageProps {
  src: string;
  alt: string;
  fallbackTitle?: string;
  className?: string;
  style?: CSSProperties;
  loading?: 'eager' | 'lazy';
}

export function MediaImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  style,
  loading = 'eager',
}: MediaImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#141418] via-[#0c0c0f] to-[#1a1814] text-zinc-400 p-6 text-center ${className}`}
      >
        <Aperture className="w-7 h-7 text-[#F2B705]/80" aria-hidden="true" />
        <span className="font-display text-lg text-zinc-200 tracking-tight">
          {fallbackTitle ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={style}
      className={className}
    />
  );
}
