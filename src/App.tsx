import { useEffect, useMemo, useRef, useState } from 'react';
import { AtelierImage } from './components/AtelierImage';
import { CatalogueTilesSection } from './components/CatalogueTilesSection';
import { CoffretDrawer } from './components/CoffretDrawer';
import { AppPage, LiquidHeader } from './components/LiquidHeader';
import { PieceDetailModal } from './components/PieceDetailModal';
import { SalonPrive } from './components/SalonPrive';
import { SalonPrivePage } from './components/SalonPrivePage';
import { CoffreArchivesPage } from './components/CoffreArchivesPage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { CoffretCheckoutPage } from './components/CoffretCheckoutPage';
import { CatalogueExplorerPage } from './components/CatalogueExplorerPage';
import { ComparatorStudioPage } from './components/ComparatorStudioPage';
import { ConciergeSignInPage } from './components/ConciergeSignInPage';
import { ConciergePortalPage, ConciergeTab } from './components/ConciergePortalPage';
import {
  AgentSurfaceItem,
  AgentSurfaceRenderer,
  AtelierBadge,
  AtelierToast,
  BentoFeatureCard,
  CalibreComparator,
  CoffretComposerCard,
  ComparatorColumn,
  ComposerOptionItem,
  EngravingStudio,
  GuidedDiscoverySurface,
  NewsletterConsentCard,
  SearchDiscoveryBar,
} from './design-system';
import { DesignSystemShowcase } from './design-system/DesignSystemShowcase';
import {
  ALL_PIECES,
  AtelierPiece,
  BagItem,
  BENTO_PIECES,
  CALIBRES,
  COFFRET_COMPOSER_OPTIONS,
  EXHIBIT_PIECES,
  IMAGES,
  LENS_OPTIONS,
  LensCategory,
  MONOGRAM_PRESETS,
  OCCASIONS,
  OccasionOption,
  ProductFamily,
} from './data/atelierCatalog';
import {
  buildAgenticTurn,
  computeGuidedRecommendations,
  DEFAULT_GUIDED_ANSWERS,
  ENGRAVING_PLACEMENTS,
  ENGRAVING_STYLES,
  EngravingPlacementId,
  EngravingStyleId,
  getCompatibleAccessoriesForPiece,
  GUIDED_DISCOVERY_STEPS,
  GuidedDiscoveryAnswers,
  searchAtelierCatalog,
  SynchronizedThreadEntry,
  validateNewsletterSubmission,
} from './utils/shopperEngine';
import {
  createOrderRecordFromCheckout,
  CustomerOrder,
  CustomerPreferences,
  DEMO_MEMBER_PROFILE,
  INITIAL_ADDRESSES,
  INITIAL_AI_MEMORIES,
  INITIAL_CUSTOMER_PREFERENCES,
  INITIAL_ORDERS,
  INITIAL_PRIVACY_STATE,
  INITIAL_SUPPORT_CASES,
  MemberProfile,
  MemoryItem,
  PrivacyState,
  removeMemoryItem,
  SavedAddress,
  SupportCase,
  toggleMemoryActive,
  updateMemoryStatement,
  upsertMemoryItem,
} from './utils/conciergeEngine';

const INITIAL_BAG_ITEMS: BagItem[] = [
  {
    id: 'opera-squelette',
    name: 'Opéra Squelette',
    price: 189,
    quantity: 1,
    monogram: 'R.M. · 1976',
    detail: 'Calibre apparent · 47 mm',
  },
  {
    id: 'chaine-albert',
    name: 'Chaîne Albert laiton doré',
    price: 35,
    quantity: 1,
    detail: 'Fermoir T d’époque',
  },
];

const INITIAL_MESSAGES: SynchronizedThreadEntry[] = [
  {
    id: 'welcome',
    role: 'assistant',
    kicker: 'Personal Shopper',
    text: "Bonjour. Décrivez la personne, l'occasion ou votre budget : je compose votre sélection et vous accompagne jusqu'à la gravure.",
    chips: ['312 créations', 'Pointe diamant offerte', 'Démonstration simulée'],
  },
];

const QUICK_DISCOVERY_QUERIES = [
  'Montre 50 ans gravée',
  'Briquet sous 120 €',
  'Flasque mariage',
  'Stylo plume Paris',
];

const CROSS_UNIVERSE_COMPARATOR: ComparatorColumn[] = [
  {
    id: 'opera-squelette',
    name: 'Opéra Squelette',
    pieceName: 'Opéra Squelette',
    movement: 'Mécanique manuel · Laiton',
    diameter: '47 mm · 12 mm',
    priceDisplay: '189 €',
    reserve: '42 h de marche',
    engraving: 'Dos plein · 3 styles',
  },
  {
    id: 'briquet-heritage',
    name: 'Briquet Héritage',
    pieceName: 'Briquet Héritage',
    movement: 'Pierre · Laiton guilloché',
    diameter: '62 × 37 mm',
    priceDisplay: '89 €',
    reserve: 'Réservoir rechargeable',
    engraving: 'Tranche ou flanc',
  },
  {
    id: 'flasque-saint-germain',
    name: 'Flasque St-Germain',
    pieceName: 'Flasque Saint-Germain',
    movement: 'Acier brossé & cuir sellier',
    diameter: '170 ml · 115 mm',
    priceDisplay: '95 €',
    reserve: 'Bouchon captif étanche',
    engraving: 'Cartouche laiton',
  },
];

