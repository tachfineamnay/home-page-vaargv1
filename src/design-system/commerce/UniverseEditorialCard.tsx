'use client';

import { AtelierImage } from '../primitives/AtelierImage';
import { AtelierBadge } from '../primitives/Badge';
import { Button } from '../primitives/Button';
import { cn } from '../utils/cn';

export interface UniverseEditorialCardProps {
  title: string;
  subtitle: string;
  refCountLabel: string;
  priceSpan: string;
  editorialStory: string;
  craftNote: string;
  image: string;
  isSelected?: boolean;
  onExplore: () => void;
  onCompare?: () => void;
  className?: string;
}

export function UniverseEditorialCard({
  title,
  subtitle,
  refCountLabel,
  priceSpan,
  editorialStory,
  craftNote,
  image,
  isSelected = false,
  onExplore,
  onCompare,
  className,
}: UniverseEditorialCardProps) {
  return (
    <article
      className={cn(
        'rounded-xl overflow-hidden border transition-all duration-surface-enter flex flex-col bg-light-surface-container-low',
        isSelected ? 'border-espresso ring-1 ring-champagne/60' : 'border-light-outline-variant',
        className
      )}
    >
      <div className="relative h-44 bg-espresso overflow-hidden">
        <AtelierImage
          src={image}
          alt={title}
          showFallbackLabel={false}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/30 to-transparent" />
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <AtelierBadge variant="ivory" mono>
            {refCountLabel}
          </AtelierBadge>
          <AtelierBadge variant="champagne-dark" mono>
            {priceSpan}
          </AtelierBadge>
        </div>
        <div className="absolute bottom-3 left-4 right-4">
          <h3 className="font-display text-headline-md font-semibold text-ivory">{title}</h3>
          <p className="font-body text-body-md text-ivory/85 truncate">{subtitle}</p>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="flex flex-col gap-2">
          <p className="font-body text-body-md text-espresso text-pretty">{editorialStory}</p>
          <span className="font-mono text-mono-sm text-light-secondary">{craftNote}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-light-outline-variant/60">
          <Button variant={isSelected ? 'primary' : 'secondary'} size="sm" onClick={onExplore}>
            {isSelected ? 'Univers affiché' : 'Explorer l’univers'}
          </Button>
          {onCompare && (
            <button
              type="button"
              onClick={onCompare}
              className="px-3 py-1.5 rounded-full font-label text-label-md text-light-on-surface-variant hover:text-espresso transition-colors cursor-pointer"
            >
              Comparer
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
