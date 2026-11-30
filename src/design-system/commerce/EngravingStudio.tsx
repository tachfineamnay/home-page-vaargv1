'use client';

import { AtelierImage } from '../primitives/AtelierImage';
import { Button } from '../primitives/Button';
import { AtelierInput, AtelierSelect } from '../primitives/Input';
import { ToggleChip } from '../primitives/Tabs';
import { cn } from '../utils/cn';

export interface MonogramPresetItem {
  label: string;
  styleClass: string;
}

export interface EngravingStyleChoice {
  id: string;
  label: string;
  previewClass: string;
  note?: string;
}

export interface EngravingPlacementChoice {
  id: string;
  label: string;
}

export interface EngravingStudioProps {
  image: string;
  imageAlt?: string;
  targetPiece: string;
  pieceChoices?: string[];
  onChangeTargetPiece?: (pieceName: string) => void;
  monogram: string;
  onChangeMonogram: (value: string) => void;
  presets: MonogramPresetItem[];
  styles?: EngravingStyleChoice[];
  activeStyleId?: string;
  onChangeStyle?: (styleId: string) => void;
  placements?: EngravingPlacementChoice[];
  activePlacementId?: string;
  onChangePlacement?: (placementId: string) => void;
  isSaved?: boolean;
  onApply: () => void;
  inputId?: string;
  headingId?: string;
  liveMonogramId?: string;
  targetPieceId?: string;
}

export function EngravingStudio({
  image,
  imageAlt = 'Gravure au diamant sur laiton doré',
  targetPiece,
  pieceChoices,
  onChangeTargetPiece,
  monogram,
  onChangeMonogram,
  presets,
  styles,
  activeStyleId,
  onChangeStyle,
  placements,
  activePlacementId,
  onChangePlacement,
  isSaved = false,
  onApply,
  inputId = 'mono-input',
  headingId = 'gravure-heading',
  liveMonogramId = 'live-monogram',
  targetPieceId = 'target-piece',
}: EngravingStudioProps) {
  const cleanPreview = monogram.trim() || 'R.M.';
  const activeStyle = styles?.find((s) => s.id === activeStyleId) || styles?.[0];
  const activePlacement =
    placements?.find((p) => p.id === activePlacementId) || placements?.[0];

  return (
    <div className="grid grid-cols-12 gap-gutter-lg items-center">
      <div className="col-span-12 lg:col-span-7 relative rounded-xl overflow-hidden min-h-96 bg-espresso">
        <AtelierImage
          src={image}
          alt={imageAlt}
          fallbackLabel="Atelier de gravure pointe diamant"
          className="w-full h-full object-cover min-h-96"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-transparent to-transparent" />
        <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-espresso/85 backdrop-blur-xl border border-champagne/30 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <span className="font-label text-label-md text-dark-secondary uppercase">
              Aperçu sur <span id={targetPieceId}>{targetPiece}</span>
              {activePlacement ? ` · ${activePlacement.label}` : ''}
            </span>
            <span
              id={liveMonogramId}
              className={cn(
                'text-display-md text-ivory',
                activeStyle ? activeStyle.previewClass : 'font-display italic'
              )}
            >
              {cleanPreview}
            </span>
          </div>
          <div className="flex flex-col items-end gap-0.5">
            <span className="font-mono text-mono-sm text-ivory">Pointe diamant · 48h</span>
            {activeStyle?.note && (
              <span className="font-label text-label-md text-dark-secondary">
                {activeStyle.label}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-5 flex flex-col gap-4 p-gutter-lg rounded-xl bg-light-surface-container-low border border-light-outline-variant">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-widest">
            Atelier Sur-Mesure
          </span>
          {pieceChoices && pieceChoices.length > 0 && onChangeTargetPiece && (
            <AtelierSelect
              label="Pièce :"
              value={targetPiece}
              onChange={(e) => onChangeTargetPiece(e.target.value)}
            >
              {pieceChoices.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </AtelierSelect>
          )}
        </div>

        <h2
          id={headingId}
          className="font-display text-display-md font-semibold text-espresso text-balance"
        >
          Une pièce signée de vos initiales
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          Chaque montre, briquet ou flasque reçoit un monogramme, une date ou un motif gravé au
          diamant avant expédition sous 48h.
        </p>

        {styles && styles.length > 0 && onChangeStyle && (
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Style typographique
            </span>
            <div className="flex flex-wrap gap-1.5">
              {styles.map((st) => (
                <ToggleChip
                  key={st.id}
                  pressed={(activeStyleId || styles[0].id) === st.id}
                  onClick={() => onChangeStyle(st.id)}
                >
                  {st.label}
                </ToggleChip>
              ))}
            </div>
          </div>
        )}

        {placements && placements.length > 0 && onChangePlacement && (
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Emplacement de gravure
            </span>
            <div className="flex flex-wrap gap-1.5">
              {placements.map((pl) => (
                <ToggleChip
                  key={pl.id}
                  tone="burgundy"
                  pressed={(activePlacementId || placements[0].id) === pl.id}
                  onClick={() => onChangePlacement(pl.id)}
                >
                  {pl.label}
                </ToggleChip>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {presets.map((preset) => {
            const isActive = monogram === preset.label;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => onChangeMonogram(preset.label)}
                className={`px-4 py-1.5 rounded-full transition-colors cursor-pointer ${preset.styleClass} ${
                  isActive
                    ? 'bg-espresso text-ivory'
                    : 'bg-ivory border border-light-outline-variant text-espresso hover:border-espresso'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <AtelierInput
          id={inputId}
          type="text"
          maxLength={16}
          label="Votre inscription (16 caractères max.)"
          showCharCount
          value={monogram}
          onChange={(e) => onChangeMonogram(e.target.value)}
          className="py-3"
        />

        <Button variant="primary" size="lg" fullWidth onClick={onApply}>
          {isSaved ? `Gravure « ${cleanPreview} » enregistrée` : 'Appliquer la gravure offerte'}
        </Button>
      </div>
    </div>
  );
}
