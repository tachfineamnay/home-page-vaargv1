import { AtelierImage } from '../primitives/AtelierImage';
import { cn } from '../utils/cn';

export interface ProductGalleryProps {
  heroImage: string;
  heroAlt: string;
  heroBadge: string;
  engravingImage: string;
  engravingAlt?: string;
  monogramPreview: string;
  monogramPreviewId?: string;
  coffretImage: string;
  coffretAlt?: string;
  coffretCaption?: string;
  className?: string;
}

export function ProductGallery({
  heroImage,
  heroAlt,
  heroBadge,
  engravingImage,
  engravingAlt = 'Gravure pointe diamant sur le dos du boîtier',
  monogramPreview,
  monogramPreviewId,
  coffretImage,
  coffretAlt = 'Coffret Acajou et Chaîne Albert',
  coffretCaption = 'Écrin acajou & cire',
  className,
}: ProductGalleryProps) {
  return (
    <div className={cn('flex flex-col gap-gutter-lg', className)}>
      <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-espresso">
        <AtelierImage
          src={heroImage}
          alt={heroAlt}
          showFallbackLabel={false}
          className="w-full h-full object-cover"
        />
        <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-ivory/95 text-espresso font-mono text-mono-sm">
          {heroBadge}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
        <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-espresso">
          <AtelierImage
            src={engravingImage}
            alt={engravingAlt}
            showFallbackLabel={false}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-transparent to-transparent" />
          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
            <span id={monogramPreviewId} className="font-display text-title-lg text-ivory italic">
              {monogramPreview}
            </span>
            <span className="font-mono text-mono-sm text-dark-secondary shrink-0">48h</span>
          </div>
        </div>

        <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-espresso">
          <AtelierImage
            src={coffretImage}
            alt={coffretAlt}
            showFallbackLabel={false}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-transparent to-transparent" />
          <span className="absolute bottom-3 left-3 font-label text-label-md text-ivory">
            {coffretCaption}
          </span>
        </div>
      </div>
    </div>
  );
}
