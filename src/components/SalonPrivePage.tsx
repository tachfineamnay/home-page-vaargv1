import { useState } from 'react';
import {
  ALL_PIECES,
  AtelierPiece,
  BagItem,
  CALIBRES,
  IMAGES,
} from '../data/atelierCatalog';
import {
  AgentSurfaceRenderer,
  AtelierImage,
  Button,
  ConversationThread,
  CuratedRecommendationCard,
  ThreadMessageItem,
} from '../design-system';
import {
  computeGuidedRecommendations,
  GUIDED_DISCOVERY_STEPS,
  GuidedDiscoveryAnswers,
  SynchronizedThreadEntry,
} from '../utils/shopperEngine';

interface SalonPrivePageProps {
  messages: SynchronizedThreadEntry[];
  isGenerating?: boolean;
  onSendMessage: (text: string) => void;
  monogram: string;
  onChangeMonogram: (value: string) => void;
  guidedAnswers: GuidedDiscoveryAnswers;
  onSelectGuidedAnswer: (stepId: keyof GuidedDiscoveryAnswers, optionId: string) => void;
  selectedCalibreId: string;
  onSelectCalibre: (calibreId: string) => void;
  onConfirmProposal: (proposalId: string) => void;
  onDismissProposal: (proposalId: string) => void;
  onAddEnsembleToBag: (items: Omit<BagItem, 'quantity'>[], notice: string) => void;
  onInspectWatch?: (pieceId: string) => void;
  onRetainPiece: (piece: AtelierPiece) => void;
  onJumpToEngraving: () => void;
  onBackToAtelier: () => void;
}

const QUICK_REPLIES = [
  {
    label: 'Ajouter le briquet Héritage',
    replyText: 'Associer plutôt un briquet guilloché Héritage au coffret.',
    action: 'add-lighter' as const,
  },
  {
    label: 'Adapter autour de 150 €',
    replyText: 'Je préfère un budget total autour de 150 €.',
    action: 'budget-150' as const,
  },
  {
    label: 'Comparer les calibres',
    replyText: 'Comparer vos calibres de montres à gousset',
    action: 'compare' as const,
  },
  {
    label: 'Tester la gravure 1976',
    replyText: 'Graver « R.M. · 1976 » sur le boîtier.',
    action: 'monogram-1976' as const,
  },
];

