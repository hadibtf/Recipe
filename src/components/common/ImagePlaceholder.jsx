import { Wheat } from 'lucide-react';

export default function ImagePlaceholder({ src, alt = '', className = '' }) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={`rounded-blob object-cover w-full h-full ${className}`}
      />
    );
  }

  return (
    <div
      className={`rounded-blob bg-cream-100 flex items-center justify-center ${className}`}
      role="img"
      aria-label={alt || 'Food image placeholder'}
    >
      <Wheat className="text-orange-500/40 w-12 h-12" />
    </div>
  );
}