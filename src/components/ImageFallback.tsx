import React, { useState } from 'react';
import { Car } from 'lucide-react';

interface ImageFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackClassName?: string;
}

export function ImageFallback({ className, fallbackClassName, src, ...props }: ImageFallbackProps) {
  const [hasError, setHasError] = useState(!src);

  if (hasError || !src) {
    return (
      <div className={`flex items-center justify-center bg-[#1f1f1f] text-gray-300 ${fallbackClassName || className}`}>
        <Car className="w-1/3 h-1/3 min-w-[24px] min-h-[24px] max-w-[64px] max-h-[64px] opacity-70" />
      </div>
    );
  }

  return (
    <img
      {...props}
      src={src}
      className={className} loading={props.loading || "lazy"}
      onError={() => setHasError(true)}
    />
  );
}