export function SalonPrivePage({
  messages,
  isGenerating = false,
  onSendMessage,
  monogram,
  onChangeMonogram,
  guidedAnswers,
  onSelectGuidedAnswer,
  selectedCalibreId,
  onSelectCalibre,
  onConfirmProposal,
  onDismissProposal,
  onAddEnsembleToBag,
  onInspectWatch,
  onRetainPiece,
  onJumpToEngraving,
  onBackToAtelier,
}: SalonPrivePageProps) {
  const [draft, setDraft] = useState('');
  const [includeLighter, setIncludeLighter] = useState(false);
  const [budgetMode, setBudgetMode] = useState<'standard' | '150'>('standard');
  const [ensembleSaved, setEnsembleSaved] = useState(false);

  const guidedRec = computeGuidedRecommendations(guidedAnswers, ALL_PIECES);
  const topWatchFromThread = messages
    .slice()
    .reverse()
    .flatMap((m) => m.suggestedPieceIds || [])
    .map((id) => ALL_PIECES.find((p) => p.id === id))
    .find((p): p is AtelierPiece => Boolean(p && p.family === 'montres'));

  const mainWatch =
    budgetMode === '150'
      ? {
          id: 'palais-royal-lepine',
          name: 'Palais Royal Lépine',
          kicker: 'Pièce Maîtresse · 44 mm',
          description:
            'Garde-temps à cadran ouvert style Lépine en bronze satiné, mouvement quartz suisse et dos lisse prêt pour la gravure.',
          price: 149,
        }
      : topWatchFromThread && topWatchFromThread.id === 'concorde-savonnette'
      ? {
          id: 'concorde-savonnette',
          name: 'Concorde Savonnette',
          kicker: 'Horlogerie · 49 mm · 17 Rubis',
          description:
            'Montre à gousset savonnette à couvercle articulé en laiton vieilli, mouvement mécanique 17 rubis et chiffres romains émaillés.',
          price: 219,
        }
      : {
          id: 'opera-squelette',
          name: 'Opéra Squelette',
          kicker: 'Pièce Maîtresse · 47 mm',
          description:
            'Mouvement mécanique apparent à remontage manuel, verre minéral bombé et dos plein prêt pour la gravure.',
          price: 189,
        };

  const chainIncluded = budgetMode === 'standard';
  const chainPrice = chainIncluded ? 35 : 0;
  const lighterPrice = includeLighter ? 89 : 0;
  const ensembleTotal = mainWatch.price + chainPrice + lighterPrice;
  const selectedCount = 2 + (chainIncluded ? 1 : 0) + (includeLighter ? 1 : 0);

  const handleSend = (
    text: string,
    quickAction?: 'add-lighter' | 'budget-150' | 'compare' | 'monogram-1976'
  ) => {
    const clean = text.trim();
    if (!clean) return;
    const lower = clean.toLowerCase();

    if (quickAction === 'add-lighter' || lower.includes('briquet')) {
      setIncludeLighter(true);
    } else if (quickAction === 'budget-150' || lower.includes('150')) {
      setBudgetMode('150');
      setIncludeLighter(false);
    } else if (quickAction === 'monogram-1976' || lower.includes('1976')) {
      onChangeMonogram('R.M. · 1976');
    }

    onSendMessage(clean);
    setDraft('');
  };

  const handleToggleLighter = () => {
    const next = !includeLighter;
    setIncludeLighter(next);
    if (next) {
      onAddEnsembleToBag(
        [
          {
            id: 'briquet-heritage',
            name: 'Briquet Héritage',
            price: 89,
            monogram: monogram || 'R.M. · 1976',
            detail: 'Laiton massif guilloché',
          },
        ],
        'Briquet Héritage (+89 €) ajouté au coffret'
      );
    }
  };

  const handleSaveEnsemble = () => {
    const itemsToAdd: Omit<BagItem, 'quantity'>[] = [
      {
        id: mainWatch.id,
        name: mainWatch.name,
        price: mainWatch.price,
        monogram: monogram || 'R.M. · 1976',
        detail: `${mainWatch.kicker} · Salon Privé`,
      },
    ];
    if (chainIncluded) {
      itemsToAdd.push({
        id: 'chaine-albert-salon',
        name: 'Chaîne Albert & Écrin Acajou',
        price: 35,
        detail: 'Velours profond & sceau de cire',
      });
    }
    if (includeLighter) {
      itemsToAdd.push({
        id: 'briquet-heritage',
        name: 'Briquet Héritage',
        price: 89,
        monogram: monogram || 'R.M. · 1976',
        detail: 'Laiton massif guilloché',
      });
    }
    onAddEnsembleToBag(
      itemsToAdd,
      `Ensemble Salon Privé (${ensembleTotal} €) retenu au coffret`
    );
    setEnsembleSaved(true);
    window.setTimeout(() => setEnsembleSaved(false), 2400);
  };

  const threadMessages: ThreadMessageItem[] = messages.map((entry) => ({
    id: entry.id,
    role: entry.role,
    kicker: entry.kicker || (entry.role === 'assistant' ? 'Personal Shopper' : 'Votre recherche'),
    text: entry.text,
    chips: entry.chips,
    suggestedPieces: entry.suggestedPieceIds
      ?.map((pid) => ALL_PIECES.find((p) => p.id === pid))
      .filter((piece): piece is AtelierPiece => Boolean(piece))
      .map((piece) => ({
        id: piece.id,
        name: piece.name,
        priceLabel: piece.price === 0 ? 'Offert' : `${piece.price} €`,
        onSelect: () => onInspectWatch?.(piece.id),
      })),
    surfaceNode:
      entry.surfaces && entry.surfaces.length > 0 ? (
        <AgentSurfaceRenderer
          surfaces={entry.surfaces}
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
          onInspectPiece={(pieceId) => onInspectWatch?.(pieceId)}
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
          onApplyEngravingPreset={onChangeMonogram}
          onJumpToEngraving={onJumpToEngraving}
          surface="light"
          compact
        />
      ) : undefined,
  }));

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-gutter-xl pt-6 lg:pt-gutter-xl pb-8 lg:pb-16 flex flex-col gap-5 lg:gap-gutter-xl">
      {/* Workspace Title Strip */}
      <div className="sr-only lg:not-sr-only lg:flex flex-wrap items-end justify-between gap-4 border-b border-light-outline-variant pb-5">
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums tracking-wider">
              SALON PRIVÉ · RUE SAINT-HONORÉ
            </span>
            <span className="h-px w-10 bg-champagne" aria-hidden="true" />
            <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-widest">
              Conversation Synchronisée
            </span>
          </div>
          <h1 className="font-display text-display-md font-bold text-espresso text-balance">
            Composer une attention{' '}
            <em className="italic text-burgundy font-semibold">unique.</em>
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="px-3.5 py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-espresso">
            {guidedRec.title} · 312 créations
          </span>
          <Button variant="secondary" size="sm" onClick={onBackToAtelier}>
            Retour à l&apos;atelier
          </Button>
        </div>
      </div>

      {/* TWO-COLUMN SPLIT */}
      <section
        aria-label="Espace de conseil et sélection"
        className="flex-1 grid grid-cols-12 gap-5 lg:gap-gutter-xl items-stretch lg:items-start"
      >
        {/* LEFT 5 COLS: Synchronized Conversation & Composer */}
        <div className="col-span-12 lg:col-span-5 flex flex-col gap-5 lg:gap-gutter-lg lg:rounded-xl lg:bg-light-surface-container-low lg:border lg:border-light-outline-variant lg:p-gutter-lg h-full lg:h-auto">
          <div className="hidden lg:flex items-center justify-between gap-3 pb-3 border-b border-light-outline-variant">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-full bg-espresso text-champagne flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  auto_awesome
                </span>
              </span>
              <div>
                <h2 className="font-headline text-title-lg font-semibold text-espresso">
                  Personal Shopper
                </h2>
                <p className="font-label text-label-md text-light-on-surface-variant">
                  Synchronisé avec l&apos;atelier
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-ivory border border-light-outline-variant font-mono text-mono-sm text-espresso tabular-nums">
              {messages.length} éch.
            </span>
          </div>

          <div className="lg:max-h-[460px] lg:overflow-y-auto lg:pr-1">
            <ConversationThread
              id="workspace-thread"
              surface="light"
              messages={threadMessages}
              isGenerating={isGenerating}
              className="lg:gap-4"
            />
          </div>

          {/* Follow-up Suggestion Chips */}
          <div className="hidden lg:flex flex-col gap-2 pt-1">
            <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-wider">
              Affiner la proposition
            </span>
            <div className="flex flex-wrap gap-2">
              {QUICK_REPLIES.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleSend(item.replyText, item.action)}
                  className="px-3 py-1.5 rounded-full bg-ivory hover:bg-espresso text-espresso hover:text-ivory border border-light-outline-variant font-label text-label-md transition-colors duration-state-change cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Curated Ensemble Card */}
          <CuratedRecommendationCard
            className="lg:hidden"
            image={IMAGES.salonOperaWatch}
            imageAlt={mainWatch.name}
            badgeText={`${ensembleTotal} € · Ensemble complet`}
            title={`${mainWatch.name} & Écrin`}
            subtitle={`Gravure « ${monogram || 'R.M. · 1976'} » incluse`}
            ctaLabel={ensembleSaved ? 'Ensemble retenu au coffret' : 'Retenir cet ensemble'}
            onInspect={() => onInspectWatch?.(mainWatch.id)}
            onRetain={handleSaveEnsemble}
          />

          {/* Smoked-Espresso Glass Styling Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(draft);
            }}
            className="rounded-xl bg-espresso p-3 lg:p-3.5 flex flex-col gap-2.5 text-ivory mt-auto lg:mt-2"
          >
            <div className="flex items-center gap-2 lg:gap-2.5">
              <input
                id="workspace-input"
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Préciser votre recherche…"
                aria-label="Écrire au Personal Shopper"
                className="flex-1 bg-transparent border-none text-ivory placeholder-dark-outline font-body text-body-md focus:ring-0 focus:outline-none min-w-0"
              />
              <button
                type="submit"
                id="workspace-send"
                aria-label="Envoyer le message"
                className="w-9 h-9 rounded-full bg-champagne text-espresso hover:bg-ivory flex items-center justify-center shrink-0 transition-colors duration-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_upward
                </span>
              </button>
            </div>
            <div className="hidden lg:flex flex-wrap items-center gap-2 pt-2 border-t border-champagne/20">
              <span className="font-mono text-mono-sm text-dark-secondary">
                {guidedRec.title}
              </span>
              <span className="text-champagne" aria-hidden="true">
                ·
              </span>
              <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                Style : {budgetMode === '150' ? 'Essentiel ~150 €' : 'Sobre & mécanique'}
              </span>
            </div>
          </form>
        </div>

        {/* RIGHT 7 COLS: Live Curated Styling Board (Desktop) */}
        <div className="hidden lg:flex col-span-12 lg:col-span-7 flex-col gap-gutter-lg">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-widest">
                Composition Recommandée
              </span>
              <h2 className="font-headline text-headline-lg font-semibold text-espresso">
                {budgetMode === '150'
                  ? "L'accord 50 ans · Essentiel Bronze"
                  : `L'accord · ${mainWatch.name}`}
              </h2>
            </div>
            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
              {selectedCount} pièces sélectionnées
            </span>
          </div>

          <article className="group relative rounded-xl overflow-hidden bg-espresso min-h-72 flex flex-col justify-end">
            <AtelierImage
              src={IMAGES.salonOperaWatch}
              alt={mainWatch.name}
              showFallbackLabel={false}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/75 to-transparent" />
            <div className="relative p-gutter-xl max-w-md flex flex-col gap-2">
              <span className="font-label text-label-md text-dark-secondary uppercase tracking-widest">
                {mainWatch.kicker}
              </span>
              <h3 className="font-display text-display-md font-semibold text-ivory">
                {mainWatch.name}
              </h3>
              <p className="font-body text-body-md text-ivory/90 text-pretty">
                {mainWatch.description}
              </p>
              <div className="flex items-center gap-4 pt-2">
                <span className="font-mono text-mono-sm text-dark-secondary tabular-nums">
                  {mainWatch.price} €
                </span>
                <span className="px-3 py-1 rounded-full bg-ivory/15 text-ivory font-label text-label-md">
                  Inclus dans l&apos;accord
                </span>
              </div>
            </div>
          </article>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
            <article className="rounded-xl bg-light-surface-container-low border border-light-outline-variant overflow-hidden flex flex-col">
              <div className="relative aspect-[16/10] overflow-hidden bg-espresso">
                <AtelierImage
                  src={IMAGES.salonCoffret}
                  alt="Coffret Acajou et Chaîne Albert"
                  fallbackLabel="Chaîne Albert & Écrin Acajou"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-ivory/95 text-espresso font-label text-label-md">
                  Présentation
                </span>
              </div>
              <div className="p-gutter-md flex flex-col gap-1.5 flex-1 justify-between">
                <div>
                  <h3 className="font-headline text-title-lg font-semibold text-espresso">
                    Chaîne Albert &amp; Écrin Acajou
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Velours profond &amp; sceau de cire bordeaux
                  </p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant">
                  <span className="font-mono text-mono-sm text-espresso tabular-nums">
                    {chainIncluded ? '+ 35 €' : 'Offert en écrin'}
                  </span>
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    {chainIncluded ? 'Sélectionné' : 'Écrin seul'}
                  </span>
                </div>
              </div>
            </article>

            <article className="rounded-xl bg-light-surface-container-low border border-light-outline-variant overflow-hidden flex flex-col">
              <div className="relative aspect-[16/10] overflow-hidden bg-espresso">
                <AtelierImage
                  src={IMAGES.salonEngraving}
                  alt="Gravure pointe diamant à Paris"
                  showFallbackLabel={false}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/20 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                  <span
                    id="board-monogram"
                    className="font-display text-headline-md text-ivory italic"
                  >
                    {monogram || 'R.M. · 1976'}
                  </span>
                  <span className="font-mono text-mono-sm text-dark-secondary">48h</span>
                </div>
              </div>
              <div className="p-gutter-md flex flex-col gap-1.5 flex-1 justify-between">
                <div>
                  <h3 className="font-headline text-title-lg font-semibold text-espresso">
                    Gravure Pointe Diamant
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Réalisée dans notre atelier parisien
                  </p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant">
                  <span className="font-mono text-mono-sm text-espresso">Offert</span>
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    Dos du boîtier
                  </span>
                </div>
              </div>
            </article>
          </div>

          <div className="rounded-xl bg-ivory border border-light-outline-variant p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-lg overflow-hidden bg-espresso shrink-0">
                <AtelierImage
                  src={IMAGES.salonLighter}
                  alt="Briquet Héritage"
                  showFallbackLabel={false}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-wider">
                  Alternative suggérée
                </span>
                <h3 className="font-headline text-title-lg font-semibold text-espresso">
                  Briquet Guilloché Héritage
                </h3>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                  89 € · Laiton massif
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleToggleLighter}
              className={`px-4 py-2 rounded-full border font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                includeLighter
                  ? 'bg-espresso text-ivory border-espresso'
                  : 'bg-light-surface-container-low hover:bg-espresso text-espresso hover:text-ivory border-light-outline-variant'
              }`}
            >
              {includeLighter ? 'Ajouté · +89 €' : 'Ajouter au coffret'}
            </button>
          </div>

          <div
            id="selection-summary"
            className="rounded-xl bg-espresso text-ivory p-gutter-lg flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-label-md text-dark-secondary uppercase tracking-widest">
                Total de l&apos;ensemble sur-mesure
              </span>
              <div className="flex items-baseline gap-3">
                <span
                  id="ensemble-total"
                  className="font-display text-display-md font-semibold text-ivory tabular-nums"
                >
                  {ensembleTotal} €
                </span>
                <span className="font-body text-body-md text-ivory/85">
                  Gravure &amp; sceau de cire offerts
                </span>
              </div>
            </div>
            <button
              type="button"
              id="save-ensemble"
              onClick={handleSaveEnsemble}
              className="px-6 py-3 rounded-full bg-champagne text-espresso hover:bg-ivory font-label text-label-lg font-semibold transition-colors duration-state-change cursor-pointer"
            >
              {ensembleSaved ? 'Ensemble retenu au coffret' : 'Retenir cet ensemble'}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
