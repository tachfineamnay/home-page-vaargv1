'use client';

import { AtelierImage } from '../primitives/AtelierImage';
import { AtelierBadge } from '../primitives/Badge';
import { cn } from '../utils/cn';

export interface ProductTileCardProps {
  image: string;
  alt: string;
  kicker: string;
  name: string;
  subtitle: string;
  price: number;
  engravable?: boolean;
  badgeText?: string;
  unavailable?: boolean;
  onInspect: () => void;
  onRetain: () => void;
  onSelectForEngraving?: () => void;
  className?: string;
}

export function ProductTileCard({
  image,
  alt,
  kicker,
  name,
  subtitle,
  price,
  engravable = true,
  badgeText,
  unavailable = false,
  onInspect,
  onRetain,
  onSelectForEngraving,
  className,
}: ProductTileCardProps) {
  return (
    <article
      onClick={onInspect}
      className={cn(
        'group flex flex-col rounded-xl bg-light-surface-container-low border border-light-outline-variant overflow-hidden transition-all duration-surface-enter cursor-pointer',
        unavailable ? 'opacity-80' : 'hover:-translate-y-0.5 hover:border-champagne',
        className
      )}
    >
      <div className="relative aspect-[4/3] bg-espresso overflow-hidden">
        <AtelierImage
          src={image}
          alt={alt}
          fallbackLabel={name}
          className={cn(
            'w-full h-full object-cover transition-transform duration-surface-enter',
            !unavailable && 'group-hover:scale-105'
          )}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent" />
        {(badgeText || unavailable) && (
          <div className="absolute top-3 left-3">
            <AtelierBadge variant={unavailable ? 'burgundy' : 'ivory'} mono>
              {unavailable ? 'Édition épuisée' : badgeText}
            </AtelierBadge>
          </div>
        )}
        <button
          type="button"
          disabled={unavailable}
          aria-label={unavailable ? `${name} indisponible` : `Retenir ${name}`}
          onClick={(e) => {
            e.stopPropagation();
            if (!unavailable) onRetain();
          }}
          className={cn(
            'absolute bottom-3 right-3 w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-colors duration-state-change',
            unavailable
              ? 'bg-light-surface-container text-light-on-surface-variant cursor-not-allowed'
              : 'bg-ivory text-espresso hover:bg-champagne cursor-pointer'
          )}
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            {unavailable ? 'block' : 'add'}
          </span>
        </button>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-md text-light-secondary uppercase tracking-wider truncate">
            {kicker}
          </span>
          <h3 className="font-headline text-title-lg font-semibold text-espresso group-hover:text-light-secondary transition-colors">
            {name}
          </h3>
          <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2">
            {subtitle}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-3 border-t border-light-outline-variant/60">
          <span className="font-mono text-title-md text-espresso tabular-nums">
            {price === 0 ? 'Offert' : `${price} €`}
          </span>
          {unavailable ? (
            <span className="font-label text-label-md text-burgundy whitespace-nowrap">
              Sur réédition
            </span>
          ) : engravable && onSelectForEngraving ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectForEngraving();
              }}
              className="font-label text-label-md text-light-on-surface-variant hover:text-espresso underline decoration-champagne/70 underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              Graver
            </button>
          ) : (
            <span className="font-label text-label-md text-light-on-surface-variant whitespace-nowrap">
              Écrin inclus
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
