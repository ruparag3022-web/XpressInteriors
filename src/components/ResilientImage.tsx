import {useState} from 'react';

interface ResilientImageProps {
  src: string;
  webpSrc?: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  darkSurface?: boolean;
}

function deriveWebpPath(src: string): string | undefined {
  if (/\.webp$/i.test(src)) return src;
  if (/^\/src\/assets\/images\/.+\.jpe?g$/i.test(src)) {
    return src.replace(/\.jpe?g$/i, '.webp');
  }
  return undefined;
}

export function ResilientImage({
  src,
  webpSrc,
  alt,
  title,
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
  darkSurface = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const resolvedWebp = webpSrc ?? deriveWebpPath(src);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center px-6 text-center ${
          darkSurface
            ? 'bg-[#182433] text-[#C4CFD9]'
            : 'bg-[#E6DFD3] text-[#4B5663]'
        } ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          className={`w-7 h-7 mb-2 opacity-80 ${
            darkSurface ? 'text-[#E2A26C]' : 'text-[#A94F26]'
          }`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          aria-hidden="true"
        >
          <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" />
        </svg>
        <span className="text-xs tracking-wide">{title || 'Executed Project'}</span>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${
        darkSurface ? 'bg-[#142130]' : 'bg-[#E6DFD3]'
      } ${className}`}
    >
      <picture className="block w-full h-full">
        {resolvedWebp && <source srcSet={resolvedWebp} type="image/webp" />}
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding={loading === 'eager' ? 'sync' : 'async'}
          fetchPriority={fetchPriority}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover"
        />
      </picture>
    </div>
  );
}
