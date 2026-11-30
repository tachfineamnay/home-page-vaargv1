import { useEffect, useRef } from 'react';
import {
  ALL_PIECES,
  AtelierPiece,
  CALIBRES,
  STARTER_PROMPTS,
} from '../data/atelierCatalog';
import {
  AgentSurfaceRenderer,
  ConversationThread,
  StickyShopperDock,
  ThreadMessageItem,
} from '../design-system';
import {
  computeGuidedRecommendations,
  GUIDED_DISCOVERY_STEPS,
  GuidedDiscoveryAnswers,
  SynchronizedThreadEntry,
} from '../utils/shopperEngine';

export type ChatMessage = SynchronizedThreadEntry;

interface SalonPriveProps {
  isScrolled: boolean;
  isWorkspaceOpen: boolean;
  isGenerating?: boolean;
  onToggleWorkspace: () => void;
  onCloseWorkspace: () => void;
  onOpenFullPage: () => void;
  messages: SynchronizedThreadEntry[];
  onSendMessage: (text: string) => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
  onInspectPiece: (piece: AtelierPiece) => void;
  onRetainPiece: (piece: AtelierPiece) => void;
  guidedAnswers: GuidedDiscoveryAnswers;
  onSelectGuidedAnswer: (stepId: keyof GuidedDiscoveryAnswers, optionId: string) => void;
  selectedCalibreId: string;
  onSelectCalibre: (calibreId: string) => void;
  onConfirmProposal: (proposalId: string) => void;
  onDismissProposal: (proposalId: string) => void;
  onApplyEngravingPreset: (monogram: string) => void;
  onJumpToEngraving: () => void;
}

export function SalonPrive({
  isScrolled,
  isWorkspaceOpen,
  isGenerating = false,
  onToggleWorkspace,
  onCloseWorkspace,
  onOpenFullPage,
  messages,
  onSendMessage,
  inputRef,
  onInspectPiece,
  onRetainPiece,
  guidedAnswers,
  onSelectGuidedAnswer,
  selectedCalibreId,
  onSelectCalibre,
  onConfirmProposal,
  onDismissProposal,
  onApplyEngravingPreset,
  onJumpToEngraving,
}: SalonPriveProps) {
  const threadEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isWorkspaceOpen) {
      threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isWorkspaceOpen, isGenerating]);

  const guidedRec = computeGuidedRecommendations(guidedAnswers, ALL_PIECES);

  const threadItems: ThreadMessageItem[] = messages.map((msg) => ({
    id: msg.id,
    role: msg.role,
    kicker: msg.kicker,
    text: msg.text,
    chips: msg.chips,
    suggestedPieces: msg.suggestedPieceIds
      ?.map((pid) => ALL_PIECES.find((p) => p.id === pid))
      .filter((piece): piece is AtelierPiece => Boolean(piece))
      .map((piece) => ({
        id: piece.id,
        name: piece.name,
        priceLabel: piece.price === 0 ? 'Offert' : `${piece.price} €`,
        onSelect: () => onInspectPiece(piece),
      })),
    surfaceNode:
      msg.surfaces && msg.surfaces.length > 0 ? (
        <AgentSurfaceRenderer
          surfaces={msg.surfaces}
          piecesCatalog={ALL_PIECES}
          calibres={CALIBRES}
          guidedSteps={GUIDED_DISCOVERY_STEPS}
          guidedAnswers={guidedAnswers}
          guidedRecommendation={{
            title: guidedRec.title,
            rationale: guidedRec.rationale,
            recommendedPieces: guidedRec.recommendedPieces.map((p) => ({
              id: p.id,
              name: p.name,
              kicker: p.kicker,
              priceDisplay: p.priceDisplay,
            })),
          }}
          onSelectGuidedAnswer={(stepId, optId) =>
            onSelectGuidedAnswer(stepId as keyof GuidedDiscoveryAnswers, optId)
          }
          selectedCalibreId={selectedCalibreId}
          onSelectCalibre={onSelectCalibre}
          onInspectPiece={(pieceId) => {
            const found = ALL_PIECES.find((p) => p.id === pieceId);
            if (found) onInspectPiece(found);
          }}
          onRetainPiece={(pieceId) => {
            const found = ALL_PIECES.find((p) => p.id === pieceId);
            if (found) onRetainPiece(found);
          }}
          onRetainCalibreColumn={(col) => {
            const found = ALL_PIECES.find((p) => p.name === col.pieceName);
            if (found) onRetainPiece(found);
          }}
          onConfirmProposal={onConfirmProposal}
          onDismissProposal={onDismissProposal}
          onApplyEngravingPreset={onApplyEngravingPreset}
          onJumpToEngraving={onJumpToEngraving}
          surface="dark"
          compact
        />
      ) : undefined,
  }));

  return (
    <>
      {isWorkspaceOpen && (
        <div
          id="shopper-workspace"
          className="fixed inset-x-0 bottom-22 sm:bottom-34 z-50 max-w-3xl mx-auto px-4 pointer-events-none"
        >
          <div className="pointer-events-auto rounded-xl bg-espresso/95 backdrop-blur-2xl border border-champagne/40 shadow-2xl p-5 flex flex-col gap-4 text-ivory">
            <div className="flex items-center justify-between gap-3 border-b border-champagne/20 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-dark-surface-container-high border border-champagne/45 flex items-center justify-center">
                  <span
                    className="material-symbols-outlined text-body-lg text-dark-secondary"
                    aria-hidden="true"
                  >
                    auto_awesome
                  </span>
                </span>
                <div>
                  <span className="font-headline text-title-lg text-ivory">
                    Personal Shopper · Salon Privé
                  </span>
                  <p className="font-label text-label-md text-dark-secondary">
                    Conversation synchronisée · 312 créations
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onOpenFullPage}
                  className="px-3 py-1.5 rounded-full bg-dark-surface-container-high border border-champagne/35 text-dark-secondary hover:text-ivory font-label text-label-md whitespace-nowrap transition-colors cursor-pointer"
                >
                  Ouvrir le Salon Privé
                </button>
                <button
                  type="button"
                  id="close-workspace"
                  onClick={onCloseWorkspace}
                  aria-label="Réduire la conversation"
                  className="w-8 h-8 rounded-full bg-dark-surface-container-high text-ivory flex items-center justify-center hover:text-dark-secondary cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    close_fullscreen
                  </span>
                </button>
              </div>
            </div>

            <div className="max-h-[24rem] sm:max-h-[28rem] overflow-y-auto pr-1">
              <ConversationThread
                id="chat-thread"
                surface="dark"
                messages={threadItems}
                isGenerating={isGenerating}
              />
              <div ref={threadEndRef} />
            </div>
          </div>
        </div>
      )}

      <StickyShopperDock
        isScrolled={isScrolled}
        isWorkspaceOpen={isWorkspaceOpen}
        onToggleWorkspace={onToggleWorkspace}
        onSendMessage={onSendMessage}
        starterPrompts={STARTER_PROMPTS}
        inputRef={inputRef}
      />
    </>
  );
}
