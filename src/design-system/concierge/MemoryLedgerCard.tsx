'use client';

import { useState } from 'react';
import { AtelierBadge } from '../primitives/Badge';
import { Button } from '../primitives/Button';
import { AtelierInput } from '../primitives/Input';
import { cn } from '../utils/cn';

export interface MemoryLedgerCardProps {
  id: string;
  category: string;
  statement: string;
  source: string;
  updatedAt: string;
  active: boolean;
  onUpdateStatement: (id: string, nextStatement: string) => void;
  onToggleActive: (id: string) => void;
  onDelete: (id: string) => void;
  className?: string;
}

export function MemoryLedgerCard({
  id,
  category,
  statement,
  source,
  updatedAt,
  active,
  onUpdateStatement,
  onToggleActive,
  onDelete,
  className,
}: MemoryLedgerCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(statement);

  const handleSave = () => {
    const clean = draft.trim();
    if (!clean) return;
    onUpdateStatement(id, clean);
    setIsEditing(false);
  };

  return (
    <article
      className={cn(
        'rounded-xl border p-4 flex flex-col gap-3 transition-colors',
        active
          ? 'bg-ivory border-light-outline-variant'
          : 'bg-light-surface-container-low/70 border-light-outline-variant/60 opacity-85',
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <AtelierBadge variant={active ? 'espresso' : 'sandstone'}>{category}</AtelierBadge>
          <span className="font-mono text-mono-sm text-light-on-surface-variant">
            {source} · {updatedAt}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onToggleActive(id)}
            aria-pressed={active}
            className={cn(
              'px-2.5 py-1 rounded-full font-label text-label-md border transition-colors cursor-pointer',
              active
                ? 'bg-light-surface-container-low text-success border-success/40'
                : 'bg-ivory text-light-on-surface-variant border-light-outline-variant'
            )}
          >
            {active ? 'Utilisée' : 'En pause'}
          </button>
          <button
            type="button"
            onClick={() => {
              setDraft(statement);
              setIsEditing((prev) => !prev);
            }}
            className="px-2.5 py-1 rounded-full font-label text-label-md border border-light-outline-variant text-espresso hover:border-espresso transition-colors cursor-pointer"
          >
            {isEditing ? 'Annuler' : 'Corriger'}
          </button>
          <button
            type="button"
            aria-label={`Supprimer le repère ${category}`}
            onClick={() => onDelete(id)}
            className="w-7 h-7 rounded-full border border-light-outline-variant text-light-on-surface-variant hover:text-burgundy hover:border-burgundy flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              delete_outline
            </span>
          </button>
        </div>
      </div>

      {isEditing ? (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-1">
          <AtelierInput
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            aria-label={`Corriger le repère ${category}`}
          />
          <Button variant="primary" size="sm" onClick={handleSave}>
            Enregistrer
          </Button>
        </div>
      ) : (
        <p className="font-body text-body-md text-espresso text-pretty">{statement}</p>
      )}
    </article>
  );
}
