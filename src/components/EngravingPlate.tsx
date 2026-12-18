import { assetPath } from '@/lib/site';

interface EngravingPlateProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  aspectClass?: string;
  caption: string;
  badge: string;
  priority?: boolean;
  withHalo?: boolean;
  className?: string;
}

export function EngravingPlate({
  src,
  alt,
  width,
  height,
  aspectClass = 'aspect-[4/3]',
  caption,
  badge,
  priority = false,
  withHalo = false,
  className = '',
}: EngravingPlateProps) {
  return (
    <div className={`relative ${className}`}>
      {withHalo && (
        <div className="pointer-events-none absolute -inset-6 candle-halo" aria-hidden="true" />
      )}
      <figure className="relative bg-surface-soft border border-hairline rounded-md p-2">
        <div className="border border-hairline rounded-sm overflow-hidden bg-surface">
          <img
            src={assetPath(src)}
            alt={alt}
            width={width}
            height={height}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            fetchPriority={priority ? 'high' : 'auto'}
            className={`w-full ${aspectClass} object-cover block`}
          />
        </div>
        <figcaption className="pt-4 pb-1 px-1 flex items-center justify-between gap-4">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-bone-muted">
            {caption}
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.14em] bg-moss text-on-moss px-2 py-0.5 rounded-sm shrink-0 whitespace-nowrap">
            {badge}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
