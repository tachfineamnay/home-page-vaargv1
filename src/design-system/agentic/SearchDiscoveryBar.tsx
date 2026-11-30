'use client';

import { AtelierBadge } from '../primitives/Badge';
import { Button } from '../primitives/Button';
import { AtelierInput } from '../primitives/Input';
import { AtelierEmptyState } from '../primitives/States';
import { cn } from '../utils/cn';

export interface SearchDiscoveryPiece {
  id: string;
  name: string;
  kicker: string;
  priceDisplay: string;
  engravable: boolean;
}

export interface SearchDiscoveryBarProps {
  query: string;
  onChangeQuery: (value: string) => void;
  quickQueries: string[];
  intentBadges: string[];
  matches: SearchDiscoveryPiece[];
  onInspectPiece: (pieceId: string) => void;
  onRetainPiece: (pieceId: string) => void;
  onAskShopper: (query: string) => void;
  onReset: () => void;
  className?: string;
}

export function SearchDiscoveryBar({
  query,
  onChangeQuery,
  quickQueries,
  intentBadges,
  matches,
  onInspectPiece,
  onRetainPiece,
  onAskShopper,
  onReset,
  className,
}: SearchDiscoveryBarProps) {
  const hasQuery = query.trim().length > 0;

  return (
    <section
      aria-label="Recherche et découverte intelligente"
      className={cn(
        'rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4 sm:p-gutter-lg flex flex-col gap-4',
        className
      )}
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
            Recherche Intelligente · Intentions
          </span>
          <h2 className="font-headline text-headline-md font-semibold text-espresso mt-0.5">
            Décrivez une envie, une matière ou un budget
          </h2>
        </div>
        {hasQuery && (
          <button
            type="button"
            onClick={onReset}
            className="font-label text-label-md text-light-on-surface-variant hover:text-espresso transition-colors cursor-pointer"
          >
            Effacer la recherche
          </button>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
        <div className="flex-1">
          <AtelierInput
            id="intelligent-search-input"
            type="search"
            aria-label="Recherche intelligente dans l'atelier"
            value={query}
            onChange={(e) => onChangeQuery(e.target.value)}
            placeholder="Ex. : montre 50 ans gravée sous 200 €, briquet mariage, flasque cuir…"
            leadingIcon={
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                search
              </span>
            }
          />
        </div>
        <Button
          variant="primary"
          size="md"
          onClick={() => onAskShopper(query.trim() || 'Aide-moi à choisir une pièce gravée')}
          leadingIcon={
            <span className="material-symbols-outlined text-title-md text-champagne" aria-hidden="true">
              auto_awesome
            </span>
          }
        >
          Confier au Shopper
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="font-label text-label-md text-light-on-surface-variant">Suggestions :</span>
        {quickQueries.map((sample) => (
          <button
            key={sample}
            type="button"
            onClick={() => onChangeQuery(sample)}
            className={cn(
              'px-3 py-1 rounded-full border font-label text-label-md transition-colors cursor-pointer',
              query.toLowerCase() === sample.toLowerCase()
                ? 'bg-espresso text-ivory border-espresso'
                : 'bg-ivory border-light-outline-variant text-espresso hover:border-champagne'
            )}
          >
            {sample}
          </button>
        ))}
      </div>

      {hasQuery && (
        <div className="pt-3 border-t border-light-outline-variant flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-mono-sm text-light-on-surface-variant">
                {matches.length} résultat{matches.length > 1 ? 's' : ''}
              </span>
              {intentBadges.map((badge) => (
                <AtelierBadge key={badge} variant="ivory">
                  {badge}
                </AtelierBadge>
              ))}
            </div>
          </div>

          {matches.length === 0 ? (
            <AtelierEmptyState
              compact
              title="Aucune création directe pour cette formulation"
              description="Confiez votre recherche exacte au Personal Shopper ou élargissez votre requête."
              actionLabel="Ouvrir le conseil privé"
              onAction={() => onAskShopper(query)}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {matches.slice(0, 6).map((piece) => (
                <div
                  key={piece.id}
                  className="rounded-lg bg-ivory border border-light-outline-variant hover:border-champagne p-3.5 flex items-center justify-between gap-3 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => onInspectPiece(piece.id)}
                    className="text-left min-w-0 flex-1 cursor-pointer group"
                  >
                    <span className="font-label text-[11px] text-light-secondary uppercase block truncate">
                      {piece.kicker}
                    </span>
                    <span className="font-headline text-title-md font-semibold text-espresso group-hover:text-burgundy block truncate">
                      {piece.name}
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      {piece.priceDisplay}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onRetainPiece(piece.id)}
                    aria-label={`Retenir ${piece.name}`}
                    className="w-8 h-8 rounded-full bg-espresso text-ivory hover:bg-champagne hover:text-espresso flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      add
                    </span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
