import { useState, useCallback, useMemo } from 'react';
import { Frame } from 'lucide-react';

const PLACEHOLDER = '/images/placeholder-art.jpg';

const isValidUrl = (url: string) =>
  !!url && url.length > 5 && (url.startsWith('http') || url.startsWith('/') || url.startsWith('data:'));

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
}

const SafeImage = ({ src, alt, className, ...props }: SafeImageProps) => {
  const validSrc = useMemo(() => isValidUrl(src), [src]);
  const [status, setStatus] = useState<'loading' | 'loaded' | 'fallback' | 'error'>(
    validSrc ? 'loading' : 'fallback'
  );

  const handleError = useCallback(() => {
    setStatus(prev => {
      if (prev === 'loading') {
        if (import.meta.env.DEV) console.warn('Image failed:', src);
        return 'fallback';
      }
      // fallback also failed
      return 'error';
    });
  }, [src]);

  // Final fallback: elegant placeholder UI matching site aesthetic
  if (status === 'error') {
    return (
      <div className={`flex flex-col items-center justify-center bg-accent/40 ${className ?? ''}`}>
        <Frame size={20} className="text-muted-foreground/30 mb-1" />
        <span className="text-[9px] text-muted-foreground/40 font-hand">artwork</span>
      </div>
    );
  }

  return (
    <>
      {/* Skeleton shown behind image while loading */}
      {status === 'loading' && (
        <div className={`absolute inset-0 bg-muted animate-gentle-pulse ${className ?? ''}`} />
      )}
      <img
        src={status === 'fallback' ? PLACEHOLDER : src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={handleError}
        onLoad={() => setStatus(prev => (prev === 'loading' || prev === 'fallback') ? 'loaded' : prev)}
        className={className}
        style={status === 'loading' ? { opacity: 0, position: 'absolute' } : undefined}
        {...props}
      />
    </>
  );
};

export default SafeImage;
