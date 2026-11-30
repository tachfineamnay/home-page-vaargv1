'use client';

import { AtelierBadge } from '../primitives/Badge';
import { Button } from '../primitives/Button';
import { cn } from '../utils/cn';

export interface CartProposalLineItem {
  id: string;
  name: string;
  price: number;
  monogram?: string;
  detail?: string;
}

export interface CartProposalCardProps {
  proposalId: string;
  title: string;
  subtitle: string;
  items: CartProposalLineItem[];
  status: 'pending' | 'confirmed' | 'dismissed';
  onConfirm: (proposalId: string) => void;
  onDismiss?: (proposalId: string) => void;
  onEditEngraving?: () => void;
  surface?: 'light' | 'dark';
  className?: string;
}

export function CartProposalCard({
  proposalId,
  title,
  subtitle,
  items,
  status,
  onConfirm,
  onDismiss,
  onEditEngraving,
  surface = 'light',
  className,
}: CartProposalCardProps) {
  const total = items.reduce((sum, item) => sum + item.price, 0);
  const isDark = surface === 'dark';

  return (
    <div
      data-proposal-status={status}
      className={cn(
        'rounded-xl border p-4 flex flex-col gap-3',
        isDark
          ? 'bg-dark-surface-container-high border-champagne/40 text-ivory'
          : 'bg-ivory border-champagne/50 text-espresso shadow-sm',
        className
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <span
            className={cn(
              'font-label text-[11px] uppercase tracking-widest block',
              isDark ? 'text-dark-secondary' : 'text-light-secondary'
            )}
          >
            Proposition du Personal Shopper
          </span>
          <h4 className="font-headline text-title-lg font-semibold">{title}</h4>
          <p
            className={cn(
              'font-body text-body-md',
              isDark ? 'text-ivory/80' : 'text-light-on-surface-variant'
            )}
          >
            {subtitle}
          </p>
        </div>
        <AtelierBadge
          variant={
            status === 'confirmed'
              ? 'success'
              : status === 'dismissed'
              ? 'error'
              : isDark
              ? 'frosted-dark'
              : 'sandstone'
          }
          mono
        >
          {status === 'confirmed'
            ? 'Confirmé au coffret'
            : status === 'dismissed'
            ? 'Écarté'
            : `${total} €`}
        </AtelierBadge>
      </div>

      <ul
        className={cn(
          'divide-y rounded-lg border px-3',
          isDark
            ? 'divide-champagne/20 border-champagne/25 bg-espresso/60'
            : 'divide-light-outline-variant/60 border-light-outline-variant bg-light-surface-container-low'
        )}
      >
        {items.map((item) => (
          <li key={item.id} className="py-2.5 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="font-headline text-title-md block truncate">{item.name}</span>
              <span
                className={cn(
                  'font-body text-body-md block truncate',
                  isDark ? 'text-ivory/75' : 'text-light-on-surface-variant'
                )}
              >
                {item.detail}
                {item.monogram ? ` · Gravure « ${item.monogram} »` : ''}
              </span>
            </div>
            <span className="font-mono text-mono-sm tabular-nums shrink-0">{item.price} €</span>
          </li>
        ))}
      </ul>

      {status === 'pending' && (
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant={isDark ? 'champagne' : 'primary'}
              size="sm"
              onClick={() => onConfirm(proposalId)}
            >
              Confirmer l&apos;ajout · {total} €
            </Button>
            {onEditEngraving && (
              <Button
                variant={isDark ? 'ghost' : 'secondary'}
                size="sm"
                className={isDark ? 'text-ivory hover:bg-ivory/10' : undefined}
                onClick={onEditEngraving}
              >
                Ajuster la gravure
              </Button>
            )}
          </div>
          {onDismiss && (
            <button
              type="button"
              onClick={() => onDismiss(proposalId)}
              className={cn(
                'font-label text-label-md transition-colors cursor-pointer',
                isDark
                  ? 'text-ivory/70 hover:text-ivory'
                  : 'text-light-on-surface-variant hover:text-burgundy'
              )}
            >
              Pas maintenant
            </button>
          )}
        </div>
      )}
    </div>
  );
}
