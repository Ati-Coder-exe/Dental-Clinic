import { useState } from 'react';
import { ImageIcon } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({ src, alt, className = '', fallbackLabel }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EAF3FB] via-[#F4F8FC] to-[#D5E7F7] p-6 text-center text-[#0B1F3A] dark:from-[#0D1E36] dark:via-[#112B4F] dark:to-[#071324] dark:text-[#CBE7FA] ${className}`}
      >
        <ImageIcon className="mb-2 h-8 w-8 text-[#2B7CB3] dark:text-[#68B8EA]" aria-hidden="true" />
        {fallbackLabel && <span className="text-sm font-medium">{fallbackLabel}</span>}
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
