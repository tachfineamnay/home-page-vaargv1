'use client';

import { AtelierImage } from '../primitives/AtelierImage';
import { cn } from '../utils/cn';

export interface BentoFeatureCardProps {
  image: string;
  alt: string;
  kicker: string;
  title: string;
  priceDisplay: string;
  retainAriaLabel: string;
  variant?: 'flagship' | 'compact';
  onInspect: () => void;
  onRetain: () => void;
  className?: string;
}

export function BentoFeatureCard({
  image,
  alt,
  kicker,
  title,
  priceDisplay,
  retainAriaLabel,
  variant = 'compact',
  onInspect,
  onRetain,
  className,
}: BentoFeatureCardProps) {
  const isFlagship = variant === 'flagship';

  return (
    <article
      onClick={onInspect}
      className={cn(
        'group relative rounded-xl overflow-hidden bg-espresso flex flex-col justify-end cursor-pointer',
        isFlagship ? 'min-h-80 lg:min-h-96' : 'flex-1 min-h-44',
        className
      )}
    >
      <AtelierImage
        src={image}
        alt={alt}
        showFallbackLabel={false}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
      />
      <div
        className={cn(
          'absolute inset-0 bg-gradient-to-t from-espresso to-transparent',
          isFlagship ? 'via-espresso/70' : 'via-espresso/65'
        )}
      />
      <div
        className={cn(
          'relative flex items-end justify-between',
          isFlagship ? 'p-gutter-xl gap-4' : 'p-3 sm:p-gutter-md gap-2'
        )}
      >
        <div className={cn('min-w-0', isFlagship && 'flex flex-col gap-1')}>
          <span
            className={cn(
              'font-label text-dark-secondary uppercase block',
              isFlagship
                ? 'text-label-md tracking-widest'
                : 'text-[11px] sm:text-label-md'
            )}
          >
            {kicker}
          </span>
          <h2
            className={cn(
              'font-semibold text-ivory',
              isFlagship
                ? 'font-display text-display-md'
                : 'font-headline text-[16px] leading-[20px] sm:text-headline-md mt-0.5'
            )}
          >
            {title}
          </h2>
          <span
            className={cn(
              'font-mono tabular-nums block',
              isFlagship
                ? 'text-mono-sm text-ivory'
                : 'text-[12px] sm:text-mono-sm text-ivory/90 mt-0.5'
            )}
          >
            {priceDisplay}
          </span>
        </div>
        <button
          type="button"
          aria-label={retainAriaLabel}
          onClick={(e) => {
            e.stopPropagation();
            onRetain();
          }}
          className={cn(
            'rounded-full bg-ivory text-espresso hover:bg-champagne flex items-center justify-center shrink-0 transition-colors duration-state-change cursor-pointer',
            isFlagship ? 'w-11 h-11 shadow-md' : 'w-8 h-8 sm:w-9 sm:h-9'
          )}
        >
          <span
            className={cn(
              'material-symbols-outlined',
              isFlagship ? 'text-title-lg' : 'text-title-md'
            )}
            aria-hidden="true"
          >
            add
          </span>
        </button>
      </div>
    </article>
  );
}
