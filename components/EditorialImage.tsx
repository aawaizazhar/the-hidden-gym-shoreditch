'use client';

import { useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { Dumbbell } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EditorialImageProps {
  src: StaticImageData | string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
  fallbackLabel?: string;
}

export default function EditorialImage({
  src,
  alt,
  className,
  imgClassName,
  priority = false,
  sizes = '(max-width: 768px) 100vw, 560px',
  fallbackLabel,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={cn(
          'relative flex flex-col items-center justify-center gap-2 bg-[#E8E4D8] border border-[rgba(22,21,15,0.18)] text-[#6E6A5E] p-6 text-center',
          className
        )}
        role="img"
        aria-label={alt}
      >
        <Dumbbell className="w-6 h-6 text-[#E44E12]" strokeWidth={1.5} />
        <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={cn('relative overflow-hidden bg-[#E8E4D8]', className)}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={cn(
          'object-cover grayscale contrast-[1.08]',
          imgClassName
        )}
      />
    </div>
  );
}
