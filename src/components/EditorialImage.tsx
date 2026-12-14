import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Lumière Skincare Campaign Visual',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FAF7F2] via-[#E8DDD0] to-[#D8C3B3] p-6 text-center text-[#231F1D] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="mb-3 h-6 w-6 text-[#7D8B78]" aria-hidden="true" />
        <p className="font-serif text-lg font-medium">{fallbackTitle}</p>
        <p className="mt-1 text-xs text-[#231F1D]/70">Lumière Skincare · Editorial Asset</p>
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
