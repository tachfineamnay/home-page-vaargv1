'use client';

import { useState } from 'react';
import {
  CALIBRES,
  CATALOGUE_TILES,
  COFFRET_COMPOSER_OPTIONS,
  IMAGES,
  MONOGRAM_PRESETS,
  PRODUCT_FAMILIES,
  ProductFamily,
  STARTER_PROMPTS,
} from '../data/atelierCatalog';
import { BentoFeatureCard } from './commerce/BentoFeatureCard';
import { CalibreComparator } from './commerce/CalibreComparator';
import { CatalogFilterBar, CatalogSortOrder } from './commerce/CatalogFilterBar';
import { CoffretComposerCard } from './commerce/CoffretComposerCard';
import { EngravingStudio } from './commerce/EngravingStudio';
import { ProductGallery } from './commerce/ProductGallery';
import { ProductTileCard } from './commerce/ProductTileCard';
import {
  ConversationThread,
  ThreadMessageItem,
} from './conversational/ConversationThread';
import { CuratedRecommendationCard } from './conversational/CuratedRecommendationCard';
import { StickyShopperDock } from './conversational/StickyShopperDock';
import { CartProposalCard } from './agentic/CartProposalCard';
import { GuidedDiscoverySurface } from './agentic/GuidedDiscoverySurface';
import { NewsletterConsentCard } from './agentic/NewsletterConsentCard';
import { SearchDiscoveryBar } from './agentic/SearchDiscoveryBar';
import { UniverseEditorialCard } from './commerce/UniverseEditorialCard';
import { ConciergeSectionNav } from './concierge/ConciergeSectionNav';
import { MemoryLedgerCard } from './concierge/MemoryLedgerCard';
import { OrderTrackingTimeline } from './concierge/OrderTrackingTimeline';
import {
  computeGuidedRecommendations,
  DEFAULT_GUIDED_ANSWERS,
  GUIDED_DISCOVERY_STEPS,
  GuidedDiscoveryAnswers,
  searchAtelierCatalog,
  validateNewsletterSubmission,
} from '../utils/shopperEngine';
import {
  INITIAL_AI_MEMORIES,
  INITIAL_ORDERS,
  MemoryItem,
  removeMemoryItem,
  toggleMemoryActive,
  UNIVERSE_SHOWCASES,
  updateMemoryStatement,
} from '../utils/conciergeEngine';
import { AtelierImage } from './primitives/AtelierImage';
import { AtelierBadge } from './primitives/Badge';
import { Button } from './primitives/Button';
import { EditorialCard } from './primitives/Card';
import {
  AtelierChoiceControl,
  AtelierInput,
  AtelierSelect,
  AtelierTextarea,
} from './primitives/Input';
import { AtelierDialog, AtelierDrawer } from './primitives/Modal';
import {
  AtelierBreadcrumb,
  LiquidGlassShell,
  MaisonMark,
} from './primitives/Navigation';
import {
  AtelierEmptyState,
  AtelierErrorState,
  AtelierLoadingState,
  AtelierSuccessState,
  AtelierUnavailableState,
} from './primitives/States';
import { FilterTabGroup, ToggleChip } from './primitives/Tabs';
import { AtelierToast, ToastTone } from './primitives/Toast';
import {
  COLOR_TOKENS,
  DESIGN_SYSTEM_META,
  GLASS_EFFECT_TOKENS,
  MOTION_TOKENS,
  RADIUS_TOKENS,
  SIZING_TOKENS,
  SPACING_TOKENS,
  TYPOGRAPHY_TOKENS,
} from './tokens';

type ShowcaseSectionFilter =
  | 'all'
  | 'tokens'
  | 'primitives'
  | 'commerce'
  | 'conversational'
  | 'agentic'
  | 'concierge'
  | 'states'
  | 'responsive';

const SECTION_TABS: { id: ShowcaseSectionFilter; label: string }[] = [
  { id: 'all', label: 'Vue complète' },
  { id: 'tokens', label: 'Tokens' },
  { id: 'primitives', label: 'Primitives' },
  { id: 'commerce', label: 'Commerce' },
  { id: 'conversational', label: 'Conversationnel' },
  { id: 'agentic', label: 'Agentique & A2UI' },
  { id: 'concierge', label: 'Conciergerie & Univers' },
  { id: 'states', label: 'États' },
  { id: 'responsive', label: 'Responsive & A11y' },
];

export interface DesignSystemShowcaseProps {
  onBackToAtelier: () => void;
  onNotify?: (message: string) => void;
}

