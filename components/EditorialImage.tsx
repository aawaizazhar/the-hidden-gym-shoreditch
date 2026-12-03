import Image, { type StaticImageData } from 'next/image';
import { cn } from '@/lib/utils';

interface EditorialImageProps {
  src: StaticImageData | string;
  alt: string;
  className?: string;
  imgClassName?: string;
  preload?: boolean;
  sizes?: string;
}

export default function EditorialImage({
  src,
  alt,
  className,
  imgClassName,
  preload = false,
  sizes = '(max-width: 768px) 100vw, 560px',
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
        className={cn('object-cover grayscale contrast-[1.08]', imgClassName)}
      />
    </div>
  );
}
