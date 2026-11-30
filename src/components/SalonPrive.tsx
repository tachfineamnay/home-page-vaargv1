import { useEffect, useRef, useState } from 'react';
import {
  ALL_PIECES,
  AtelierPiece,
  STARTER_PROMPTS,
} from '../data/atelierCatalog';

export interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  suggestedPieceIds?: string[];
}

interface SalonPriveProps {
  isScrolled: boolean;
  isWorkspaceOpen: boolean;
  onToggleWorkspace: () => void;
  onCloseWorkspace: () => void;
  onOpenFullPage: () => void;
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
  onInspectPiece: (piece: AtelierPiece) => void;
}

export function SalonPrive({
  isScrolled,
  isWorkspaceOpen,
  onToggleWorkspace,
  onCloseWorkspace,
  onOpenFullPage,
  messages,
  onSendMessage,
  inputRef,
  onInspectPiece,
}: SalonPriveProps) {
  const [draft, setDraft] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const threadEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isWorkspaceOpen) {
      threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isWorkspaceOpen]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) {
      if (!isWorkspaceOpen) onToggleWorkspace();
      return;
    }
    onSendMessage(trimmed);
    setDraft('');
  };

  const showSuggestions = isFocused || isWorkspaceOpen;
  const isAttenuated = isScrolled && !isFocused && !isWorkspaceOpen;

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
                    Conseil sur-mesure · 312 créations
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

            <div id="chat-thread" className="flex flex-col gap-3 max-h-64 sm:max-h-72 overflow-y-auto pr-1">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={
                    msg.role === 'user'
                      ? 'self-end max-w-lg rounded-lg bg-espresso border border-champagne/40 px-4 py-2.5'
                      : 'self-start max-w-xl rounded-lg bg-dark-surface-container p-3.5 flex flex-col gap-2.5'
                  }
                >
                  <p className="font-body text-body-md text-ivory leading-relaxed">{msg.text}</p>
                  {msg.suggestedPieceIds && msg.suggestedPieceIds.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {msg.suggestedPieceIds.map((pid) => {
                        const piece = ALL_PIECES.find((p) => p.id === pid);
                        if (!piece) return null;
                        return (
                          <button
                            key={pid}
                            type="button"
                            onClick={() => onInspectPiece(piece)}
                            className="px-3 py-1 rounded-full bg-dark-surface-container-high border border-champagne/35 text-ivory hover:border-champagne hover:text-dark-secondary font-label text-label-md transition-colors cursor-pointer"
                          >
                            {piece.name} · {piece.price === 0 ? 'Offert' : `${piece.price} €`}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
              <div ref={threadEndRef} />
            </div>
          </div>
        </div>
      )}

      <aside
        aria-label="Personal Shopper"
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsFocused(false);
          }
        }}
        className="fixed inset-x-0 bottom-3 sm:bottom-4 z-40 pointer-events-none px-4"
      >
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-1.5">
          <div
            aria-hidden="true"
            className={`hidden sm:flex items-center gap-3 w-56 justify-center transition-opacity duration-surface-enter ${
              isAttenuated ? 'opacity-60' : 'opacity-100'
            }`}
          >
            <span className="h-px flex-1 bg-champagne/60" />
            <svg className="w-3.5 h-3.5 text-champagne" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0L10.2 5.8L16 8L10.2 10.2L8 16L5.8 10.2L0 8L5.8 5.8Z" />
            </svg>
            <span className="h-px flex-1 bg-champagne/60" />
          </div>

          <form
            onSubmit={handleSubmit}
            className={`pointer-events-auto w-full rounded-xl bg-espresso/92 backdrop-blur-2xl border border-champagne/40 shadow-2xl p-2 sm:p-3 flex flex-col gap-2.5 transition-opacity duration-surface-enter hover:opacity-100 focus-within:opacity-100 ${
              isAttenuated ? 'opacity-82' : 'opacity-100'
            }`}
          >
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-dark-surface-container-high border border-champagne/40 flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-title-md text-dark-secondary"
                  aria-hidden="true"
                >
                  auto_awesome
                </span>
              </div>
              <input
                ref={inputRef}
                id="composer-input"
                type="text"
                value={draft}
                onFocus={() => setIsFocused(true)}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Parlez-moi de la personne, de l'occasion ou de votre budget…"
                aria-label="Discuter avec le Personal Shopper"
                className="flex-1 bg-transparent border-none text-ivory placeholder-dark-outline font-body text-body-md sm:text-body-lg focus:ring-0 focus:outline-none min-w-0"
              />
              <button
                type="button"
                id="toggle-workspace"
                onClick={onToggleWorkspace}
                aria-label={isWorkspaceOpen ? 'Réduire le Salon Privé' : 'Ouvrir le Salon Privé'}
                className="w-9 h-9 rounded-full bg-dark-surface-container-high text-dark-on-surface-variant hover:text-ivory flex items-center justify-center shrink-0 transition-colors duration-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {isWorkspaceOpen ? 'close_fullscreen' : 'open_in_full'}
                </span>
              </button>
              <button
                type="submit"
                id="send-prompt"
                aria-label="Envoyer"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-champagne text-espresso hover:bg-ivory flex items-center justify-center shrink-0 transition-colors duration-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_upward
                </span>
              </button>
            </div>

            {showSuggestions && (
              <div className="hidden sm:flex flex-wrap items-center gap-2 pl-12">
                {STARTER_PROMPTS.map((starter) => (
                  <button
                    key={starter.label}
                    type="button"
                    onClick={() => {
                      setDraft(starter.prompt);
                      if (!isWorkspaceOpen) onToggleWorkspace();
                      inputRef.current?.focus();
                    }}
                    className="px-3 py-1 rounded-full bg-dark-surface-container-high text-dark-on-surface-variant hover:text-dark-secondary font-label text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                  >
                    {starter.label}
                  </button>
                ))}
              </div>
            )}
          </form>
        </div>
      </aside>
    </>
  );
}
