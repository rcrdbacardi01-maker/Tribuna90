import { useState } from 'react';
import { Trophy } from 'lucide-react';

interface ImageWithFallbackProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-[#0F172A] text-slate-300 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Trophy className="w-8 h-8 text-[#10B981] mb-2" aria-hidden="true" />
        {fallbackTitle && (
          <span className="font-display text-lg font-bold uppercase tracking-wide text-slate-200">
            {fallbackTitle}
          </span>
        )}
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
