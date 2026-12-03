import Image, { type StaticImageData } from 'next/image';
import { cn } from '@/lib/utils';

interface EditorialImageProps {
  src: StaticImageData | string;
  alt: string;
  className?: string;
  imgClassName?: string;
  preload?: boolean;
  sizes?: string;
  hoverZoom?: boolean;
}

export default function EditorialImage({
  src,
  alt,
  className,
  imgClassName,
  preload = false,
  sizes = '(max-width: 768px) 100vw, 560px',
  hoverZoom = false,
}: EditorialImageProps) {
  const isStaticAsset = typeof src !== 'string';

  return (
    <div className={cn('relative overflow-hidden bg-[#E8E4D8]', className)}>
      <Image
        src={src}
        alt={alt}
        fill
        preload={preload}
        placeholder={isStaticAsset ? 'blur' : undefined}
        sizes={sizes}
        referrerPolicy="no-referrer"
        className={cn(
          'object-cover grayscale contrast-[1.08]',
          hoverZoom &&
            'transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100',
          imgClassName
        )}
      />
    </div>
  );
}