export function DesignSystemShowcase({
  onBackToAtelier,
  onNotify,
}: DesignSystemShowcaseProps) {
  const [activeSection, setActiveSection] = useState<ShowcaseSectionFilter>('all');

  // Token Playground State
  const [typeSample, setTypeSample] = useState("L'art de l'objet, pensé pour durer.");
  const [simulateScrolledGlass, setSimulateScrolledGlass] = useState(false);

  // Primitives Playground State
  const [buttonLoading, setButtonLoading] = useState(false);
  const [demoInput, setDemoInput] = useState('R.M. · 1976');
  const [showInputError, setShowInputError] = useState(false);
  const [demoNote, setDemoNote] = useState('Pour les 50 ans de mon père, sous cire bordeaux.');
  const [demoSelect, setDemoSelect] = useState('opera');
  const [demoChoiceChecked, setDemoChoiceChecked] = useState(true);
  const [demoToggleChip, setDemoToggleChip] = useState(true);
  const [demoTab, setDemoTab] = useState('horlogerie');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [previewToastTone, setPreviewToastTone] = useState<ToastTone>('success');

  // Commerce Playground State
  const [filterFamily, setFilterFamily] = useState<ProductFamily>('toutes');
  const [under120, setUnder120] = useState(false);
  const [engravingOnly, setEngravingOnly] = useState(false);
  const [filterQuery, setFilterQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<CatalogSortOrder>('atelier');
  const [selectedCalibre, setSelectedCalibre] = useState('opera');
  const [engravingMono, setEngravingMono] = useState('R.M. · 1976');
  const [engravingSaved, setEngravingSaved] = useState(false);
  const [bundleChecked, setBundleChecked] = useState<Record<string, boolean>>({
    watch: true,
    chain: true,
    case: false,
  });

  // Conversational Playground State
  const [isGeneratingReply, setIsGeneratingReply] = useState(false);
  const [demoMessages, setDemoMessages] = useState<ThreadMessageItem[]>([
    {
      id: 'ds-u1',
      role: 'user',
      kicker: 'Votre recherche',
      text: 'Un garde-temps mécanique sobre pour un collectionneur autour de 200 €.',
    },
    {
      id: 'ds-a1',
      role: 'assistant',
      kicker: 'Personal Shopper',
      text: "L'Opéra Squelette (189 €) accompagnée de sa chaîne Albert répond avec justesse à cette recherche.",
      chips: ['Calibre 47 mm', 'Gravure offerte', '48h Paris'],
      suggestedPieces: [
        {
          id: 'opera-squelette',
          name: 'Opéra Squelette',
          priceLabel: '189 €',
          onSelect: () => notify('Fiche Opéra Squelette sélectionnée'),
        },
      ],
    },
  ]);

  // States Playground
  const [activeStateTab, setActiveStateTab] = useState<
    'loading' | 'empty' | 'error' | 'unavailable' | 'success'
  >('loading');

  // Responsive Preview Mode
  const [viewportPreview, setViewportPreview] = useState<'mobile' | 'desktop'>('mobile');

  // Agentic & A2UI Playground State
  const [dsSearchQuery, setDsSearchQuery] = useState('Montre 50 ans');
  const [dsGuidedAnswers, setDsGuidedAnswers] = useState<GuidedDiscoveryAnswers>(
    DEFAULT_GUIDED_ANSWERS
  );
  const [dsProposalStatus, setDsProposalStatus] = useState<'pending' | 'confirmed' | 'dismissed'>(
    'pending'
  );
  const [dsConciergeTab, setDsConciergeTab] = useState('orders');
  const [dsMemories, setDsMemories] = useState<MemoryItem[]>(INITIAL_AI_MEMORIES.slice(0, 2));

  const dsSearchResult = searchAtelierCatalog(dsSearchQuery, CATALOGUE_TILES);
  const dsGuidedRec = computeGuidedRecommendations(dsGuidedAnswers, CATALOGUE_TILES);

  const notify = (msg: string) => {
    onNotify?.(msg);
  };

  const bundleTotal = COFFRET_COMPOSER_OPTIONS.reduce(
    (sum, opt) => (bundleChecked[opt.id] ? sum + opt.price : sum),
    0
  );

  const showSection = (id: Exclude<ShowcaseSectionFilter, 'all'>) =>
    activeSection === 'all' || activeSection === id;

  const handleSendDemoMessage = (text: string) => {
    setDemoMessages((prev) => [
      ...prev,
      { id: `ds-u-${Date.now()}`, role: 'user', kicker: 'Votre précision', text },
    ]);
    setIsGeneratingReply(true);
    window.setTimeout(() => {
      setIsGeneratingReply(false);
      setDemoMessages((prev) => [
        ...prev,
        {
          id: `ds-a-${Date.now() + 1}`,
          role: 'assistant',
          kicker: 'Personal Shopper',
          text: 'Sélection affinée avec gravure pointe diamant et écrin acajou scellé à Paris.',
        },
      ]);
    }, 650);
  };

  return (
    <main
      id="design-system-top"
      className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-gutter-xl pt-6 lg:pt-gutter-xl pb-24 flex flex-col gap-12 lg:gap-section"
    >
      {/* Editorial Header */}
      <section className="flex flex-col gap-6 border-b border-light-outline-variant pb-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums tracking-wider">
                {DESIGN_SYSTEM_META.coordinates}
              </span>
              <span className="h-px w-10 bg-champagne" aria-hidden="true" />
              <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-widest">
                v{DESIGN_SYSTEM_META.version} · Next.js Portable
              </span>
            </div>
            <h1 className="font-display text-[36px] leading-[42px] sm:text-display-lg font-bold text-espresso text-balance">
              Design System <em className="italic text-burgundy font-semibold">Quiet Luxury.</em>
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
              Spécification vivante des tokens, primitives, composants e-commerce, interfaces
              conversationnelles et états de la maison Roaring 20s Paris.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <AtelierBadge variant="sandstone" mono>
              React 19
            </AtelierBadge>
            <AtelierBadge variant="sandstone" mono>
              Tailwind CSS v4
            </AtelierBadge>
            <AtelierBadge variant="sandstone" mono>
              Next.js App Router
            </AtelierBadge>
            <Button variant="secondary" size="sm" onClick={onBackToAtelier}>
              Retour à l&apos;atelier
            </Button>
          </div>
        </div>

        <FilterTabGroup
          ariaLabel="Catégories du Design System"
          options={SECTION_TABS}
          activeId={activeSection}
          onSelect={setActiveSection}
        />
      </section>

      {/* 1. DESIGN TOKENS */}
      {showSection('tokens') && (
        <section aria-labelledby="ds-tokens-heading" className="flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-light-outline-variant pb-4">
            <div>
              <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
                01 · Fondations
              </span>
              <h2
                id="ds-tokens-heading"
                className="font-display text-display-md font-semibold text-espresso mt-1"
              >
                Design Tokens
              </h2>
            </div>
            <span className="font-mono text-mono-sm text-light-on-surface-variant">
              Cliquez sur une nuance pour copier son identifiant
            </span>
          </div>

          {/* Colors */}
          <div className="flex flex-col gap-4">
            <h3 className="font-headline text-headline-md text-espresso">
              Couleurs &amp; Contraste
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {COLOR_TOKENS.map((swatch) => (
                <button
                  key={swatch.token}
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(swatch.hex).catch(() => {});
                    notify(`Nuance ${swatch.name} (${swatch.hex}) copiée`);
                  }}
                  className="text-left rounded-xl bg-light-surface-container-low border border-light-outline-variant hover:border-champagne overflow-hidden transition-colors cursor-pointer"
                >
                  <div
                    className={`h-20 p-3 flex items-end justify-between border-b border-light-outline-variant/60 ${swatch.tailwindClass}`}
                  >
                    <span className="font-mono text-mono-sm uppercase">{swatch.hex}</span>
                    <span className="font-label text-label-md uppercase opacity-80">
                      {swatch.group}
                    </span>
                  </div>
                  <div className="p-3.5 flex flex-col gap-1">
                    <span className="font-headline text-title-md font-semibold text-espresso">
                      {swatch.name}
                    </span>
                    <span className="font-mono text-[11px] text-light-secondary">
                      {swatch.token}
                    </span>
                    <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
                      {swatch.role}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Typography */}
          <div className="flex flex-col gap-4 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="font-headline text-headline-md text-espresso">
                Échelle Typographique (Playfair · Voltaire · Spline Sans Mono)
              </h3>
              <div className="w-full sm:w-80">
                <AtelierInput
                  value={typeSample}
                  onChange={(e) => setTypeSample(e.target.value)}
                  aria-label="Texte d'aperçu typographique"
                  placeholder="Saisissez un texte d'essai…"
                />
              </div>
            </div>
            <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant divide-y divide-light-outline-variant">
              {TYPOGRAPHY_TOKENS.map((typo) => (
                <div
                  key={typo.token}
                  className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                >
                  <div className="min-w-52 shrink-0 flex flex-col gap-0.5">
                    <span className="font-headline text-title-md font-semibold text-espresso">
                      {typo.name}
                    </span>
                    <span className="font-mono text-mono-sm text-light-secondary">
                      {typo.fontFamily} · {typo.size}/{typo.lineHeight}
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      {typo.usage}
                    </span>
                  </div>
                  <p className={`${typo.sampleClass} text-espresso truncate lg:text-right`}>
                    {typeSample || "L'art de l'objet."}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Spacing, Sizing & Radii */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg pt-4">
            <EditorialCard surface="sandstone" padding="lg" className="flex flex-col gap-4">
              <h3 className="font-headline text-headline-md text-espresso">
                Espacements &amp; Gabarits
              </h3>
              <div className="flex flex-col gap-3">
                {SPACING_TOKENS.map((space) => (
                  <div key={space.token} className="flex items-center justify-between gap-3">
                    <div className="min-w-28">
                      <span className="font-label text-label-md text-espresso block">
                        {space.name}
                      </span>
                      <span className="font-mono text-mono-sm text-light-secondary">
                        {space.value}
                      </span>
                    </div>
                    <div className="flex-1 bg-ivory rounded-full p-1 border border-light-outline-variant">
                      <div
                        className="h-2.5 rounded-full bg-champagne"
                        style={{ width: `${Math.min(100, (space.px / 80) * 100)}%` }}
                      />
                    </div>
                    <span className="hidden sm:inline font-body text-body-md text-light-on-surface-variant w-44 text-right truncate">
                      {space.usage}
                    </span>
                  </div>
                ))}
              </div>
              <div className="pt-3 border-t border-light-outline-variant grid grid-cols-2 gap-2 font-mono text-mono-sm text-light-on-surface-variant">
                <span>Conteneur : {SIZING_TOKENS.containerMaxWidth}</span>
                <span>Header : {SIZING_TOKENS.headerHeightDesktop}</span>
                <span>Dock : {SIZING_TOKENS.shopperDockMaxWidth}</span>
                <span>Cibles tactiles : 32–44 px</span>
              </div>
            </EditorialCard>

            <EditorialCard surface="sandstone" padding="lg" className="flex flex-col gap-4">
              <h3 className="font-headline text-headline-md text-espresso">
                Rayons, Bordures &amp; Mouvement
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {RADIUS_TOKENS.map((r) => (
                  <div
                    key={r.token}
                    className={`bg-ivory border border-light-outline-variant p-3 flex flex-col gap-1 ${r.tailwindClass}`}
                  >
                    <span className="font-label text-label-md text-espresso">{r.name}</span>
                    <span className="font-mono text-mono-sm text-light-secondary">{r.value}</span>
                  </div>
                ))}
              </div>
              <div className="pt-3 border-t border-light-outline-variant flex flex-col gap-2">
                {MOTION_TOKENS.map((m) => (
                  <div
                    key={m.token}
                    className="flex flex-wrap items-center justify-between gap-2 text-body-md"
                  >
                    <span className="font-label text-label-md text-espresso">{m.name}</span>
                    <span className="font-mono text-mono-sm text-light-secondary">
                      {m.duration} · {m.easing}
                    </span>
                  </div>
                ))}
              </div>
            </EditorialCard>
          </div>

          {/* Glass Effects & Shadows */}
          <div className="flex flex-col gap-4 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-headline text-headline-md text-espresso">
                Effets Liquid Glass &amp; Clair-Obscur
              </h3>
              <ToggleChip
                pressed={simulateScrolledGlass}
                onClick={() => setSimulateScrolledGlass((prev) => !prev)}
              >
                {simulateScrolledGlass ? 'État : Défilement actif' : 'Simuler le défilement'}
              </ToggleChip>
            </div>
            <div className="relative rounded-xl overflow-hidden bg-espresso p-6 sm:p-8 flex flex-col gap-6">
              <div className="absolute inset-0 bg-gradient-to-br from-burgundy/40 via-espresso to-champagne/20 pointer-events-none" />
              <div className="relative flex flex-col gap-4">
                <LiquidGlassShell
                  sticky={false}
                  isScrolled={simulateScrolledGlass}
                  brandSlot={
                    <span className="flex items-center gap-2">
                      <MaisonMark />
                      <span className="font-display text-title-md text-espresso">ROARING 20s</span>
                    </span>
                  }
                  centerSlot={
                    <span className="hidden md:inline font-label text-label-md text-light-on-surface-variant">
                      Liquid Glass Navigation ({simulateScrolledGlass ? 'is-scrolled' : 'repos'})
                    </span>
                  }
                  trailingSlot={
                    <AtelierBadge variant="espresso" mono>
                      312 créations
                    </AtelierBadge>
                  }
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                  {GLASS_EFFECT_TOKENS.map((glass) => (
                    <div
                      key={glass.id}
                      className="rounded-xl bg-dark-surface-container border border-champagne/30 p-4 text-ivory flex flex-col gap-1.5"
                    >
                      <span className="font-headline text-title-md font-semibold text-dark-secondary">
                        {glass.name}
                      </span>
                      <span className="font-mono text-[11px] text-ivory/80">{glass.backdrop}</span>
                      <span className="font-body text-body-md text-ivory/75">{glass.usage}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2. REUSABLE PRIMITIVES */}
      {showSection('primitives') && (
        <section aria-labelledby="ds-primitives-heading" className="flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-light-outline-variant pb-4">
            <div>
              <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
                02 · Composants Atomiques
              </span>
              <h2
                id="ds-primitives-heading"
                className="font-display text-display-md font-semibold text-espresso mt-1"
              >
                Primitives Réutilisables
              </h2>
            </div>
            <span className="font-mono text-mono-sm text-light-on-surface-variant">
              Boutons, champs, cartes, modales, onglets &amp; notifications
            </span>
          </div>

          {/* Buttons */}
          <EditorialCard surface="sandstone" padding="lg" className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-headline text-headline-md text-espresso">Boutons &amp; Actions</h3>
              <ToggleChip
                pressed={buttonLoading}
                onClick={() => setButtonLoading((prev) => !prev)}
              >
                {buttonLoading ? 'Chargement actif' : 'Tester l’état de chargement'}
              </ToggleChip>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button
                variant="primary"
                size="lg"
                isLoading={buttonLoading}
                onClick={() => notify('Action principale exécutée')}
              >
                Primaire Espresso
              </Button>
              <Button variant="secondary" size="md" isLoading={buttonLoading}>
                Secondaire Ivoire
              </Button>
              <Button variant="sandstone" size="md">
                Sandstone Doux
              </Button>
              <Button variant="champagne" size="md">
                Champagne Doré
              </Button>
              <Button variant="burgundy" size="md">
                Cire Bordeaux
              </Button>
              <Button variant="ghost" size="md">
                Fantôme Éditorial
              </Button>
              <Button variant="primary" size="md" disabled>
                Désactivé
              </Button>
              <Button variant="icon-ivory" size="icon-lg" aria-label="Retenir">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  add
                </span>
              </Button>
              <Button variant="icon-outline" size="icon-md" aria-label="Fermer">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </Button>
            </div>
          </EditorialCard>

          {/* Inputs & Controls */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg">
            <EditorialCard surface="sandstone" padding="lg" className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-headline text-headline-md text-espresso">
                  Champs de saisie &amp; Validation
                </h3>
                <ToggleChip
                  tone="burgundy"
                  pressed={showInputError}
                  onClick={() => setShowInputError((prev) => !prev)}
                >
                  Simuler erreur
                </ToggleChip>
              </div>
              <AtelierInput
                label="Monogramme à graver"
                maxLength={16}
                showCharCount
                value={demoInput}
                onChange={(e) => setDemoInput(e.target.value)}
                error={
                  showInputError
                    ? 'Caractères non pris en charge par la pointe diamant.'
                    : undefined
                }
                hint="Gravure incluse et réalisée sous 48h à Paris."
              />
              <AtelierTextarea
                label="Mot manuscrit sur carte vergée"
                rows={2}
                value={demoNote}
                onChange={(e) => setDemoNote(e.target.value)}
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <AtelierSelect
                  label="Calibre :"
                  value={demoSelect}
                  onChange={(e) => setDemoSelect(e.target.value)}
                >
                  <option value="opera">Opéra Squelette · 189 €</option>
                  <option value="concorde">Concorde Savonnette · 219 €</option>
                  <option value="palais">Palais Royal Lépine · 149 €</option>
                </AtelierSelect>
                <div className="flex-1 min-w-52">
                  <AtelierChoiceControl
                    type="checkbox"
                    compact
                    checked={demoChoiceChecked}
                    onChange={setDemoChoiceChecked}
                    label="Chaîne Albert laiton doré"
                    trailingLabel="+ 35 €"
                  />
                </div>
              </div>
            </EditorialCard>

            {/* Badges, Tabs, Breadcrumbs, Dialog/Drawer/Toast triggers */}
            <EditorialCard surface="sandstone" padding="lg" className="flex flex-col gap-5">
              <h3 className="font-headline text-headline-md text-espresso">
                Badges, Onglets, Modales &amp; Notifications
              </h3>

              <div className="flex flex-wrap gap-2">
                <AtelierBadge variant="ivory">Écrin Prêt à Offrir</AtelierBadge>
                <AtelierBadge variant="sandstone" mono>
                  312 créations
                </AtelierBadge>
                <AtelierBadge variant="espresso">Série limitée</AtelierBadge>
                <AtelierBadge variant="burgundy">Édition épuisée</AtelierBadge>
                <AtelierBadge variant="success">Gravure prête</AtelierBadge>
                <AtelierBadge variant="error">Saisie invalide</AtelierBadge>
              </div>

              <div className="flex flex-col gap-2.5">
                <FilterTabGroup
                  ariaLabel="Exemple d'onglets"
                  options={[
                    { id: 'horlogerie', label: 'Horlogerie' },
                    { id: 'flamme', label: 'Flamme & Plume' },
                    { id: 'cadeaux', label: 'Cadeaux' },
                  ]}
                  activeId={demoTab}
                  onSelect={setDemoTab}
                />
                <div className="flex flex-wrap items-center gap-2">
                  <ToggleChip pressed={demoToggleChip} onClick={() => setDemoToggleChip((v) => !v)}>
                    Moins de 120 €
                  </ToggleChip>
                  <AtelierBreadcrumb
                    items={[
                      { label: 'Atelier', onClick: () => notify('Navigation : Atelier') },
                      { label: 'Horlogerie', onClick: () => notify('Navigation : Horlogerie') },
                      { label: 'Opéra Squelette' },
                    ]}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-light-outline-variant">
                <Button variant="primary" size="sm" onClick={() => setIsDialogOpen(true)}>
                  Ouvrir Dialog
                </Button>
                <Button variant="secondary" size="sm" onClick={() => setIsDrawerOpen(true)}>
                  Ouvrir Drawer
                </Button>
                <Button
                  variant="sandstone"
                  size="sm"
                  onClick={() => {
                    const tones: ToastTone[] = ['success', 'info', 'warning', 'error'];
                    const next = tones[(tones.indexOf(previewToastTone) + 1) % tones.length];
                    setPreviewToastTone(next);
                    notify(`Notification (${next}) déclenchée`);
                  }}
                >
                  Tester Toast ({previewToastTone})
                </Button>
              </div>

              <AtelierToast
                inlinePreview
                tone={previewToastTone}
                message={`Aperçu notification · Ton ${previewToastTone}`}
              />
            </EditorialCard>
          </div>
        </section>
      )}

      {/* 3. COMMERCE COMPONENTS */}
      {showSection('commerce') && (
        <section aria-labelledby="ds-commerce-heading" className="flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-light-outline-variant pb-4">
            <div>
              <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
                03 · Domaine Maison
              </span>
              <h2
                id="ds-commerce-heading"
                className="font-display text-display-md font-semibold text-espresso mt-1"
              >
                Composants Commerce
              </h2>
            </div>
            <span className="font-mono text-mono-sm text-light-on-surface-variant">
              Bento, tuiles, filtres, galerie, comparateur, gravure &amp; coffret
            </span>
          </div>

          {/* Bento + Product Tiles */}
          <div className="grid grid-cols-12 gap-gutter-lg items-stretch">
            <div className="col-span-12 lg:col-span-5 flex flex-col">
              <BentoFeatureCard
                variant="flagship"
                image={IMAGES.pocketWatch}
                alt="Montre à gousset Opéra Squelette"
                kicker="Pièce Signature · 114 Réf."
                title="Opéra Squelette"
                priceDisplay="189 € · Calibre apparent & chaîne Albert"
                retainAriaLabel="Retenir Opéra Squelette (aperçu)"
                onInspect={() => notify('Inspection Bento : Opéra Squelette')}
                onRetain={() => notify('Opéra Squelette retenue (aperçu)')}
              />
            </div>

            <div className="col-span-12 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
              <ProductTileCard
                image={CATALOGUE_TILES[3].image}
                alt={CATALOGUE_TILES[3].alt}
                kicker={CATALOGUE_TILES[3].kicker}
                name={CATALOGUE_TILES[3].name}
                subtitle={CATALOGUE_TILES[3].subtitle || ''}
                price={CATALOGUE_TILES[3].price}
                badgeText="Atelier Paris"
                onInspect={() => notify('Inspection : Briquet Héritage')}
                onRetain={() => notify('Briquet Héritage retenu')}
                onSelectForEngraving={() => notify('Prévisualisation gravure sur Briquet Héritage')}
              />
              <ProductTileCard
                image={CATALOGUE_TILES[1].image}
                alt={CATALOGUE_TILES[1].alt}
                kicker="Archive N° 12/12"
                name="Concorde Centenaire"
                subtitle="Édition numérotée épuisée — réédition sur liste"
                price={640}
                unavailable
                onInspect={() => notify('Pièce archivée indisponible')}
                onRetain={() => {}}
              />
            </div>
          </div>

          {/* Filter Bar */}
          <CatalogFilterBar
            families={PRODUCT_FAMILIES}
            activeFamily={filterFamily}
            onSelectFamily={setFilterFamily}
            under120Only={under120}
            onToggleUnder120={() => setUnder120((v) => !v)}
            engravingOnly={engravingOnly}
            onToggleEngraving={() => setEngravingOnly((v) => !v)}
            searchQuery={filterQuery}
            onSearchChange={setFilterQuery}
            sortOrder={sortOrder}
            onSortChange={setSortOrder}
          />

          {/* Product Gallery 1+2 */}
          <div className="grid grid-cols-12 gap-gutter-lg items-start">
            <div className="col-span-12 lg:col-span-7">
              <ProductGallery
                heroImage={IMAGES.pdpOperaWatch}
                heroAlt="Opéra Squelette"
                heroBadge="Calibre apparent · 47 mm"
                engravingImage={IMAGES.pdpEngravingBack}
                monogramPreview={engravingMono || 'R.M. · 1976'}
                coffretImage={IMAGES.pdpCoffretBox}
              />
            </div>
            <div className="col-span-12 lg:col-span-5">
              <CoffretComposerCard
                image={IMAGES.coffretPrestige}
                options={COFFRET_COMPOSER_OPTIONS}
                checkedMap={bundleChecked}
                onToggleOption={(id, checked) =>
                  setBundleChecked((prev) => ({ ...prev, [id]: checked }))
                }
                total={bundleTotal}
                totalId="ds-coffret-total"
                onValidate={() => notify(`Coffret composé (${bundleTotal} €) validé`)}
              />
            </div>
          </div>

          {/* Engraving Studio */}
          <EngravingStudio
            image={IMAGES.atelierEngraving}
            targetPiece="Opéra Squelette"
            monogram={engravingMono}
            onChangeMonogram={setEngravingMono}
            presets={MONOGRAM_PRESETS}
            isSaved={engravingSaved}
            inputId="ds-mono-input"
            headingId="ds-gravure-heading"
            liveMonogramId="ds-live-monogram"
            targetPieceId="ds-target-piece"
            onApply={() => {
              setEngravingSaved(true);
              notify(`Gravure « ${engravingMono || 'R.M.'} » appliquée`);
              window.setTimeout(() => setEngravingSaved(false), 1800);
            }}
          />

          {/* Calibre Comparator */}
          <CalibreComparator
            items={CALIBRES}
            selectedId={selectedCalibre}
            onSelect={(cal) => {
              setSelectedCalibre(cal.id);
              notify(`Calibre comparé : ${cal.name}`);
            }}
          />
        </section>
      )}

      {/* 4. CONVERSATIONAL & GENERATIVE UI */}
      {showSection('conversational') && (
        <section
          aria-labelledby="ds-conversational-heading"
          className="flex flex-col gap-gutter-xl"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-light-outline-variant pb-4">
            <div>
              <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
                04 · Intelligence d&apos;Atelier
              </span>
              <h2
                id="ds-conversational-heading"
                className="font-display text-display-md font-semibold text-espresso mt-1"
              >
                Conversationnel &amp; Génératif
              </h2>
            </div>
            <ToggleChip
              pressed={isGeneratingReply}
              onClick={() => setIsGeneratingReply((prev) => !prev)}
            >
              {isGeneratingReply ? 'Rédaction active' : 'Simuler rédaction IA'}
            </ToggleChip>
          </div>

          <div className="grid grid-cols-12 gap-gutter-lg items-start">
            <div className="col-span-12 lg:col-span-7 flex flex-col gap-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg">
              <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
                Fil de dialogue &amp; Dock Fumé
              </span>
              <ConversationThread
                surface="light"
                messages={demoMessages}
                isGenerating={isGeneratingReply}
              />
              <StickyShopperDock
                fixed={false}
                isScrolled={false}
                isWorkspaceOpen={false}
                onToggleWorkspace={() => notify('Workspace basculé')}
                onSendMessage={handleSendDemoMessage}
                starterPrompts={STARTER_PROMPTS}
              />
            </div>

            <div className="col-span-12 lg:col-span-5 flex flex-col gap-4">
              <CuratedRecommendationCard
                image={IMAGES.salonOperaWatch}
                imageAlt="Opéra Squelette et Écrin"
                badgeText="224 € · Ensemble complet"
                title="Opéra Squelette & Écrin"
                subtitle={`Gravure « ${engravingMono || 'R.M. · 1976'} » incluse`}
                ctaLabel="Retenir cet ensemble"
                onInspect={() => notify('Aperçu de la sélection recommandée')}
                onRetain={() => notify('Ensemble Salon Privé retenu')}
              />
            </div>
          </div>
        </section>
      )}

      {/* 5. STATES */}
      {showSection('states') && (
        <section aria-labelledby="ds-states-heading" className="flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-light-outline-variant pb-4">
            <div>
              <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
                05 · Résilience d&apos;Interface
              </span>
              <h2
                id="ds-states-heading"
                className="font-display text-display-md font-semibold text-espresso mt-1"
              >
                Chargement, Vide, Erreur, Indisponible &amp; Succès
              </h2>
            </div>
          </div>

          <FilterTabGroup
            ariaLabel="États d'interface"
            options={[
              { id: 'loading', label: 'Chargement' },
              { id: 'empty', label: 'État vide' },
              { id: 'error', label: 'Erreur' },
              { id: 'unavailable', label: 'Indisponible' },
              { id: 'success', label: 'Succès' },
            ]}
            activeId={activeStateTab}
            onSelect={setActiveStateTab}
          />

          {activeStateTab === 'loading' && (
            <AtelierLoadingState label="Contrôle des calibres disponibles rue Saint-Honoré…" />
          )}
          {activeStateTab === 'empty' && (
            <AtelierEmptyState
              title="Aucune création ne correspond à ces filtres"
              description="Élargissez votre budget ou réinitialisez la famille sélectionnée pour retrouver les pièces disponibles."
              actionLabel="Réinitialiser les filtres"
              onAction={() => notify('Filtres réinitialisés')}
            />
          )}
          {activeStateTab === 'error' && (
            <AtelierErrorState
              message="Impossible de vérifier le registre numéroté pour le moment. Aucun article de votre coffret n'a été perdu."
              onRetry={() => notify('Nouvelle tentative effectuée')}
            />
          )}
          {activeStateTab === 'unavailable' && (
            <AtelierUnavailableState
              title="Concorde Centenaire N° 12/12"
              description="Les douze exemplaires de cette série anniversaire ont été attribués. Inscrivez-vous pour la prochaine édition d'atelier."
              onAction={() => notify('Alerte de réédition enregistrée')}
            />
          )}
          {activeStateTab === 'success' && (
            <AtelierSuccessState
              eyebrow="Dossier R20-4820 · Coursier Paris 48h"
              title="Préparation en atelier engagée"
              description="Vos 2 créations (224 €) seront gravées au monogramme « R.M. · 1976 » à la pointe diamant et scellées sous écrin acajou."
              quote="Joyeux 50e anniversaire, avec toute notre admiration."
              actionLabel="Poursuivre la visite"
              onAction={() => notify('Retour à la visite')}
            />
          )}
        </section>
      )}

      {/* 6. RESPONSIVE & ACCESSIBILITY */}
      {showSection('responsive') && (
        <section aria-labelledby="ds-responsive-heading" className="flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-light-outline-variant pb-4">
            <div>
              <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
                06 · Architecture Adaptative
              </span>
              <h2
                id="ds-responsive-heading"
                className="font-display text-display-md font-semibold text-espresso mt-1"
              >
                Responsive &amp; Accessibilité
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <ToggleChip
                pressed={viewportPreview === 'mobile'}
                onClick={() => setViewportPreview('mobile')}
              >
                Mobile · 390 px
              </ToggleChip>
              <ToggleChip
                pressed={viewportPreview === 'desktop'}
                onClick={() => setViewportPreview('desktop')}
              >
                Desktop · 12 col
              </ToggleChip>
            </div>
          </div>

          <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-6 flex flex-col gap-5">
            <div
              className={`mx-auto transition-all duration-surface-enter ${
                viewportPreview === 'mobile'
                  ? 'max-w-[390px] w-full rounded-xl bg-ivory border border-light-outline-variant p-4 shadow-lg'
                  : 'w-full'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-label text-label-md text-espresso uppercase tracking-wider">
                  {viewportPreview === 'mobile'
                    ? 'Grille Mobile 2 colonnes (sans troncature)'
                    : 'Grille Desktop asymétrique 12 colonnes'}
                </span>
                <span className="font-mono text-mono-sm text-light-secondary">
                  {viewportPreview === 'mobile' ? '390 px' : '1152 px'}
                </span>
              </div>
              <div
                className={`grid gap-3.5 ${
                  viewportPreview === 'mobile' ? 'grid-cols-2' : 'grid-cols-4'
                }`}
              >
                {CATALOGUE_TILES.slice(0, 4).map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl bg-espresso text-ivory p-3 flex flex-col justify-end min-h-32"
                  >
                    <span className="font-label text-[11px] text-dark-secondary uppercase">
                      {item.kicker}
                    </span>
                    <span className="font-headline text-title-md font-semibold">{item.name}</span>
                    <span className="font-mono text-[12px] text-ivory/85 tabular-nums">
                      {item.price} €
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-light-outline-variant">
              <div className="flex flex-col gap-1">
                <span className="font-headline text-title-md font-semibold text-espresso">
                  Contraste &amp; Typographie
                </span>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Ratio Espresso (#1C1917) sur Ivoire (#FAF7F2) supérieur à 14:1, chiffres
                  tabulaires systématiques (`tabular-nums`).
                </p>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-headline text-title-md font-semibold text-espresso">
                  Clavier &amp; Sémantique ARIA
                </span>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Contrôles natifs, `role=&quot;dialog&quot;`, fermeture par touche Échap,
                  `aria-pressed` et annonces `aria-live=&quot;polite&quot;`.
                </p>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-headline text-title-md font-semibold text-espresso">
                  Mouvement Réduit
                </span>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Respect global de `prefers-reduced-motion: reduce` ramenant transitions et
                  défilements à 0.01ms.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 7. AGENTIC & A2UI SURFACES */}
      {showSection('agentic') && (
        <section aria-labelledby="ds-agentic-heading" className="flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-light-outline-variant pb-4">
            <div>
              <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
                07 · Architecture A2UI / AG-UI
              </span>
              <h2
                id="ds-agentic-heading"
                className="font-display text-display-md font-semibold text-espresso mt-1"
              >
                Surfaces Agentiques &amp; Consentement
              </h2>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setDsProposalStatus('pending')}
            >
              Réinitialiser la proposition
            </Button>
          </div>

          <SearchDiscoveryBar
            query={dsSearchQuery}
            onChangeQuery={setDsSearchQuery}
            quickQueries={['Montre 50 ans', 'Briquet sous 120 €', 'Flasque mariage']}
            intentBadges={dsSearchResult.intentBadges}
            matches={dsSearchResult.matches.map((p) => ({
              id: p.id,
              name: p.name,
              kicker: p.kicker,
              priceDisplay: p.priceDisplay,
              engravable: p.engravable,
            }))}
            onInspectPiece={(id) => notify(`Aperçu recherche : ${id}`)}
            onRetainPiece={(id) => notify(`Ajout depuis recherche : ${id}`)}
            onAskShopper={(q) => notify(`Transmission Shopper : ${q}`)}
            onReset={() => setDsSearchQuery('')}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            <div className="lg:col-span-7">
              <GuidedDiscoverySurface
                steps={GUIDED_DISCOVERY_STEPS}
                answers={dsGuidedAnswers}
                onSelectAnswer={(stepId, optId) =>
                  setDsGuidedAnswers((prev) => ({
                    ...prev,
                    [stepId]: optId,
                  }))
                }
                recommendationTitle={dsGuidedRec.title}
                recommendationRationale={dsGuidedRec.rationale}
                recommendedPieces={dsGuidedRec.recommendedPieces.map((p) => ({
                  id: p.id,
                  name: p.name,
                  kicker: p.kicker,
                  priceDisplay: p.priceDisplay,
                }))}
                onInspectPiece={(id) => notify(`Pièce guidée : ${id}`)}
                onRetainPiece={(id) => notify(`Retenue guidée : ${id}`)}
                onOpenShopperWithSummary={() => notify('Accord guidé synchronisé')}
              />
            </div>

            <div className="lg:col-span-5">
              <CartProposalCard
                proposalId="ds-demo-proposal"
                title="Proposition · Opéra & Chaîne Albert"
                subtitle="Validation explicite requise avant ajout au coffret"
                status={dsProposalStatus}
                items={[
                  {
                    id: 'opera-squelette',
                    name: 'Opéra Squelette',
                    price: 189,
                    monogram: 'R.M. · 1976',
                    detail: 'Calibre apparent 47 mm',
                  },
                  {
                    id: 'chain',
                    name: 'Chaîne Albert laiton doré',
                    price: 35,
                    detail: 'Fermoir T d’époque',
                  },
                ]}
                onConfirm={() => {
                  setDsProposalStatus('confirmed');
                  notify('Proposition A2UI confirmée');
                }}
                onDismiss={() => {
                  setDsProposalStatus('dismissed');
                  notify('Proposition A2UI écartée');
                }}
                onEditEngraving={() => notify('Ouverture éditeur gravure')}
              />
            </div>
          </div>

          <NewsletterConsentCard
            onSubscribe={(email, prefs) => validateNewsletterSubmission(email, prefs)}
            onNotify={notify}
          />
        </section>
      )}

      {/* 8. CONCIERGERIE PRIVÉE & UNIVERS */}
      {showSection('concierge') && (
        <section aria-labelledby="ds-concierge-heading" className="flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-light-outline-variant pb-4">
            <div>
              <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
                08 · Espace Membre &amp; Exploration
              </span>
              <h2
                id="ds-concierge-heading"
                className="font-display text-display-md font-semibold text-espresso mt-1"
              >
                Conciergerie &amp; Cartes d&apos;Univers
              </h2>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setDsMemories(INITIAL_AI_MEMORIES.slice(0, 2))}
            >
              Réinitialiser la mémoire démo
            </Button>
          </div>

          <ConciergeSectionNav
            options={[
              { id: 'overview', label: 'Aperçu', icon: 'verified_user' },
              { id: 'orders', label: 'Commandes', icon: 'inventory_2', count: 2 },
              { id: 'preferences', label: 'Mémoire IA', icon: 'auto_awesome', count: dsMemories.length },
              { id: 'support', label: 'Assistance', icon: 'support_agent', count: 2 },
            ]}
            activeId={dsConciergeTab}
            onSelect={(id) => {
              setDsConciergeTab(id);
              notify(`Onglet conciergerie : ${id}`);
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            <div className="lg:col-span-6">
              <OrderTrackingTimeline
                orderNumber={INITIAL_ORDERS[0].orderNumber}
                statusLabel={INITIAL_ORDERS[0].statusLabel}
                stages={INITIAL_ORDERS[0].timeline}
                certificateCode={INITIAL_ORDERS[0].certificateCode}
              />
            </div>

            <div className="lg:col-span-6 flex flex-col gap-3">
              {dsMemories.map((mem) => (
                <MemoryLedgerCard
                  key={mem.id}
                  {...mem}
                  onUpdateStatement={(id, next) =>
                    setDsMemories((prev) => updateMemoryStatement(prev, id, next))
                  }
                  onToggleActive={(id) => setDsMemories((prev) => toggleMemoryActive(prev, id))}
                  onDelete={(id) => setDsMemories((prev) => removeMemoryItem(prev, id))}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {UNIVERSE_SHOWCASES.slice(0, 2).map((u) => (
              <UniverseEditorialCard
                key={u.id}
                title={u.title}
                subtitle={u.subtitle}
                refCountLabel={u.refCountLabel}
                priceSpan={u.priceSpan}
                editorialStory={u.editorialStory}
                craftNote={u.craftNote}
                image={u.image}
                onExplore={() => notify(`Exploration univers : ${u.title}`)}
                onCompare={() => notify(`Comparaison : ${u.title}`)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Interactive Demo Dialog */}
      <AtelierDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        ariaLabel="Aperçu de modale Design System"
      >
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 min-h-56 bg-espresso">
            <AtelierImage
              src={IMAGES.pocketWatch}
              alt="Opéra Squelette"
              fallbackLabel="Opéra Squelette"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:col-span-7 p-6 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-2">
              <AtelierBadge variant="sandstone">AtelierDialog Primitive</AtelierBadge>
              <h3 className="font-display text-headline-lg font-semibold text-espresso">
                Opéra Squelette
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Dialogue modal avec fond flouté, fermeture par clic extérieur ou touche Échap et
                focus visible.
              </p>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="secondary" size="sm" onClick={() => setIsDialogOpen(false)}>
                Fermer
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setIsDialogOpen(false);
                  notify('Action confirmée depuis AtelierDialog');
                }}
              >
                Retenir
              </Button>
            </div>
          </div>
        </div>
      </AtelierDialog>

      {/* Interactive Demo Drawer */}
      <AtelierDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        ariaLabel="Aperçu de tiroir Design System"
        eyebrow="AtelierDrawer Primitive"
        title="Tiroir Latéral"
        footer={
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={() => {
              setIsDrawerOpen(false);
              notify('Action confirmée depuis AtelierDrawer');
            }}
          >
            Valider la sélection
          </Button>
        }
      >
        <p className="font-body text-body-md text-light-on-surface-variant">
          Ce tiroir réutilisable encapsule l&apos;en-tête éditorial, le défilement interne et le pied
          sandstone fixe utilisé pour le Coffret Roaring 20s.
        </p>
        <AtelierChoiceControl
          type="checkbox"
          checked={demoChoiceChecked}
          onChange={setDemoChoiceChecked}
          label="Écrin acajou & sceau de cire"
          trailingLabel="Offert"
        />
      </AtelierDrawer>
    </main>
  );
}
