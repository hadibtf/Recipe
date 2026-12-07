import { Wheat } from 'lucide-react';

export default function ImagePlaceholder({ src, alt = '', className = '' }) {
  if (src) {
    return (
      <div className={`rounded-blob overflow-hidden ${className}`}>
        <img src={src} alt={alt} className="block h-full w-full object-cover" />
      </div>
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
