'use client';

import { cn } from '../utils/cn';

export interface ConciergeNavOption<T extends string = string> {
  id: T;
  label: string;
  icon: string;
  count?: number;
}

export interface ConciergeSectionNavProps<T extends string = string> {
  options: ConciergeNavOption<T>[];
  activeId: T;
  onSelect: (id: T) => void;
  ariaLabel?: string;
  className?: string;
}

export function ConciergeSectionNav<T extends string = string>({
  options,
  activeId,
  onSelect,
  ariaLabel = 'Rubriques de votre conciergerie privée',
  className,
}: ConciergeSectionNavProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        'flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none',
        className
      )}
    >
      {options.map((opt) => {
        const isActive = opt.id === activeId;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(opt.id)}
            className={cn(
              'inline-flex items-center gap-2 px-4 py-2 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer',
              isActive
                ? 'bg-espresso text-ivory'
                : 'bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant hover:border-espresso hover:text-espresso'
            )}
          >
            <span
              className={cn(
                'material-symbols-outlined text-body-md',
                isActive ? 'text-champagne' : 'text-light-secondary'
              )}
              aria-hidden="true"
            >
              {opt.icon}
            </span>
            <span>{opt.label}</span>
            {typeof opt.count === 'number' && (
              <span
                className={cn(
                  'font-mono text-mono-sm tabular-nums px-1.5 py-0.5 rounded-full',
                  isActive
                    ? 'bg-ivory/15 text-ivory'
                    : 'bg-ivory text-light-on-surface-variant border border-light-outline-variant/60'
                )}
              >
                {opt.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
