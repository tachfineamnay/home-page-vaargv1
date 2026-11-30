'use client';

import { AtelierImage } from '../primitives/AtelierImage';
import { Button } from '../primitives/Button';
import { cn } from '../utils/cn';

export interface CuratedRecommendationCardProps {
  image: string;
  imageAlt: string;
  badgeText: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  onInspect?: () => void;
  onRetain: () => void;
  className?: string;
}

export function CuratedRecommendationCard({
  image,
  imageAlt,
  badgeText,
  title,
  subtitle,
  ctaLabel,
  onInspect,
  onRetain,
  className,
}: CuratedRecommendationCardProps) {
  return (
    <article
      className={cn(
        'rounded-xl bg-light-surface-container-low border border-light-outline-variant overflow-hidden',
        className
      )}
    >
      <button
        type="button"
        onClick={onInspect}
        aria-label={`Découvrir la fiche de ${title}`}
        className="relative aspect-[16/10] w-full bg-espresso block overflow-hidden cursor-pointer text-left"
      >
        <AtelierImage
          src={image}
          alt={imageAlt}
          showFallbackLabel={false}
          className="w-full h-full object-cover"
        />
        <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-ivory/95 text-espresso font-mono text-mono-sm tabular-nums">
          {badgeText}
        </span>
      </button>
      <div className="p-4 flex flex-col gap-2">
        <h2 className="font-headline text-title-lg font-semibold text-espresso">{title}</h2>
        <p className="font-body text-body-md text-light-on-surface-variant">{subtitle}</p>
        <Button variant="primary" size="md" fullWidth onClick={onRetain} className="mt-1">
          {ctaLabel}
        </Button>
      </div>
    </article>
  );
}
