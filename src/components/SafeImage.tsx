import { useEffect, useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'eager',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary-deep via-surface-container-low to-surface text-lavender p-4 text-center ${className}`}
      >
        <ImageIcon className="w-6 h-6 opacity-75 shrink-0" aria-hidden="true" />
        <span className="font-label text-label-sm text-on-surface/90 line-clamp-2">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  const isExternal = /^https?:\/\//i.test(src);

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy={isExternal ? 'no-referrer' : undefined}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
