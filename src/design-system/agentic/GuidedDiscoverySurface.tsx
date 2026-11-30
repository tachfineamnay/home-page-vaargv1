'use client';

import { useState } from 'react';
import { AtelierBadge } from '../primitives/Badge';
import { Button } from '../primitives/Button';
import { ToggleChip } from '../primitives/Tabs';
import { cn } from '../utils/cn';

export interface GuidedQuestionStep {
  id: string;
  question: string;
  options: { id: string; label: string; hint?: string }[];
}

export interface GuidedRecommendationPreview {
  id: string;
  name: string;
  kicker: string;
  priceDisplay: string;
}

export interface GuidedDiscoverySurfaceProps {
  steps: GuidedQuestionStep[];
  answers: Record<string, string>;
  onSelectAnswer: (stepId: string, optionId: string) => void;
  recommendationTitle: string;
  recommendationRationale: string;
  recommendedPieces: GuidedRecommendationPreview[];
  onInspectPiece: (pieceId: string) => void;
  onRetainPiece: (pieceId: string) => void;
  onOpenShopperWithSummary?: () => void;
  surface?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

export function GuidedDiscoverySurface({
  steps,
  answers,
  onSelectAnswer,
  recommendationTitle,
  recommendationRationale,
  recommendedPieces,
  onInspectPiece,
  onRetainPiece,
  onOpenShopperWithSummary,
  surface = 'light',
  compact = false,
  className,
}: GuidedDiscoverySurfaceProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const currentStep = steps[stepIdx] || steps[0];
  const isDark = surface === 'dark';

  const handleChoose = (stepId: string, optionId: string) => {
    onSelectAnswer(stepId, optionId);
    if (stepIdx < steps.length - 1) {
      setStepIdx((prev) => prev + 1);
    }
  };

  return (
    <div
      className={cn(
        'rounded-xl border p-4 sm:p-5 flex flex-col gap-4',
        isDark
          ? 'bg-espresso/90 border-champagne/35 text-ivory'
          : 'bg-light-surface-container-low border-light-outline-variant text-espresso',
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <AtelierBadge variant={isDark ? 'frosted-dark' : 'sandstone'}>
            Parcours guidé · {stepIdx + 1}/{steps.length}
          </AtelierBadge>
          <span
            className={cn(
              'font-label text-label-md uppercase tracking-wider',
              isDark ? 'text-dark-secondary' : 'text-light-secondary'
            )}
          >
            {recommendationTitle}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {steps.map((st, idx) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setStepIdx(idx)}
              aria-label={`Étape ${idx + 1} : ${st.question}`}
              className={cn(
                'h-2 rounded-full transition-all cursor-pointer',
                idx === stepIdx
                  ? 'w-6 bg-champagne'
                  : isDark
                  ? 'w-2 bg-ivory/25 hover:bg-ivory/50'
                  : 'w-2 bg-espresso/20 hover:bg-espresso/45'
              )}
            />
          ))}
        </div>
      </div>

      {currentStep && (
        <div className="flex flex-col gap-2.5">
          <p
            className={cn(
              'font-headline font-semibold',
              compact ? 'text-title-md' : 'text-title-lg',
              isDark ? 'text-ivory' : 'text-espresso'
            )}
          >
            {currentStep.question}
          </p>
          <div className="flex flex-wrap gap-2">
            {currentStep.options.map((opt) => {
              const isSelected = answers[currentStep.id] === opt.id;
              return isDark ? (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleChoose(currentStep.id, opt.id)}
                  className={cn(
                    'px-3.5 py-1.5 rounded-full border font-label text-label-md transition-colors cursor-pointer',
                    isSelected
                      ? 'bg-champagne text-espresso border-champagne'
                      : 'bg-dark-surface-container-high text-ivory border-champagne/30 hover:border-champagne'
                  )}
                >
                  {opt.label}
                </button>
              ) : (
                <ToggleChip
                  key={opt.id}
                  pressed={isSelected}
                  onClick={() => handleChoose(currentStep.id, opt.id)}
                >
                  {opt.label}
                </ToggleChip>
              );
            })}
          </div>
        </div>
      )}

      <div
        className={cn(
          'pt-3 border-t flex flex-col gap-2.5',
          isDark ? 'border-champagne/20' : 'border-light-outline-variant'
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p
            className={cn(
              'font-body text-body-md',
              isDark ? 'text-ivory/85' : 'text-light-on-surface-variant'
            )}
          >
            {recommendationRationale}
          </p>
          {onOpenShopperWithSummary && (
            <Button
              variant={isDark ? 'champagne' : 'secondary'}
              size="sm"
              onClick={onOpenShopperWithSummary}
            >
              Synchroniser au Salon Privé
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {recommendedPieces.map((piece) => (
            <div
              key={piece.id}
              className={cn(
                'rounded-lg border p-3 flex items-center justify-between gap-2',
                isDark
                  ? 'bg-dark-surface-container-high border-champagne/25'
                  : 'bg-ivory border-light-outline-variant'
              )}
            >
              <button
                type="button"
                onClick={() => onInspectPiece(piece.id)}
                className="text-left min-w-0 flex-1 cursor-pointer group"
              >
                <span
                  className={cn(
                    'font-label text-[11px] uppercase block truncate',
                    isDark ? 'text-dark-secondary' : 'text-light-secondary'
                  )}
                >
                  {piece.kicker}
                </span>
                <span
                  className={cn(
                    'font-headline text-title-md font-semibold block truncate group-hover:underline',
                    isDark ? 'text-ivory' : 'text-espresso'
                  )}
                >
                  {piece.name}
                </span>
                <span
                  className={cn(
                    'font-mono text-mono-sm tabular-nums',
                    isDark ? 'text-ivory/80' : 'text-light-on-surface-variant'
                  )}
                >
                  {piece.priceDisplay}
                </span>
              </button>
              <button
                type="button"
                onClick={() => onRetainPiece(piece.id)}
                aria-label={`Retenir ${piece.name}`}
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors cursor-pointer',
                  isDark
                    ? 'bg-champagne text-espresso hover:bg-ivory'
                    : 'bg-espresso text-ivory hover:bg-champagne hover:text-espresso'
                )}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  add
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