export default function App() {
  const [activePage, setActivePage] = useState<AppPage>('atelier');
  const [activeLens, setActiveLens] = useState<LensCategory>('all');
  const [activeFamily, setActiveFamily] = useState<ProductFamily>('toutes');
  const [activeCollection, setActiveCollection] = useState<string>('Toutes');
  const [activeOccasionId, setActiveOccasionId] = useState<string | null>(null);
  const [contextBadge, setContextBadge] = useState<string>('312 créations');
  const [isScrolled, setIsScrolled] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [guidedAnswers, setGuidedAnswers] = useState<GuidedDiscoveryAnswers>(
    DEFAULT_GUIDED_ANSWERS
  );
  const [hasInteractedWithGuide, setHasInteractedWithGuide] = useState(false);

  const [bagItems, setBagItems] = useState<BagItem[]>(INITIAL_BAG_ITEMS);
  const [isBagOpen, setIsBagOpen] = useState(false);

  const [targetPiece, setTargetPiece] = useState<string>('Opéra Squelette');
  const [monogram, setMonogram] = useState<string>('R.M. · 1976');
  const [engravingStyle, setEngravingStyle] = useState<EngravingStyleId>('classique');
  const [engravingPlacement, setEngravingPlacement] = useState<EngravingPlacementId>('dos');
  const [engravingSaved, setEngravingSaved] = useState(false);

  const [coffretChecked, setCoffretChecked] = useState<Record<string, boolean>>({
    watch: true,
    chain: true,
    case: false,
  });

  const [comparatorMode, setComparatorMode] = useState<'calibres' | 'pieces'>('calibres');
  const [selectedCalibreId, setSelectedCalibreId] = useState<string>('opera');
  const [selectedPieceCompareId, setSelectedPieceCompareId] = useState<string>('opera-squelette');
  const [inspectedPiece, setInspectedPiece] = useState<AtelierPiece | null>(null);
  const [detailPieceId, setDetailPieceId] = useState<string>('opera-squelette');

  const [isWorkspaceOpen, setIsWorkspaceOpen] = useState(false);
  const [messages, setMessages] = useState<SynchronizedThreadEntry[]>(INITIAL_MESSAGES);
  const [storefrontSurfaces, setStorefrontSurfaces] = useState<AgentSurfaceItem[]>([]);
  const composerInputRef = useRef<HTMLInputElement | null>(null);

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [memberProfile, setMemberProfile] = useState<MemberProfile>(DEMO_MEMBER_PROFILE);
  const [conciergeTab, setConciergeTab] = useState<ConciergeTab>('overview');
  const [orders, setOrders] = useState<CustomerOrder[]>(INITIAL_ORDERS);
  const [addresses, setAddresses] = useState<SavedAddress[]>(INITIAL_ADDRESSES);
  const [customerPrefs, setCustomerPrefs] = useState<CustomerPreferences>(
    INITIAL_CUSTOMER_PREFERENCES
  );
  const [aiMemories, setAiMemories] = useState<MemoryItem[]>(INITIAL_AI_MEMORIES);
  const [privacyState, setPrivacyState] = useState<PrivacyState>(INITIAL_PRIVACY_STATE);
  const [supportCases, setSupportCases] = useState<SupportCase[]>(INITIAL_SUPPORT_CASES);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const searchSummary = useMemo(
    () => searchAtelierCatalog(searchQuery, ALL_PIECES),
    [searchQuery]
  );

  const guidedRecommendation = useMemo(
    () => computeGuidedRecommendations(guidedAnswers, ALL_PIECES),
    [guidedAnswers]
  );

  const recommendedIdsSet = useMemo(
    () => new Set(guidedRecommendation.recommendedPieces.map((p) => p.id)),
    [guidedRecommendation]
  );

  const engravablePieceNames = useMemo(
    () => ALL_PIECES.filter((p) => p.engravable).map((p) => p.bagLabel),
    []
  );

  const activeComposerPiece = useMemo(
    () =>
      ALL_PIECES.find((p) => p.bagLabel === targetPiece || p.name === targetPiece) ||
      BENTO_PIECES[0],
    [targetPiece]
  );

  const dynamicComposerOptions: ComposerOptionItem[] = useMemo(() => {
    if (activeComposerPiece.id === 'opera-squelette') {
      return COFFRET_COMPOSER_OPTIONS.map((opt) => ({
        id: opt.id,
        label: opt.label,
        price: opt.price,
        detail:
          opt.id === 'watch'
            ? 'Calibre apparent · 47 mm'
            : opt.id === 'chain'
            ? 'Fermoir T d’époque · compatible gousset'
            : 'Acajou verni & ruban champagne',
      }));
    }
    const compat = getCompatibleAccessoriesForPiece(activeComposerPiece).slice(0, 2);
    return [
      {
        id: 'main',
        label: activeComposerPiece.bagLabel,
        price: activeComposerPiece.price,
        detail: activeComposerPiece.subtitle || activeComposerPiece.kicker,
      },
      ...compat.map((acc) => ({
        id: acc.id,
        label: acc.label,
        price: acc.price,
        detail: acc.detail,
      })),
    ];
  }, [activeComposerPiece]);

  const coffretTotal = dynamicComposerOptions.reduce(
    (sum, opt) => (coffretChecked[opt.id] ? sum + opt.price : sum),
    0
  );

  const handleSelectComposerPiece = (pieceName: string) => {
    setTargetPiece(pieceName);
    const matched =
      ALL_PIECES.find((p) => p.bagLabel === pieceName || p.name === pieceName) ||
      BENTO_PIECES[0];
    if (matched.id === 'opera-squelette') {
      setCoffretChecked({ watch: true, chain: true, case: false });
    } else {
      const compat = getCompatibleAccessoriesForPiece(matched).slice(0, 2);
      const next: Record<string, boolean> = { main: true };
      compat.forEach((acc, idx) => {
        next[acc.id] = idx === 0;
      });
      setCoffretChecked(next);
    }
  };

  const handleNavigatePage = (page: AppPage, anchorId?: string) => {
    setActivePage(page);
    setIsWorkspaceOpen(false);
    window.setTimeout(() => {
      if (anchorId && page === 'atelier') {
        document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 40);
  };

  const handleOpenPieceDetail = (piece: AtelierPiece) => {
    setDetailPieceId(piece.id);
    handleSelectComposerPiece(piece.bagLabel);
    setContextBadge(piece.bagLabel);
    handleNavigatePage('produit-detail');
  };

  const handleSelectLens = (lens: LensCategory) => {
    setActivePage('atelier');
    setActiveLens(lens);
    setActiveOccasionId(null);
    if (lens === 'horlogerie') setActiveFamily('montres');
    else if (lens === 'flamme') setActiveFamily('fumeurs');
    else if (lens === 'cadeaux') setActiveFamily('coffrets');
    else setActiveFamily('toutes');

    const found = LENS_OPTIONS.find((l) => l.id === lens);
    if (found) {
      setContextBadge(found.countLabel);
    }
  };

  const addBagEntry = (entry: Omit<BagItem, 'quantity'>, notice?: string) => {
    setBagItems((prev) => {
      const existing = prev.find((item) => item.id === entry.id && item.monogram === entry.monogram);
      if (existing) {
        return prev.map((item) =>
          item.id === entry.id && item.monogram === entry.monogram
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...entry, quantity: 1 }];
    });
    if (notice) {
      setToastMessage(notice);
    }
  };

  const handleRetainPiece = (piece: AtelierPiece) => {
    handleSelectComposerPiece(piece.bagLabel);
    setContextBadge(piece.bagLabel);
    addBagEntry(
      {
        id: piece.id,
        name: piece.bagLabel,
        price: piece.price,
        monogram: piece.engravable ? monogram || 'R.M.' : undefined,
        detail: piece.subtitle || piece.kicker,
      },
      `${piece.bagLabel} retenue dans le coffret`
    );
  };

  const handleApplyEngraving = () => {
    const cleanMono = monogram.trim() || 'R.M.';
    const styleLabel =
      ENGRAVING_STYLES.find((s) => s.id === engravingStyle)?.label || 'Classique Italique';
    const placementLabel =
      ENGRAVING_PLACEMENTS.find((p) => p.id === engravingPlacement)?.label || 'Dos du boîtier';
    const fullMonoSpec = `${cleanMono} (${styleLabel} · ${placementLabel})`;

    setBagItems((prev) => {
      const targetIndex = prev.findIndex(
        (item) => item.name === targetPiece || item.id === activeComposerPiece.id
      );
      if (targetIndex >= 0) {
        return prev.map((item, idx) =>
          idx === targetIndex ? { ...item, monogram: fullMonoSpec } : item
        );
      }
      return [
        ...prev,
        {
          id: activeComposerPiece.id,
          name: activeComposerPiece.bagLabel,
          price: activeComposerPiece.price,
          quantity: 1,
          monogram: fullMonoSpec,
          detail: activeComposerPiece.kicker,
        },
      ];
    });
    setEngravingSaved(true);
    setToastMessage(`Gravure « ${cleanMono} » (${styleLabel}) appliquée sur ${targetPiece}`);
    window.setTimeout(() => setEngravingSaved(false), 1800);
  };

  const handleValidateCoffret = () => {
    const selectedOptions = dynamicComposerOptions.filter((opt) => coffretChecked[opt.id]);
    if (selectedOptions.length === 0) {
      setToastMessage('Sélectionnez au moins un élément pour composer votre coffret');
      return;
    }
    const labelSummary = selectedOptions.map((o) => o.label).join(' + ');
    addBagEntry(
      {
        id: `coffret-${activeComposerPiece.id}-${selectedOptions.map((o) => o.id).join('-')}`,
        name: `Coffret ${activeComposerPiece.bagLabel}`,
        price: coffretTotal,
        monogram: monogram.trim() || 'R.M.',
        detail: labelSummary,
      },
      `Coffret composé (${coffretTotal} €) ajouté`
    );
    setIsBagOpen(true);
  };

  const updateProposalStatus = (proposalId: string, nextStatus: 'confirmed' | 'dismissed') => {
    const mapSurface = (surface: AgentSurfaceItem): AgentSurfaceItem =>
      surface.type === 'cart_proposal' && surface.proposal.id === proposalId
        ? {
            ...surface,
            proposal: { ...surface.proposal, status: nextStatus },
          }
        : surface;

    setMessages((prev) =>
      prev.map((msg) =>
        msg.surfaces ? { ...msg, surfaces: msg.surfaces.map(mapSurface) } : msg
      )
    );
    setStorefrontSurfaces((prev) => prev.map(mapSurface));
  };

  const handleConfirmProposal = (proposalId: string) => {
    let targetProposalItems: { id: string; name: string; price: number; monogram?: string; detail?: string }[] | null = null;
    let proposalTitle = 'Sélection Salon Privé';

    for (const msg of messages) {
      for (const s of msg.surfaces || []) {
        if (s.type === 'cart_proposal' && s.proposal.id === proposalId) {
          targetProposalItems = s.proposal.items;
          proposalTitle = s.proposal.title;
        }
      }
    }
    if (!targetProposalItems) {
      for (const s of storefrontSurfaces) {
        if (s.type === 'cart_proposal' && s.proposal.id === proposalId) {
          targetProposalItems = s.proposal.items;
          proposalTitle = s.proposal.title;
        }
      }
    }

    if (targetProposalItems) {
      targetProposalItems.forEach((item) => {
        addBagEntry({
          id: item.id,
          name: item.name,
          price: item.price,
          monogram: item.monogram,
          detail: item.detail,
        });
      });
      updateProposalStatus(proposalId, 'confirmed');
      setToastMessage(`${proposalTitle} confirmée et ajoutée à votre coffret`);
    }
  };

  const handleDismissProposal = (proposalId: string) => {
    updateProposalStatus(proposalId, 'dismissed');
    setToastMessage('Proposition écartée — la sélection reste ajustable');
  };

  const handleSelectOccasion = (occasion: OccasionOption) => {
    setActiveOccasionId(occasion.id);
    setActiveLens('all');
    setContextBadge(occasion.badgeText);

    if (occasion.id === '50-ans') setActiveCollection('50 ans');
    else if (occasion.id === 'mariage') setActiveCollection('Mariage');
    else if (occasion.id === 'collection') setActiveCollection('Collection');
    else if (occasion.id === 'sous-120') setActiveCollection('Sous 120 €');

    const turn = buildAgenticTurn(occasion.promptSummary, monogram);
    setIsWorkspaceOpen(true);
    setStorefrontSurfaces([
      {
        type: 'curated_bento',
        title: `Accord ${occasion.label}`,
        pieceIds: occasion.recommendedPieceIds,
      },
      ...turn.surfaces,
    ]);
    setMessages((prev) => [
      ...prev,
      {
        id: `user-occ-${Date.now()}`,
        role: 'user',
        kicker: 'Occasion sélectionnée',
        text: occasion.promptSummary,
      },
      {
        id: `assistant-occ-${Date.now() + 1}`,
        role: 'assistant',
        kicker: 'Personal Shopper',
        text: `Voici notre sélection « ${occasion.label} » prête à être gravée à la pointe diamant et présentée sous écrin scellé.`,
        chips: turn.chips,
        suggestedPieceIds: occasion.recommendedPieceIds,
        surfaces: turn.surfaces,
      },
    ]);
  };

  const handleSendShopperMessage = (text: string, openDrawer = true) => {
    const clean = text.trim();
    if (!clean) return;
    const reply = buildAgenticTurn(clean, monogram);
    if (
      openDrawer &&
      (activePage === 'atelier' ||
        activePage === 'catalogue' ||
        activePage === 'comparatif' ||
        activePage === 'produit-detail' ||
        activePage === 'concierge')
    ) {
      setIsWorkspaceOpen(true);
    }
    if (reply.suggestedLens) {
      setActiveLens(reply.suggestedLens);
    }
    if (reply.suggestedMonogram) {
      setMonogram(reply.suggestedMonogram);
    }
    if (reply.surfaces.length > 0) {
      setStorefrontSurfaces(reply.surfaces);
    }

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', kicker: 'Votre recherche', text: clean },
      {
        id: `a-${Date.now() + 1}`,
        role: 'assistant',
        kicker: 'Personal Shopper',
        text: reply.assistantText,
        chips: reply.chips,
        suggestedPieceIds: reply.suggestedPieceIds,
        surfaces: reply.surfaces,
      },
    ]);
  };

  const handleSelectGuidedAnswer = (
    stepId: keyof GuidedDiscoveryAnswers,
    optionId: string
  ) => {
    const nextAnswers = {
      ...guidedAnswers,
      [stepId]: optionId,
    } as GuidedDiscoveryAnswers;
    setGuidedAnswers(nextAnswers);
    setHasInteractedWithGuide(true);

    const rec = computeGuidedRecommendations(nextAnswers, ALL_PIECES);
    setActiveLens(rec.recommendedLens);
    setContextBadge(rec.title);

    if (nextAnswers.occasion === '50-ans') setActiveCollection('50 ans');
    else if (nextAnswers.occasion === 'mariage') setActiveCollection('Mariage');
    else if (nextAnswers.occasion === 'collection') setActiveCollection('Collection');
    else setActiveCollection('Toutes');

    setStorefrontSurfaces([
      {
        type: 'curated_bento',
        title: `${rec.title} · Composition Adaptive`,
        pieceIds: rec.recommendedPieces.map((p) => p.id),
      },
    ]);
  };

  const handleSyncGuidedToShopper = () => {
    const rec = guidedRecommendation;
    const prompt = `Recommandation guidée (${rec.title}) : ${rec.recommendedPieces
      .map((p) => p.name)
      .join(', ')}`;
    handleSendShopperMessage(prompt, true);
  };

  const handleSelectForEngraving = (piece: AtelierPiece) => {
    handleSelectComposerPiece(piece.bagLabel);
    setContextBadge(piece.bagLabel);
    if (activePage !== 'atelier') {
      handleNavigatePage('atelier', 'atelier-gravure');
    } else {
      document.getElementById('atelier-gravure')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isTileVisible = (lenses: Exclude<LensCategory, 'all'>[]) =>
    activeLens === 'all' || lenses.includes(activeLens);

  const flagshipPiece = BENTO_PIECES[0];
  const lighterPiece = BENTO_PIECES[1];
  const penPiece = BENTO_PIECES[2];
  const flaskPiece = BENTO_PIECES[3];
  const accessoriesPiece = BENTO_PIECES[4];

  const coffretExhibitPiece = EXHIBIT_PIECES[0];
  const palaisRoyalPiece = EXHIBIT_PIECES[1];
  const sealExhibitPiece = EXHIBIT_PIECES[2];

  const showArtDoffrir = activeLens === 'all' || activeLens === 'cadeaux';

  const comparatorItems = comparatorMode === 'calibres' ? CALIBRES : CROSS_UNIVERSE_COMPARATOR;
  const activeComparatorId =
    comparatorMode === 'calibres' ? selectedCalibreId : selectedPieceCompareId;

  const showPersistentShopperDock =
    activePage === 'atelier' ||
    activePage === 'catalogue' ||
    activePage === 'comparatif' ||
    activePage === 'produit-detail' ||
    activePage === 'concierge';

  const handleOpenAccount = () => {
    handleNavigatePage(isAuthenticated ? 'concierge' : 'connexion');
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory relative">
      <LiquidHeader
        activePage={activePage}
        onNavigatePage={handleNavigatePage}
        activeLens={activeLens}
        onSelectLens={handleSelectLens}
        contextBadge={contextBadge}
        bagCount={bagCount}
        isScrolled={isScrolled}
        isAuthenticated={isAuthenticated}
        memberBadgeLabel="H. de Montfort"
        onOpenAccount={handleOpenAccount}
        onOpenBag={() => setIsBagOpen(true)}
      />

      {/* Mobile / Tablet Lens & Page Bar */}
      {activePage !== 'salon-prive' && (
        <div className="lg:hidden max-w-6xl w-full mx-auto px-4 sm:px-gutter-xl pt-4 flex items-center gap-2 overflow-x-auto">
          {activePage === 'atelier' ? (
            <>
              {LENS_OPTIONS.map((option) => {
                const isActive = activeLens === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSelectLens(option.id)}
                    className={`px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-espresso text-ivory'
                        : 'bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
              <button
                type="button"
                aria-pressed={false}
                onClick={() => handleNavigatePage('catalogue')}
                className="px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors cursor-pointer bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant"
              >
                Catalogue
              </button>
              <button
                type="button"
                aria-pressed={false}
                onClick={() => handleNavigatePage('comparatif')}
                className="px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors cursor-pointer bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant"
              >
                Comparatif
              </button>
              <button
                type="button"
                aria-pressed={false}
                onClick={() => handleNavigatePage('coffre-archives')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors cursor-pointer bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant"
              >
                <span className="material-symbols-outlined text-body-md text-champagne" aria-hidden="true">
                  verified
                </span>
                <span>Coffre d&apos;Archives</span>
              </button>
              <button
                type="button"
                aria-pressed={false}
                onClick={() => handleNavigatePage('design-system')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors cursor-pointer bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant"
              >
                <span className="material-symbols-outlined text-body-md text-champagne" aria-hidden="true">
                  palette
                </span>
                <span>Design System</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => handleNavigatePage('atelier', 'atelier-top')}
                className="px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors cursor-pointer bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant"
              >
                Tout l&apos;atelier
              </button>
              <button
                type="button"
                aria-pressed={activePage === 'catalogue'}
                onClick={() => handleNavigatePage('catalogue')}
                className={`px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activePage === 'catalogue'
                    ? 'bg-espresso text-ivory'
                    : 'bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant'
                }`}
              >
                Catalogue
              </button>
              <button
                type="button"
                aria-pressed={activePage === 'comparatif'}
                onClick={() => handleNavigatePage('comparatif')}
                className={`px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activePage === 'comparatif'
                    ? 'bg-espresso text-ivory'
                    : 'bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant'
                }`}
              >
                Comparatif
              </button>
              {activePage === 'design-system' && (
                <button
                  type="button"
                  aria-pressed
                  onClick={() => handleNavigatePage('design-system')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors cursor-pointer bg-espresso text-ivory"
                >
                  <span className="material-symbols-outlined text-body-md text-champagne" aria-hidden="true">
                    palette
                  </span>
                  <span>Design System</span>
                </button>
              )}
              <button
                type="button"
                aria-pressed={false}
                onClick={() => handleNavigatePage('salon-prive')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors cursor-pointer bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant"
              >
                <span className="material-symbols-outlined text-body-md text-champagne" aria-hidden="true">
                  auto_awesome
                </span>
                <span>Salon Privé</span>
              </button>
              <button
                type="button"
                aria-pressed={activePage === 'coffre-archives'}
                onClick={() => handleNavigatePage('coffre-archives')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activePage === 'coffre-archives'
                    ? 'bg-espresso text-ivory'
                    : 'bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant'
                }`}
              >
                <span className="material-symbols-outlined text-body-md text-champagne" aria-hidden="true">
                  verified
                </span>
                <span>Coffre d&apos;Archives</span>
              </button>
              {activePage !== 'design-system' && (
                <button
                  type="button"
                  aria-pressed={false}
                  onClick={() => handleNavigatePage('design-system')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors cursor-pointer bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant"
                >
                  <span className="material-symbols-outlined text-body-md text-champagne" aria-hidden="true">
                    palette
                  </span>
                  <span>Design System</span>
                </button>
              )}
            </>
          )}
        </div>
      )}

      {activePage === 'salon-prive' ? (
        <SalonPrivePage
          messages={messages}
          onSendMessage={(text) => handleSendShopperMessage(text, false)}
          monogram={monogram}
          onChangeMonogram={setMonogram}
          guidedAnswers={guidedAnswers}
          onSelectGuidedAnswer={handleSelectGuidedAnswer}
          selectedCalibreId={selectedCalibreId}
          onSelectCalibre={(id) => setSelectedCalibreId(id)}
          onConfirmProposal={handleConfirmProposal}
          onDismissProposal={handleDismissProposal}
          onAddEnsembleToBag={(entries, notice) => {
            entries.forEach((entry) => addBagEntry(entry));
            setToastMessage(notice);
          }}
          onInspectWatch={(pieceId) => {
            const found = ALL_PIECES.find((p) => p.id === pieceId);
            if (found) handleOpenPieceDetail(found);
          }}
          onRetainPiece={handleRetainPiece}
          onJumpToEngraving={() => handleNavigatePage('atelier', 'atelier-gravure')}
          onBackToAtelier={() => handleNavigatePage('atelier', 'atelier-top')}
        />
      ) : activePage === 'catalogue' ? (
        <CatalogueExplorerPage
          activeFamily={activeFamily}
          onSelectFamily={setActiveFamily}
          activeCollection={activeCollection}
          onSelectCollection={setActiveCollection}
          searchQuery={searchQuery}
          onChangeSearchQuery={setSearchQuery}
          guidedAnswers={guidedAnswers}
          onInspectPiece={(piece) => setInspectedPiece(piece)}
          onOpenPieceDetail={handleOpenPieceDetail}
          onRetainPiece={handleRetainPiece}
          onSelectForEngraving={handleSelectForEngraving}
          onAskShopper={(q) => handleSendShopperMessage(q, true)}
          onOpenComparator={() => handleNavigatePage('comparatif')}
          onOpenSalonPrive={() => handleNavigatePage('salon-prive')}
          onBackToAtelier={() => handleNavigatePage('atelier', 'atelier-top')}
          onNotify={(msg) => setToastMessage(msg)}
        />
      ) : activePage === 'comparatif' ? (
        <ComparatorStudioPage
          crossUniverseColumns={CROSS_UNIVERSE_COMPARATOR}
          selectedCalibreId={selectedCalibreId}
          onSelectCalibre={(id) => setSelectedCalibreId(id)}
          targetPieceName={targetPiece}
          onSelectTargetPiece={handleSelectComposerPiece}
          monogram={monogram}
          onChangeMonogram={setMonogram}
          engravingStyle={engravingStyle}
          onChangeEngravingStyle={setEngravingStyle}
          engravingPlacement={engravingPlacement}
          onChangeEngravingPlacement={setEngravingPlacement}
          engravingSaved={engravingSaved}
          onApplyEngraving={handleApplyEngraving}
          coffretChecked={coffretChecked}
          onToggleCoffretOption={(id, checked) =>
            setCoffretChecked((prev) => ({ ...prev, [id]: checked }))
          }
          onValidateCoffret={handleValidateCoffret}
          onInspectPiece={(piece) => handleOpenPieceDetail(piece)}
          onRetainPiece={handleRetainPiece}
          onOpenSalonPrive={() => handleNavigatePage('salon-prive')}
          onBackToAtelier={() => handleNavigatePage('atelier', 'atelier-top')}
          onNotify={(msg) => setToastMessage(msg)}
        />
      ) : activePage === 'connexion' ? (
        <ConciergeSignInPage
          onAuthenticated={(signedEmail) => {
            setMemberProfile((prev) => ({ ...prev, email: signedEmail }));
            setIsAuthenticated(true);
            setConciergeTab('overview');
            handleNavigatePage('concierge');
            setToastMessage('Bienvenue dans votre conciergerie Saint-Honoré');
          }}
          onBackToAtelier={() => handleNavigatePage('atelier', 'atelier-top')}
          onNotify={(msg) => setToastMessage(msg)}
        />
      ) : activePage === 'concierge' ? (
        <ConciergePortalPage
          activeTab={conciergeTab}
          onSelectTab={setConciergeTab}
          profile={memberProfile}
          orders={orders}
          addresses={addresses}
          onAddAddress={(addr) => {
            const created: SavedAddress = {
              ...addr,
              id: `addr-${Date.now()}`,
            };
            setAddresses((prev) => [...prev, created]);
          }}
          onSetPrimaryAddress={(id) => {
            setAddresses((prev) =>
              prev.map((a) => ({ ...a, isPrimary: a.id === id }))
            );
            setToastMessage('Lieu de remise principal mis à jour');
          }}
          onRemoveAddress={(id) => {
            setAddresses((prev) => prev.filter((a) => a.id !== id));
            setToastMessage('Adresse retirée de votre carnet');
          }}
          onRestoreDemoAddresses={() => {
            setAddresses(INITIAL_ADDRESSES);
            setToastMessage('Adresses de démonstration restaurées');
          }}
          preferences={customerPrefs}
          onSavePreferences={(next) => {
            setCustomerPrefs(next);
            setMonogram(next.defaultMonogram);
            setEngravingStyle(next.engravingStyle);
            setEngravingPlacement(next.engravingPlacement);
            setToastMessage('Préférences synchronisées avec l’Atelier Sur-Mesure');
          }}
          memories={aiMemories}
          onAddMemory={(category, statement) =>
            setAiMemories((prev) => upsertMemoryItem(prev, category, statement))
          }
          onUpdateMemory={(id, nextStatement) => {
            setAiMemories((prev) => updateMemoryStatement(prev, id, nextStatement));
            setToastMessage('Repère du Personal Shopper corrigé');
          }}
          onToggleMemory={(id) =>
            setAiMemories((prev) => toggleMemoryActive(prev, id))
          }
          onDeleteMemory={(id) => {
            setAiMemories((prev) => removeMemoryItem(prev, id));
            setToastMessage('Repère effacé de la mémoire');
          }}
          onClearMemories={() => {
            setAiMemories([]);
            setToastMessage('Mémoire du Personal Shopper effacée');
          }}
          privacyState={privacyState}
          onUpdatePrivacy={setPrivacyState}
          supportCases={supportCases}
          onCreateSupportCase={(subject, body, orderRef) => {
            const newCase: SupportCase = {
              id: `case-${Date.now()}`,
              reference: `CONC-${Math.floor(700 + Math.random() * 290)}`,
              subject,
              orderRef,
              status: 'en-cours',
              statusLabel: 'Transmis à Paris',
              updatedAt: 'À l’instant',
              priorityLabel: 'Conciergerie Paris',
              messages: [
                {
                  id: `msg-${Date.now()}`,
                  author: 'Vous',
                  timestamp: 'À l’instant',
                  body,
                },
                {
                  id: `msg-${Date.now() + 1}`,
                  author: 'Conciergerie Paris',
                  timestamp: 'Réception confirmée',
                  body: 'Votre message a bien été reçu par notre concierge rue Saint-Honoré. Réponse personnalisée sous 2h ouvrées.',
                },
              ],
            };
            setSupportCases((prev) => [newCase, ...prev]);
          }}
          onReplySupportCase={(caseId, body) => {
            setSupportCases((prev) =>
              prev.map((sc) =>
                sc.id === caseId
                  ? {
                      ...sc,
                      updatedAt: 'À l’instant',
                      messages: [
                        ...sc.messages,
                        {
                          id: `reply-${Date.now()}`,
                          author: 'Vous',
                          timestamp: 'À l’instant',
                          body,
                        },
                      ],
                    }
                  : sc
              )
            );
            setToastMessage('Réponse ajoutée au dossier d’assistance');
          }}
          shopperMessages={messages}
          onOpenSalonPrive={() => handleNavigatePage('salon-prive')}
          onOpenCatalogue={() => handleNavigatePage('catalogue')}
          onBackToAtelier={() => handleNavigatePage('atelier', 'atelier-top')}
          onSignOut={() => {
            setIsAuthenticated(false);
            handleNavigatePage('connexion');
            setToastMessage('Session membre déconnectée');
          }}
          onNotify={(msg) => setToastMessage(msg)}
        />
      ) : activePage === 'coffre-archives' ? (
        <CoffreArchivesPage
          monogram={monogram}
          onReserveArchive={(entry, notice) => addBagEntry(entry, notice)}
          onOpenSalonPrive={() => handleNavigatePage('salon-prive')}
        />
      ) : activePage === 'produit-detail' ? (
        <ProductDetailPage
          key={detailPieceId}
          piece={ALL_PIECES.find((p) => p.id === detailPieceId) || BENTO_PIECES[0]}
          monogram={monogram}
          onChangeMonogram={setMonogram}
          engravingStyle={engravingStyle}
          onChangeEngravingStyle={setEngravingStyle}
          engravingPlacement={engravingPlacement}
          onChangeEngravingPlacement={setEngravingPlacement}
          onAddConfiguredToBag={(entries, notice) => {
            entries.forEach((entry) => addBagEntry(entry));
            setToastMessage(notice);
          }}
          onNavigateBackToAtelier={(lens) => {
            if (lens) {
              handleSelectLens(lens);
            }
            handleNavigatePage('atelier', 'atelier-top');
          }}
          onOpenSalonPrive={() => handleNavigatePage('salon-prive')}
        />
      ) : activePage === 'mon-coffret' ? (
        <CoffretCheckoutPage
          items={bagItems}
          activeMonogram={monogram}
          onUpdateQty={(id, delta) => {
            setBagItems((prev) =>
              prev
                .map((item) =>
                  item.id === id ? { ...item, quantity: item.quantity + delta } : item
                )
                .filter((item) => item.quantity > 0)
            );
          }}
          onRemoveItem={(id) => {
            setBagItems((prev) => prev.filter((item) => item.id !== id));
          }}
          onConfirmOrder={({ orderNumber, total, deliveryMode }) => {
            const newOrder = createOrderRecordFromCheckout({
              orderNumber,
              total,
              deliveryMode,
              items: bagItems,
              activeMonogram: monogram,
              addressSummary: addresses.find((a) => a.isPrimary)
                ? `${addresses.find((a) => a.isPrimary)?.line1}, ${addresses.find((a) => a.isPrimary)?.postalCode} ${addresses.find((a) => a.isPrimary)?.city}`
                : undefined,
            });
            setOrders((prev) => [newOrder, ...prev]);
            setBagItems([]);
            setToastMessage(`Dossier ${orderNumber} enregistré (${total} €)`);
          }}
          onBackToAtelier={() => handleNavigatePage('atelier', 'atelier-top')}
        />
      ) : activePage === 'design-system' ? (
        <DesignSystemShowcase
          onBackToAtelier={() => handleNavigatePage('atelier', 'atelier-top')}
          onNotify={(msg) => setToastMessage(msg)}
        />
      ) : (
        <>
          {/* SUNLIT ALABASTER EDITORIAL GALLERY */}
          <main
            id="atelier-top"
            className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-gutter-xl pt-6 lg:pt-gutter-xl pb-28 lg:pb-40 flex flex-col gap-8 lg:gap-section"
          >
            {/* STAGE 1: DÉCOUVERTE GLOBALE — Airy Parisian Editorial Opening + Adaptive Museum Bento */}
            <section
              aria-label="Exposition de l'atelier"
              className="grid grid-cols-12 gap-4 sm:gap-gutter-lg items-stretch"
            >
              {/* Row 1 Left (6 Cols): Borderless Sunlit Ivory Editorial Manifesto */}
              <div className="col-span-12 lg:col-span-6 py-2 sm:py-gutter-lg pr-0 lg:pr-gutter-xl flex flex-col justify-between gap-6 sm:gap-8 border-b border-light-outline-variant lg:border-b-0">
                <div className="flex flex-col gap-4 sm:gap-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums tracking-wider">
                      48.8698° N · RUE SAINT-HONORÉ
                    </span>
                    <span className="h-px w-12 bg-champagne" aria-hidden="true" />
                    <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-widest">
                      Maison Fondée à Paris
                    </span>
                  </div>
                  <h1 className="font-display text-[36px] leading-[42px] sm:text-display-lg font-bold text-espresso text-balance">
                    L&apos;art de l&apos;objet, pensé pour{' '}
                    <em className="italic text-burgundy font-semibold">durer.</em>
                  </h1>
                  <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-lg">
                    Plus de 300 montres à gousset, briquets guillochés, plumes et flasques gravées à la
                    pointe diamant. Flânez librement ou confiez votre recherche à notre Personal
                    Shopper.
                  </p>
                </div>

                {/* Restrained Quiet Luxury Actions & Discreet Index */}
                <div className="flex flex-col gap-4 sm:gap-5 pt-5 sm:pt-6 border-t border-light-outline-variant">
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href="#pieces-exhibit"
                      className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-espresso text-ivory font-label text-label-lg hover:bg-light-secondary transition-colors duration-state-change whitespace-nowrap"
                    >
                      <span>Parcourir l&apos;exposition</span>
                      <span
                        className="material-symbols-outlined text-title-md text-champagne"
                        aria-hidden="true"
                      >
                        arrow_downward
                      </span>
                    </a>
                    <button
                      type="button"
                      id="focus-shopper"
                      onClick={() => {
                        setIsWorkspaceOpen(true);
                        window.setTimeout(() => composerInputRef.current?.focus(), 60);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-light-surface-container-low text-espresso border border-light-outline-variant hover:border-champagne font-label text-label-lg transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                    >
                      <span
                        className="material-symbols-outlined text-title-md text-champagne"
                        aria-hidden="true"
                      >
                        auto_awesome
                      </span>
                      <span>Conseil privé</span>
                    </button>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-light-on-surface-variant">
                    <a
                      href="#exploration-bento"
                      onClick={() => handleSelectLens('horlogerie')}
                      className="font-label text-label-md hover:text-espresso transition-colors whitespace-nowrap"
                    >
                      01 · Horlogerie
                    </a>
                    <a
                      href="#exploration-bento"
                      onClick={() => handleSelectLens('flamme')}
                      className="font-label text-label-md hover:text-espresso transition-colors whitespace-nowrap"
                    >
                      02 · Flamme &amp; Plume
                    </a>
                    <a
                      href="#atelier-gravure"
                      className="font-label text-label-md hover:text-espresso transition-colors whitespace-nowrap"
                    >
                      03 · Gravure Paris
                    </a>
                    <button
                      type="button"
                      onClick={() => handleNavigatePage('catalogue')}
                      className="font-label text-label-md hover:text-espresso transition-colors whitespace-nowrap cursor-pointer"
                    >
                      04 · Catalogue Univers
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavigatePage('comparatif')}
                      className="font-label text-label-md hover:text-espresso transition-colors whitespace-nowrap cursor-pointer"
                    >
                      05 · Comparatif
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenPieceDetail(BENTO_PIECES[0])}
                      className="font-label text-label-md hover:text-espresso transition-colors whitespace-nowrap cursor-pointer"
                    >
                      06 · Fiche Opéra
                    </button>
                    <button
                      type="button"
                      onClick={handleOpenAccount}
                      className="font-label text-label-md hover:text-espresso transition-colors whitespace-nowrap cursor-pointer"
                    >
                      07 · Espace Privé
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavigatePage('design-system')}
                      className="font-label text-label-md hover:text-espresso transition-colors whitespace-nowrap cursor-pointer"
                    >
                      08 · Design System
                    </button>
                  </div>
                </div>
              </div>

              {/* Row 1 Right (6 Cols): Sculptural Flagship Piece (Opéra Squelette) */}
              {isTileVisible(flagshipPiece.lenses) && (
                <BentoFeatureCard
                  variant="flagship"
                  image={flagshipPiece.image}
                  alt={flagshipPiece.alt}
                  kicker={
                    hasInteractedWithGuide && recommendedIdsSet.has(flagshipPiece.id)
                      ? `Recommandé · ${flagshipPiece.kicker}`
                      : flagshipPiece.kicker
                  }
                  title={flagshipPiece.name}
                  priceDisplay={flagshipPiece.priceDisplay}
                  retainAriaLabel={`Retenir ${flagshipPiece.name}`}
                  onInspect={() => setInspectedPiece(flagshipPiece)}
                  onRetain={() => handleRetainPiece(flagshipPiece)}
                  className={`col-span-12 lg:col-span-6 ${
                    hasInteractedWithGuide && recommendedIdsSet.has(flagshipPiece.id)
                      ? 'ring-2 ring-champagne/70'
                      : ''
                  }`}
                />
              )}

              {/* Row 2 (12 Cols): Asymmetric 3-Column Museum Rhythm */}
              {showArtDoffrir && (
                <div
                  id="exploration-bento"
                  className="col-span-12 lg:col-span-4 rounded-xl bg-light-surface-container-low p-gutter-lg flex flex-col justify-between gap-5 border border-light-outline-variant"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-widest">
                        Art d&apos;Offrir
                      </span>
                      <h2 className="font-headline text-headline-lg font-semibold text-espresso mt-1">
                        Offrir selon l&apos;instant
                      </h2>
                    </div>
                    <span
                      className="material-symbols-outlined text-headline-md text-champagne"
                      aria-hidden="true"
                    >
                      redeem
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Choisissez une attention : la sélection et les recommandations du Shopper
                    s&apos;ajustent en douceur parmi nos 312 créations.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {OCCASIONS.map((occasion) => {
                      const isSelected = activeOccasionId === occasion.id;
                      return (
                        <button
                          key={occasion.id}
                          type="button"
                          onClick={() => handleSelectOccasion(occasion)}
                          className={`px-3.5 py-1.5 rounded-full border font-label text-label-md transition-colors duration-state-change cursor-pointer whitespace-nowrap ${
                            isSelected
                              ? 'bg-espresso text-ivory border-espresso'
                              : 'bg-ivory hover:bg-espresso text-espresso hover:text-ivory border-light-outline-variant'
                          }`}
                        >
                          {occasion.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Col 2 (4 Cols): Stacked Flamme & Écriture */}
              {(isTileVisible(lighterPiece.lenses) || isTileVisible(penPiece.lenses)) && (
                <div className="col-span-6 lg:col-span-4 flex flex-col gap-3.5 sm:gap-gutter-lg">
                  {isTileVisible(lighterPiece.lenses) && (
                    <BentoFeatureCard
                      variant="compact"
                      image={lighterPiece.image}
                      alt={lighterPiece.alt}
                      kicker={
                        hasInteractedWithGuide && recommendedIdsSet.has(lighterPiece.id)
                          ? `Recommandé · ${lighterPiece.kicker}`
                          : lighterPiece.kicker
                      }
                      title={lighterPiece.name}
                      priceDisplay={lighterPiece.priceDisplay}
                      retainAriaLabel={`Retenir ${lighterPiece.name}`}
                      onInspect={() => setInspectedPiece(lighterPiece)}
                      onRetain={() => handleRetainPiece(lighterPiece)}
                      className={
                        hasInteractedWithGuide && recommendedIdsSet.has(lighterPiece.id)
                          ? 'ring-2 ring-champagne/70'
                          : undefined
                      }
                    />
                  )}

                  {isTileVisible(penPiece.lenses) && (
                    <BentoFeatureCard
                      variant="compact"
                      image={penPiece.image}
                      alt={penPiece.alt}
                      kicker={
                        hasInteractedWithGuide && recommendedIdsSet.has(penPiece.id)
                          ? `Recommandé · ${penPiece.kicker}`
                          : penPiece.kicker
                      }
                      title={penPiece.name}
                      priceDisplay={penPiece.priceDisplay}
                      retainAriaLabel={`Retenir ${penPiece.bagLabel}`}
                      onInspect={() => setInspectedPiece(penPiece)}
                      onRetain={() => handleRetainPiece(penPiece)}
                      className={
                        hasInteractedWithGuide && recommendedIdsSet.has(penPiece.id)
                          ? 'ring-2 ring-champagne/70'
                          : undefined
                      }
                    />
                  )}
                </div>
              )}

              {/* Col 3 (4 Cols): Stacked Voyage & Accessoires */}
              {(isTileVisible(flaskPiece.lenses) || isTileVisible(accessoriesPiece.lenses)) && (
                <div className="col-span-6 lg:col-span-4 flex flex-col gap-3.5 sm:gap-gutter-lg">
                  {isTileVisible(flaskPiece.lenses) && (
                    <BentoFeatureCard
                      variant="compact"
                      image={flaskPiece.image}
                      alt={flaskPiece.alt}
                      kicker={
                        hasInteractedWithGuide && recommendedIdsSet.has(flaskPiece.id)
                          ? `Recommandé · ${flaskPiece.kicker}`
                          : flaskPiece.kicker
                      }
                      title={flaskPiece.name}
                      priceDisplay={flaskPiece.priceDisplay}
                      retainAriaLabel={`Retenir ${flaskPiece.name}`}
                      onInspect={() => setInspectedPiece(flaskPiece)}
                      onRetain={() => handleRetainPiece(flaskPiece)}
                      className={
                        hasInteractedWithGuide && recommendedIdsSet.has(flaskPiece.id)
                          ? 'ring-2 ring-champagne/70'
                          : undefined
                      }
                    />
                  )}

                  {isTileVisible(accessoriesPiece.lenses) && (
                    <BentoFeatureCard
                      variant="compact"
                      image={accessoriesPiece.image}
                      alt={accessoriesPiece.alt}
                      kicker={accessoriesPiece.kicker}
                      title={accessoriesPiece.name}
                      priceDisplay={accessoriesPiece.priceDisplay}
                      retainAriaLabel={`Retenir ${accessoriesPiece.name}`}
                      onInspect={() => setInspectedPiece(accessoriesPiece)}
                      onRetain={() => handleRetainPiece(accessoriesPiece)}
                    />
                  )}
                </div>
              )}
            </section>

            {/* STAGE 2: RECHERCHE INTELLIGENTE & PARCOURS GUIDÉ + SURFACES A2UI */}
            <section
              id="decouverte-guidee"
              aria-label="Recherche intelligente et découverte guidée"
              className="flex flex-col gap-gutter-lg"
            >
              <SearchDiscoveryBar
                query={searchQuery}
                onChangeQuery={setSearchQuery}
                quickQueries={QUICK_DISCOVERY_QUERIES}
                intentBadges={searchSummary.intentBadges}
                matches={searchSummary.matches.map((p) => ({
                  id: p.id,
                  name: p.name,
                  kicker: p.kicker,
                  priceDisplay: p.price === 0 ? 'Offert' : `${p.price} €`,
                  engravable: p.engravable,
                }))}
                onInspectPiece={(pieceId) => {
                  const found = ALL_PIECES.find((p) => p.id === pieceId);
                  if (found) setInspectedPiece(found);
                }}
                onRetainPiece={(pieceId) => {
                  const found = ALL_PIECES.find((p) => p.id === pieceId);
                  if (found) handleRetainPiece(found);
                }}
                onAskShopper={(q) => handleSendShopperMessage(q, true)}
                onReset={() => setSearchQuery('')}
              />

              <GuidedDiscoverySurface
                steps={GUIDED_DISCOVERY_STEPS}
                answers={guidedAnswers}
                onSelectAnswer={(stepId, optId) =>
                  handleSelectGuidedAnswer(stepId as keyof GuidedDiscoveryAnswers, optId)
                }
                recommendationTitle={guidedRecommendation.title}
                recommendationRationale={guidedRecommendation.rationale}
                recommendedPieces={guidedRecommendation.recommendedPieces.map((p) => ({
                  id: p.id,
                  name: p.name,
                  kicker: p.kicker,
                  priceDisplay: p.price === 0 ? 'Offert' : `${p.price} €`,
                }))}
                onInspectPiece={(pieceId) => {
                  const found = ALL_PIECES.find((p) => p.id === pieceId);
                  if (found) setInspectedPiece(found);
                }}
                onRetainPiece={(pieceId) => {
                  const found = ALL_PIECES.find((p) => p.id === pieceId);
                  if (found) handleRetainPiece(found);
                }}
                onOpenShopperWithSummary={handleSyncGuidedToShopper}
              />

              {storefrontSurfaces.length > 0 && (
                <div
                  id="storefront-a2ui"
                  className="rounded-xl border border-champagne/40 bg-ivory p-4 sm:p-5 flex flex-col gap-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <AtelierBadge variant="sandstone">Surface A2UI · Boutique en direct</AtelierBadge>
                      <span className="font-body text-body-md text-light-on-surface-variant">
                        Synchronisée avec votre Personal Shopper
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStorefrontSurfaces([])}
                      className="font-label text-label-md text-light-on-surface-variant hover:text-espresso transition-colors cursor-pointer"
                    >
                      Replier l&apos;espace généré
                    </button>
                  </div>
                  <AgentSurfaceRenderer
                    surfaces={storefrontSurfaces}
                    piecesCatalog={ALL_PIECES}
                    calibres={CALIBRES}
                    guidedSteps={GUIDED_DISCOVERY_STEPS}
                    guidedAnswers={guidedAnswers}
                    guidedRecommendation={{
                      title: guidedRecommendation.title,
                      rationale: guidedRecommendation.rationale,
                      recommendedPieces: guidedRecommendation.recommendedPieces.map((p) => ({
                        id: p.id,
                        name: p.name,
                        kicker: p.kicker,
                        priceDisplay: p.price === 0 ? 'Offert' : `${p.price} €`,
                      })),
                    }}
                    onSelectGuidedAnswer={(stepId, optId) =>
                      handleSelectGuidedAnswer(stepId as keyof GuidedDiscoveryAnswers, optId)
                    }
                    selectedCalibreId={selectedCalibreId}
                    onSelectCalibre={(id) => setSelectedCalibreId(id)}
                    onInspectPiece={(pieceId) => {
                      const found = ALL_PIECES.find((p) => p.id === pieceId);
                      if (found) setInspectedPiece(found);
                    }}
                    onRetainPiece={(pieceId) => {
                      const found = ALL_PIECES.find((p) => p.id === pieceId);
                      if (found) handleRetainPiece(found);
                    }}
                    onRetainCalibreColumn={(col) => {
                      const found = ALL_PIECES.find((p) => p.name === col.pieceName);
                      if (found) handleRetainPiece(found);
                    }}
                    onConfirmProposal={handleConfirmProposal}
                    onDismissProposal={handleDismissProposal}
                    onApplyEngravingPreset={(mono) => {
                      setMonogram(mono);
                      setToastMessage(`Monogramme « ${mono} » préparé pour la gravure`);
                    }}
                    onJumpToEngraving={() =>
                      document.getElementById('atelier-gravure')?.scrollIntoView({ behavior: 'smooth' })
                    }
                    surface="light"
                  />
                </div>
              )}
            </section>

            {/* STAGE 3: AFFINAGE — Airy Borderless Product Curation */}
            <section
              id="pieces-exhibit"
              aria-labelledby="pieces-heading"
              className="flex flex-col gap-gutter-lg"
            >
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-light-outline-variant pb-4">
                <div>
                  <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
                    Sélection Affinée
                  </span>
                  <h2
                    id="pieces-heading"
                    className="font-display text-display-md font-semibold text-espresso mt-1"
                  >
                    Pièces de caractère
                  </h2>
                </div>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Gravure pointe diamant offerte sur chaque création
                </span>
              </div>

              <div className="grid grid-cols-12 gap-gutter-lg items-start">
                <article
                  onClick={() => setInspectedPiece(coffretExhibitPiece)}
                  className="col-span-12 lg:col-span-5 flex flex-col gap-3 group cursor-pointer"
                >
                  <div className="relative h-72 rounded-xl overflow-hidden bg-espresso">
                    <AtelierImage
                      src={coffretExhibitPiece.image}
                      alt={coffretExhibitPiece.alt}
                      fallbackLabel={coffretExhibitPiece.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-ivory/95 text-espresso font-label text-label-md">
                      {coffretExhibitPiece.kicker}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="font-headline text-headline-md text-espresso group-hover:text-light-secondary transition-colors">
                        {coffretExhibitPiece.name}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {coffretExhibitPiece.subtitle}
                      </p>
                    </div>
                    <span className="font-mono text-mono-sm text-espresso tabular-nums shrink-0">
                      {coffretExhibitPiece.priceDisplay}
                    </span>
                  </div>
                </article>

                <article
                  onClick={() => setInspectedPiece(palaisRoyalPiece)}
                  className="col-span-6 lg:col-span-3 flex flex-col gap-2.5 sm:gap-3 group cursor-pointer"
                >
                  <div className="relative h-40 sm:h-72 rounded-xl overflow-hidden bg-espresso">
                    <AtelierImage
                      src={palaisRoyalPiece.image}
                      alt={palaisRoyalPiece.alt}
                      fallbackLabel={palaisRoyalPiece.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                    />
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2">
                    <div>
                      <h3 className="font-headline text-title-md sm:text-title-lg text-espresso group-hover:text-light-secondary transition-colors">
                        {palaisRoyalPiece.name}
                      </h3>
                      <p className="hidden sm:block font-body text-body-md text-light-on-surface-variant text-balance">
                        {palaisRoyalPiece.subtitle}
                      </p>
                    </div>
                    <span className="font-mono text-mono-sm text-espresso tabular-nums shrink-0">
                      {palaisRoyalPiece.priceDisplay}
                    </span>
                  </div>
                </article>

                <article
                  onClick={() => setInspectedPiece(sealExhibitPiece)}
                  className="col-span-6 lg:col-span-4 flex flex-col gap-2.5 sm:gap-3 group cursor-pointer"
                >
                  <div className="relative h-40 sm:h-72 rounded-xl overflow-hidden bg-espresso">
                    <AtelierImage
                      src={sealExhibitPiece.image}
                      alt={sealExhibitPiece.alt}
                      fallbackLabel={sealExhibitPiece.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                    />
                    <span className="hidden sm:inline-block absolute top-3 left-3 px-3 py-1 rounded-full bg-light-surface-container-low text-espresso font-label text-label-md">
                      {sealExhibitPiece.kicker}
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2">
                    <div>
                      <h3 className="font-headline text-title-md sm:text-title-lg text-espresso group-hover:text-light-secondary transition-colors">
                        {sealExhibitPiece.name}
                      </h3>
                      <p className="hidden sm:block font-body text-body-md text-light-on-surface-variant">
                        {sealExhibitPiece.subtitle}
                      </p>
                    </div>
                    <span className="font-mono text-mono-sm text-light-secondary shrink-0">
                      {sealExhibitPiece.priceDisplay}
                    </span>
                  </div>
                </article>
              </div>
            </section>

            {/* STAGE 3B: CATALOGUE COMPLET — Tiles de tous nos produits + Collections */}
            <CatalogueTilesSection
              activeFamily={activeFamily}
              onSelectFamily={setActiveFamily}
              activeCollection={activeCollection}
              onSelectCollection={setActiveCollection}
              onInspectPiece={(piece) => setInspectedPiece(piece)}
              onRetainPiece={handleRetainPiece}
              onSelectForEngraving={handleSelectForEngraving}
            />

            {/* STAGE 4: APPROFONDISSEMENT — Dynamic Sunlit Engraving Atelier */}
            <section id="atelier-gravure" aria-labelledby="gravure-heading">
              <EngravingStudio
                image={IMAGES.atelierEngraving}
                targetPiece={targetPiece}
                pieceChoices={engravablePieceNames}
                onChangeTargetPiece={handleSelectComposerPiece}
                monogram={monogram}
                onChangeMonogram={setMonogram}
                presets={MONOGRAM_PRESETS}
                styles={ENGRAVING_STYLES}
                activeStyleId={engravingStyle}
                onChangeStyle={(id) => setEngravingStyle(id as EngravingStyleId)}
                placements={ENGRAVING_PLACEMENTS}
                activePlacementId={engravingPlacement}
                onChangePlacement={(id) => setEngravingPlacement(id as EngravingPlacementId)}
                isSaved={engravingSaved}
                onApply={handleApplyEngraving}
              />
            </section>

            {/* STAGE 5: CONVERSION — Multi-Mode Comparator + Dynamic Bundle Composer */}
            <section
              id="coffret-exhibit"
              aria-label="Comparaison et composition"
              className="grid grid-cols-12 gap-gutter-xl items-start pt-6 border-t border-light-outline-variant"
            >
              <div className="col-span-12 lg:col-span-7">
                <CalibreComparator
                  eyebrow={comparatorMode === 'calibres' ? 'Expertise Horlogère' : 'Comparaison Croisée'}
                  heading={
                    comparatorMode === 'calibres'
                      ? 'Trois calibres à la loupe'
                      : 'Comparer nos familles emblématiques'
                  }
                  items={comparatorItems}
                  selectedId={activeComparatorId}
                  modes={[
                    { id: 'calibres', label: 'Calibres horlogers' },
                    { id: 'pieces', label: 'Comparaison univers' },
                  ]}
                  activeMode={comparatorMode}
                  onSelectMode={(modeId) => setComparatorMode(modeId as 'calibres' | 'pieces')}
                  onSelect={(col) => {
                    if (comparatorMode === 'calibres') {
                      setSelectedCalibreId(col.id);
                    } else {
                      setSelectedPieceCompareId(col.id);
                    }
                    handleSelectComposerPiece(col.pieceName);
                    setContextBadge(`${col.pieceName} · ${col.priceDisplay}`);
                  }}
                  onRetainColumn={(col) => {
                    const found = ALL_PIECES.find((p) => p.name === col.pieceName);
                    if (found) handleRetainPiece(found);
                  }}
                  onInspectColumn={(col) => {
                    const found = ALL_PIECES.find((p) => p.name === col.pieceName);
                    if (found) setInspectedPiece(found);
                  }}
                />
              </div>

              <div className="col-span-12 lg:col-span-5">
                <CoffretComposerCard
                  image={IMAGES.coffretPrestige}
                  compatibilityNote={`Accessoires compatibles · ${activeComposerPiece.bagLabel}`}
                  bundlePrivilegeText="Gravure pointe diamant & sceau de cire offerts"
                  options={dynamicComposerOptions}
                  checkedMap={coffretChecked}
                  onToggleOption={(id, checked) =>
                    setCoffretChecked((prev) => ({
                      ...prev,
                      [id]: checked,
                    }))
                  }
                  total={coffretTotal}
                  onValidate={handleValidateCoffret}
                />
              </div>
            </section>

            {/* LA MAISON: Parisian Chiaroscuro Story */}
            <section
              aria-label="Savoir-faire parisien"
              className="relative rounded-xl overflow-hidden min-h-80 flex items-center bg-espresso"
            >
              <AtelierImage
                src={IMAGES.maisonParis}
                alt="Soirée parisienne sur les boulevards"
                fallbackLabel="La Maison · Rue Saint-Honoré"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/90 to-espresso/35" />
              <div className="relative p-gutter-xl max-w-xl flex flex-col gap-4">
                <span className="font-label text-label-md text-dark-secondary uppercase tracking-widest">
                  La Maison · Depuis Paris
                </span>
                <h2 className="font-display text-display-md font-semibold text-ivory text-balance">
                  Objets de transmission, pensés pour durer
                </h2>
                <p className="font-body text-body-lg text-ivory/90 text-pretty">
                  Inspirée par l&apos;élégance parisienne des années 1920, la maison associe laiton
                  massif, laque profonde, cuir pleine fleur et gravure d&apos;atelier.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => handleNavigatePage('design-system')}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ivory/10 hover:bg-ivory/20 text-ivory border border-champagne/40 font-label text-label-md transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-body-md text-champagne" aria-hidden="true">
                      palette
                    </span>
                    <span>Explorer le Design System · Tokens &amp; UI</span>
                  </button>
                </div>
              </div>
            </section>

            {/* NEWSLETTER & CONSENT PREFERENCES */}
            <NewsletterConsentCard
              onSubscribe={(email, preferences) =>
                validateNewsletterSubmission(email, preferences)
              }
              onNotify={(msg) => setToastMessage(msg)}
            />
          </main>
        </>
      )}

      {showPersistentShopperDock && (
        <SalonPrive
          isScrolled={isScrolled}
          isWorkspaceOpen={isWorkspaceOpen}
          onToggleWorkspace={() => setIsWorkspaceOpen((prev) => !prev)}
          onCloseWorkspace={() => setIsWorkspaceOpen(false)}
          onOpenFullPage={() => handleNavigatePage('salon-prive')}
          messages={messages}
          onSendMessage={(text) => handleSendShopperMessage(text, true)}
          inputRef={composerInputRef}
          onInspectPiece={(piece) => setInspectedPiece(piece)}
          onRetainPiece={handleRetainPiece}
          guidedAnswers={guidedAnswers}
          onSelectGuidedAnswer={handleSelectGuidedAnswer}
          selectedCalibreId={selectedCalibreId}
          onSelectCalibre={(id) => setSelectedCalibreId(id)}
          onConfirmProposal={handleConfirmProposal}
          onDismissProposal={handleDismissProposal}
          onApplyEngravingPreset={(mono) => {
            setMonogram(mono);
            setToastMessage(`Monogramme « ${mono} » appliqué`);
          }}
          onJumpToEngraving={() => {
            setIsWorkspaceOpen(false);
            if (activePage === 'atelier') {
              document.getElementById('atelier-gravure')?.scrollIntoView({ behavior: 'smooth' });
            } else {
              handleNavigatePage('comparatif');
            }
          }}
        />
      )}

      <CoffretDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        items={bagItems}
        onUpdateQty={(id, delta) => {
          setBagItems((prev) =>
            prev
              .map((item) =>
                item.id === id ? { ...item, quantity: item.quantity + delta } : item
              )
              .filter((item) => item.quantity > 0)
          );
        }}
        onRemoveItem={(id) => {
          setBagItems((prev) => prev.filter((item) => item.id !== id));
        }}
        onClearBag={() => setBagItems([])}
        activeMonogram={monogram}
        onOpenCheckoutPage={() => handleNavigatePage('mon-coffret')}
      />

      <PieceDetailModal
        piece={inspectedPiece}
        onClose={() => setInspectedPiece(null)}
        onAddToBag={handleRetainPiece}
        onSelectForEngraving={handleSelectForEngraving}
        onOpenFullDetail={handleOpenPieceDetail}
      />

      <AtelierToast
        message={toastMessage}
        bottomOffsetClass={
          showPersistentShopperDock
            ? isWorkspaceOpen
              ? 'top-20 bottom-auto'
              : 'bottom-24'
            : 'bottom-6'
        }
        onDismiss={() => setToastMessage(null)}
      />
    </div>
  );
}
