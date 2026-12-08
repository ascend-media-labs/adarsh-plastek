import { useState } from 'react';
import { Factory } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-slate-100 text-[#142331] p-6 text-center ${className}`}
      >
        <Factory className="w-8 h-8 text-[#D9570B] mb-2" aria-hidden="true" />
        <span className="text-sm font-semibold tracking-tight">
          {fallbackTitle || alt}
        </span>
        <span className="text-xs text-slate-500 mt-1">ADARSH PLASTEK</span>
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
      className={className}
    />
  );
}
