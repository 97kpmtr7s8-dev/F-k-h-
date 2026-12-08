import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  figureLabel?: string;
  aspectClass?: string;
  imgClassName?: string;
  className?: string;
}

export function EditorialImage({
  src,
  alt,
  caption,
  figureLabel,
  aspectClass = 'aspect-[4/3]',
  imgClassName = '',
  className = '',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`flex flex-col ${className}`}>
      <div
        className={`relative overflow-hidden bg-[#EBE6DC] border border-[#E3DDD1] ${aspectClass}`}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`w-full h-full object-cover ${imgClassName}`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F1EDE4] to-[#E5DEC9]">
            <BookOpen className="w-8 h-8 text-[#14532D]/60 mb-3" strokeWidth={1.5} />
            <p className="font-serif text-lg text-[#1C1917] max-w-xs">{alt}</p>
          </div>
        )}
      </div>
      {(figureLabel || caption) && (
        <figcaption className="mt-2.5 text-xs text-[#57534E] font-serif italic leading-relaxed">
          {figureLabel && (
            <span className="not-italic font-mono text-[11px] text-[#78716C] mr-2">
              {figureLabel}
            </span>
          )}
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
