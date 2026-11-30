import { useState } from 'react';
import { Leaf } from 'lucide-react';

/**
 * Loads local image from /public/images/ first; if not yet added by the user,
 * seamlessly falls back to the curated Unsplash URL, and finally to an inline
 * botanical placeholder if offline.
 */
export default function ImageWithFallback({
  src,
  fallbackSrc,
  alt,
  className = '',
  fallbackLabel,
}) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [exhausted, setExhausted] = useState(false);

  const handleError = () => {
    if (currentSrc === src && fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    } else {
      setExhausted(true);
    }
  };

  if (exhausted) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-forest/90 to-forest-dark text-sandalwood p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-14 h-14 rounded-full border border-turmeric/50 bg-turmeric/15 flex items-center justify-center mb-3">
          <Leaf className="w-7 h-7 text-turmeric" />
        </div>
        <span className="font-serif text-base font-medium text-sandalwood">
          {fallbackLabel || alt}
        </span>
        <span className="text-xs text-turmeric-light mt-1">Vedas Ananda</span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      onError={handleError}
      loading="lazy"
    />
  );
}
