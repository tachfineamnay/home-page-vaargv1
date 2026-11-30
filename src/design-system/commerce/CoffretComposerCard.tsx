'use client';

import { AtelierImage } from '../primitives/AtelierImage';
import { Button } from '../primitives/Button';
import { AtelierChoiceControl } from '../primitives/Input';

export interface ComposerOptionItem {
  id: string;
  label: string;
  price: number;
  detail?: string;
}

export interface CoffretComposerCardProps {
  image: string;
  imageAlt?: string;
  title?: string;
  compatibilityNote?: string;
  bundlePrivilegeText?: string;
  options: ComposerOptionItem[];
  checkedMap: Record<string, boolean>;
  onToggleOption: (id: string, checked: boolean) => void;
  total: number;
  totalId?: string;
  ctaLabel?: string;
  onValidate: () => void;
}

export function CoffretComposerCard({
  image,
  imageAlt = 'Coffret Prestige Roaring 20s',
  title = 'Composer un Coffret',
  compatibilityNote,
  bundlePrivilegeText,
  options,
  checkedMap,
  onToggleOption,
  total,
  totalId = 'coffret-total',
  ctaLabel = 'Valider le coffret',
  onValidate,
}: CoffretComposerCardProps) {
  return (
    <div className="rounded-xl overflow-hidden bg-light-surface-container-low flex flex-col border border-light-outline-variant">
      <div className="relative h-44 bg-espresso">
        <AtelierImage
          src={image}
          alt={imageAlt}
          fallbackLabel={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 to-transparent" />
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-3">
          <div>
            {compatibilityNote && (
              <span className="font-label text-[11px] text-dark-secondary uppercase tracking-widest block">
                {compatibilityNote}
              </span>
            )}
            <h2 className="font-headline text-headline-md font-semibold text-ivory">{title}</h2>
          </div>
          <span id={totalId} className="font-mono text-title-lg text-dark-secondary tabular-nums">
            {total} €
          </span>
        </div>
      </div>

      <div className="p-gutter-md flex flex-col gap-2">
        {options.map((option) => (
          <AtelierChoiceControl
            key={option.id}
            type="checkbox"
            compact
            checked={Boolean(checkedMap[option.id])}
            onChange={(checked) => onToggleOption(option.id, checked)}
            label={option.label}
            sublabel={option.detail}
            trailingLabel={`${option.price} €`}
          />
        ))}

        {bundlePrivilegeText && (
          <div className="px-3 py-2 rounded-lg bg-ivory/80 border border-champagne/30 font-label text-label-md text-light-secondary flex items-center justify-between gap-2">
            <span>Privilège d’atelier</span>
            <span>{bundlePrivilegeText}</span>
          </div>
        )}

        <Button variant="primary" size="lg" fullWidth onClick={onValidate} className="mt-1">
          {ctaLabel}
        </Button>
      </div>
    </div>
  );
}
