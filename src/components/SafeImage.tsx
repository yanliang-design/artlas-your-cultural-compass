import { useState, useCallback } from 'react';
import { ImageOff } from 'lucide-react';

const PLACEHOLDER = '/images/placeholder-art.jpg';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
}

const SafeImage = ({ src, alt, className, ...props }: SafeImageProps) => {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'fallback' | 'error'>('loading');

  const handleError = useCallback(() => {
    setStatus(prev => {
      if (prev === 'loading') {
        if (import.meta.env.DEV) console.warn('Image failed:', src);
        return 'fallback';
      }
      return 'error';
    });
  }, [src]);

  if (status === 'error') {
    return (
      <div className={`flex items-center justify-center bg-muted ${className ?? ''}`}>
        <ImageOff size={24} className="text-muted-foreground/40" />
      </div>
    );
  }

  return (
    <img
      src={status === 'fallback' ? PLACEHOLDER : src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={handleError}
      onLoad={() => setStatus('loaded')}
      className={className}
      {...props}
    />
  );
};

export default SafeImage;
