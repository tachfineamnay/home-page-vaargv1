'use client';

import { CalibreComparator, ComparatorColumn } from '../commerce/CalibreComparator';
import { AtelierBadge } from '../primitives/Badge';
import { Button } from '../primitives/Button';
import { cn } from '../utils/cn';
import { CartProposalCard, CartProposalLineItem } from './CartProposalCard';
import {
  GuidedDiscoverySurface,
  GuidedQuestionStep,
  GuidedRecommendationPreview,
} from './GuidedDiscoverySurface';

export interface AgentPieceSummary {
  id: string;
  name: string;
  kicker: string;
  priceDisplay: string;
}

export interface AgentCartProposal {
  id: string;
  title: string;
  subtitle: string;
  items: CartProposalLineItem[];
  status: 'pending' | 'confirmed' | 'dismissed';
}

export type AgentSurfaceItem =
  | {
      type: 'guided_question';
      title: string;
      subtitle: string;
    }
  | {
      type: 'curated_bento';
      title: string;
      pieceIds: string[];
    }
  | {
      type: 'comparison_matrix';
      title: string;
      calibreIds: string[];
    }
  | {
      type: 'engraving_preview';
      pieceId: string;
      pieceName: string;
      suggestedMonogram: string;
    }
  | {
      type: 'cart_proposal';
      proposal: AgentCartProposal;
    };

export interface AgentSurfaceRendererProps {
  surfaces: AgentSurfaceItem[];
  piecesCatalog: AgentPieceSummary[];
  calibres: ComparatorColumn[];
  guidedSteps: GuidedQuestionStep[];
  guidedAnswers: Record<string, string>;
  guidedRecommendation: {
    title: string;
    rationale: string;
    recommendedPieces: GuidedRecommendationPreview[];
  };
  onSelectGuidedAnswer: (stepId: string, optionId: string) => void;
  selectedCalibreId: string;
  onSelectCalibre: (calibreId: string) => void;
  onInspectPiece: (pieceId: string) => void;
  onRetainPiece: (pieceId: string) => void;
  onRetainCalibreColumn?: (col: ComparatorColumn) => void;
  onConfirmProposal: (proposalId: string) => void;
  onDismissProposal: (proposalId: string) => void;
  onApplyEngravingPreset: (monogram: string) => void;
  onJumpToEngraving: () => void;
  surface?: 'light' | 'dark';
  compact?: boolean;
}

export function AgentSurfaceRenderer({
  surfaces,
  piecesCatalog,
  calibres,
  guidedSteps,
  guidedAnswers,
  guidedRecommendation,
  onSelectGuidedAnswer,
  selectedCalibreId,
  onSelectCalibre,
  onInspectPiece,
  onRetainPiece,
  onRetainCalibreColumn,
  onConfirmProposal,
  onDismissProposal,
  onApplyEngravingPreset,
  onJumpToEngraving,
  surface = 'light',
  compact = false,
}: AgentSurfaceRendererProps) {
  if (surfaces.length === 0) return null;
  const isDark = surface === 'dark';

  return (
    <div className="flex flex-col gap-3">
      {surfaces.map((item, idx) => {
        if (item.type === 'cart_proposal') {
          return (
            <CartProposalCard
              key={`${item.proposal.id}-${idx}`}
              proposalId={item.proposal.id}
              title={item.proposal.title}
              subtitle={item.proposal.subtitle}
              items={item.proposal.items}
              status={item.proposal.status}
              onConfirm={onConfirmProposal}
              onDismiss={onDismissProposal}
              onEditEngraving={onJumpToEngraving}
              surface={surface}
            />
          );
        }

        if (item.type === 'guided_question') {
          return (
            <GuidedDiscoverySurface
              key={`guided-${idx}`}
              steps={guidedSteps}
              answers={guidedAnswers}
              onSelectAnswer={onSelectGuidedAnswer}
              recommendationTitle={guidedRecommendation.title}
              recommendationRationale={guidedRecommendation.rationale}
              recommendedPieces={guidedRecommendation.recommendedPieces}
              onInspectPiece={onInspectPiece}
              onRetainPiece={onRetainPiece}
              surface={surface}
              compact={compact}
            />
          );
        }

        if (item.type === 'comparison_matrix') {
          const cols = calibres.filter((c) => item.calibreIds.includes(c.id));
          return (
            <div
              key={`comp-${idx}`}
              className={cn(
                'rounded-xl border p-4 bg-ivory text-espresso',
                isDark ? 'border-champagne/40' : 'border-light-outline-variant'
              )}
            >
              <CalibreComparator
                eyebrow="Surface Comparative · A2UI"
                heading={item.title}
                items={cols.length > 0 ? cols : calibres}
                selectedId={selectedCalibreId}
                onSelect={(col) => onSelectCalibre(col.id)}
                showExtendedSpecs={!compact}
                onRetainColumn={onRetainCalibreColumn}
              />
            </div>
          );
        }

        if (item.type === 'engraving_preview') {
          return (
            <div
              key={`eng-${idx}`}
              className="rounded-xl border border-champagne/40 bg-espresso text-ivory p-4 flex flex-wrap items-center justify-between gap-3"
            >
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-[11px] text-dark-secondary uppercase tracking-widest">
                  Aperçu gravure · {item.pieceName}
                </span>
                <span className="font-display text-headline-lg italic text-ivory">
                  {item.suggestedMonogram}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant="champagne"
                  size="sm"
                  onClick={() => onApplyEngravingPreset(item.suggestedMonogram)}
                >
                  Appliquer « {item.suggestedMonogram} »
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-ivory hover:bg-ivory/10"
                  onClick={onJumpToEngraving}
                >
                  Personnaliser
                </Button>
              </div>
            </div>
          );
        }

        if (item.type === 'curated_bento') {
          const cards = item.pieceIds
            .map((pid) => piecesCatalog.find((p) => p.id === pid))
            .filter((p): p is AgentPieceSummary => Boolean(p));
          return (
            <div
              key={`bento-${idx}`}
              className="rounded-xl border border-champagne/40 bg-ivory p-4 text-espresso flex flex-col gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-headline text-title-lg font-semibold">{item.title}</span>
                <AtelierBadge variant="sandstone">A2UI Bento</AtelierBadge>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {cards.map((piece) => (
                  <button
                    key={piece.id}
                    type="button"
                    onClick={() => onInspectPiece(piece.id)}
                    className="text-left rounded-lg bg-light-surface-container-low border border-light-outline-variant hover:border-espresso p-3 transition-colors cursor-pointer"
                  >
                    <span className="font-label text-[11px] text-light-secondary uppercase block">
                      {piece.kicker}
                    </span>
                    <span className="font-headline text-title-md font-semibold block">
                      {piece.name}
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant">
                      {piece.priceDisplay}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}
