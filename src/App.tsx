import { useEffect, useRef, useState } from 'react';
import { AtelierImage } from './components/AtelierImage';
import { CatalogueTilesSection } from './components/CatalogueTilesSection';
import { CoffretDrawer } from './components/CoffretDrawer';
import { LiquidHeader, AppPage } from './components/LiquidHeader';
import { PieceDetailModal } from './components/PieceDetailModal';
import { ChatMessage, SalonPrive } from './components/SalonPrive';
import { SalonPrivePage } from './components/SalonPrivePage';
import { CoffreArchivesPage } from './components/CoffreArchivesPage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { CoffretCheckoutPage } from './components/CoffretCheckoutPage';
import {
  ALL_PIECES,
  AtelierPiece,
  BagItem,
  BENTO_PIECES,
  buildShopperReply,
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

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome',
    role: 'assistant',
    text: "Bonjour. Décrivez la personne, l'occasion ou votre budget : je compose votre sélection et vous accompagne jusqu'à la gravure.",
  },
];

export default function App() {
  const [activePage, setActivePage] = useState<AppPage>('atelier');
  const [activeLens, setActiveLens] = useState<LensCategory>('all');
  const [activeFamily, setActiveFamily] = useState<ProductFamily>('toutes');
  const [activeOccasionId, setActiveOccasionId] = useState<string | null>(null);
  const [contextBadge, setContextBadge] = useState<string>('312 créations');
  const [isScrolled, setIsScrolled] = useState(false);

  const [bagItems, setBagItems] = useState<BagItem[]>(INITIAL_BAG_ITEMS);
  const [isBagOpen, setIsBagOpen] = useState(false);

  const [targetPiece, setTargetPiece] = useState<string>('Opéra Squelette');
  const [monogram, setMonogram] = useState<string>('R.M. · 1976');
  const [engravingSaved, setEngravingSaved] = useState(false);

  const [coffretChecked, setCoffretChecked] = useState<Record<string, boolean>>({
    watch: true,
    chain: true,
    case: false,
  });

  const [selectedCalibreId, setSelectedCalibreId] = useState<string>('opera');
  const [inspectedPiece, setInspectedPiece] = useState<AtelierPiece | null>(null);
  const [detailPieceId, setDetailPieceId] = useState<string>('opera-squelette');

  const [isWorkspaceOpen, setIsWorkspaceOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const composerInputRef = useRef<HTMLInputElement | null>(null);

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

  const coffretTotal = COFFRET_COMPOSER_OPTIONS.reduce(
    (sum, opt) => (coffretChecked[opt.id] ? sum + opt.price : sum),
    0
  );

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
    setTargetPiece(piece.bagLabel);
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
    setTargetPiece(piece.bagLabel);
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
    setBagItems((prev) => {
      const targetIndex = prev.findIndex(
        (item) => item.name === targetPiece || item.id === 'opera-squelette'
      );
      if (targetIndex >= 0) {
        return prev.map((item, idx) =>
          idx === targetIndex ? { ...item, monogram: cleanMono } : item
        );
      }
      const matchingCatalogPiece =
        ALL_PIECES.find((p) => p.bagLabel === targetPiece || p.name === targetPiece) ||
        BENTO_PIECES[0];
      return [
        ...prev,
        {
          id: matchingCatalogPiece.id,
          name: matchingCatalogPiece.bagLabel,
          price: matchingCatalogPiece.price,
          quantity: 1,
          monogram: cleanMono,
          detail: matchingCatalogPiece.kicker,
        },
      ];
    });
    setEngravingSaved(true);
    setToastMessage(`Gravure « ${cleanMono} » appliquée sur ${targetPiece}`);
    window.setTimeout(() => setEngravingSaved(false), 1800);
  };

  const handleValidateCoffret = () => {
    const selectedOptions = COFFRET_COMPOSER_OPTIONS.filter((opt) => coffretChecked[opt.id]);
    if (selectedOptions.length === 0) {
      setToastMessage('Sélectionnez au moins un élément pour composer votre coffret');
      return;
    }
    const labelSummary = selectedOptions.map((o) => o.label).join(' + ');
    addBagEntry(
      {
        id: `coffret-${selectedOptions.map((o) => o.id).join('-')}`,
        name: 'Coffret Sur-Mesure Roaring 20s',
        price: coffretTotal,
        monogram: monogram.trim() || 'R.M.',
        detail: labelSummary,
      },
      `Coffret composé (${coffretTotal} €) ajouté`
    );
    setIsBagOpen(true);
  };

  const handleSelectOccasion = (occasion: OccasionOption) => {
    setActiveOccasionId(occasion.id);
    setActiveLens('all');
    setContextBadge(occasion.badgeText);
    setIsWorkspaceOpen(true);
    setMessages((prev) => [
      ...prev,
      {
        id: `user-occ-${Date.now()}`,
        role: 'user',
        text: occasion.promptSummary,
      },
      {
        id: `assistant-occ-${Date.now() + 1}`,
        role: 'assistant',
        text: `Voici notre sélection « ${occasion.label} » prête à être gravée à la pointe diamant et présentée sous écrin scellé.`,
        suggestedPieceIds: occasion.recommendedPieceIds,
      },
    ]);
  };

  const handleSendShopperMessage = (text: string) => {
    const reply = buildShopperReply(text);
    setIsWorkspaceOpen(true);
    if (reply.suggestedLens) {
      setActiveLens(reply.suggestedLens);
    }
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', text },
      {
        id: `a-${Date.now() + 1}`,
        role: 'assistant',
        text: reply.text,
        suggestedPieceIds: reply.suggestedPieceIds,
      },
    ]);
  };

  const handleSelectForEngraving = (piece: AtelierPiece) => {
    setTargetPiece(piece.bagLabel);
    setContextBadge(piece.bagLabel);
    document.getElementById('atelier-gravure')?.scrollIntoView({ behavior: 'smooth' });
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
              onClick={() => handleNavigatePage('coffre-archives')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors cursor-pointer bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant"
            >
              <span className="material-symbols-outlined text-body-md text-champagne" aria-hidden="true">
                verified
              </span>
              <span>Coffre d&apos;Archives</span>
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
          </>
        )}
        </div>
      )}

      {activePage === 'salon-prive' ? (
        <SalonPrivePage
          monogram={monogram}
          onChangeMonogram={setMonogram}
          onAddEnsembleToBag={(entries, notice) => {
            entries.forEach((entry) => addBagEntry(entry));
            setToastMessage(notice);
          }}
          onInspectWatch={(pieceId) => {
            const found = ALL_PIECES.find((p) => p.id === pieceId);
            if (found) handleOpenPieceDetail(found);
          }}
          onBackToAtelier={() => handleNavigatePage('atelier', 'atelier-top')}
        />
      ) : activePage === 'coffre-archives' ? (
        <CoffreArchivesPage
          monogram={monogram}
          onReserveArchive={(entry, notice) => addBagEntry(entry, notice)}
          onOpenSalonPrive={() => handleNavigatePage('salon-prive')}
        />
      ) : activePage === 'produit-detail' ? (
        <ProductDetailPage
          piece={ALL_PIECES.find((p) => p.id === detailPieceId) || BENTO_PIECES[0]}
          monogram={monogram}
          onChangeMonogram={setMonogram}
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
          onConfirmOrder={({ orderNumber, total }) => {
            setBagItems([]);
            setToastMessage(`Dossier ${orderNumber} enregistré (${total} €)`);
          }}
          onBackToAtelier={() => handleNavigatePage('atelier', 'atelier-top')}
        />
      ) : (
        <>
          {/* SUNLIT ALABASTER EDITORIAL GALLERY */}
          <main
            id="atelier-top"
            className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-gutter-xl pt-6 lg:pt-gutter-xl pb-28 lg:pb-40 flex flex-col gap-8 lg:gap-section"
          >
        {/* STAGE 1: DÉCOUVERTE GLOBALE — Airy Parisian Editorial Opening + Asymmetric Museum Bento */}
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
                <a
                  href="#catalogue-tiles"
                  className="font-label text-label-md hover:text-espresso transition-colors whitespace-nowrap"
                >
                  04 · Catalogue
                </a>
                <button
                  type="button"
                  onClick={() => handleOpenPieceDetail(BENTO_PIECES[0])}
                  className="font-label text-label-md hover:text-espresso transition-colors whitespace-nowrap cursor-pointer"
                >
                  05 · Fiche Opéra
                </button>
              </div>
            </div>
          </div>

          {/* Row 1 Right (6 Cols): Sculptural Flagship Piece (Opéra Squelette) */}
          {isTileVisible(flagshipPiece.lenses) && (
            <article
              onClick={() => setInspectedPiece(flagshipPiece)}
              className="col-span-12 lg:col-span-6 group relative rounded-xl overflow-hidden bg-espresso min-h-80 lg:min-h-96 flex flex-col justify-end cursor-pointer"
            >
              <AtelierImage
                src={flagshipPiece.image}
                alt={flagshipPiece.alt}
                showFallbackLabel={false}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/70 to-transparent" />
              <div className="relative p-gutter-xl flex items-end justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-dark-secondary uppercase tracking-widest">
                    {flagshipPiece.kicker}
                  </span>
                  <h2 className="font-display text-display-md font-semibold text-ivory">
                    {flagshipPiece.name}
                  </h2>
                  <span className="font-mono text-mono-sm text-ivory tabular-nums">
                    {flagshipPiece.priceDisplay}
                  </span>
                </div>
                <button
                  type="button"
                  aria-label={`Retenir ${flagshipPiece.name}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRetainPiece(flagshipPiece);
                  }}
                  className="w-11 h-11 rounded-full bg-ivory text-espresso hover:bg-champagne flex items-center justify-center shrink-0 transition-colors duration-state-change shadow-md cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    add
                  </span>
                </button>
              </div>
            </article>
          )}

          {/* Row 2 (12 Cols): Asymmetric 3-Column Museum Rhythm */}
          {/* Col 1 (4 Cols): Warm Sandstone Art d'Offrir */}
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
                Choisissez une attention : la sélection s&apos;ajuste en douceur parmi nos 312
                créations.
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
                <article
                  onClick={() => setInspectedPiece(lighterPiece)}
                  className="flex-1 group relative rounded-xl overflow-hidden bg-espresso min-h-44 flex flex-col justify-end cursor-pointer"
                >
                  <AtelierImage
                    src={lighterPiece.image}
                    alt={lighterPiece.alt}
                    showFallbackLabel={false}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/65 to-transparent" />
                  <div className="relative p-3 sm:p-gutter-md flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <span className="font-label text-[11px] sm:text-label-md text-dark-secondary uppercase block">
                        {lighterPiece.kicker}
                      </span>
                      <h2 className="font-headline text-[16px] leading-[20px] sm:text-headline-md font-semibold text-ivory mt-0.5">
                        {lighterPiece.name}
                      </h2>
                      <span className="font-mono text-[12px] sm:text-mono-sm text-ivory/90 tabular-nums block mt-0.5">
                        {lighterPiece.priceDisplay}
                      </span>
                    </div>
                    <button
                      type="button"
                      aria-label={`Retenir ${lighterPiece.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRetainPiece(lighterPiece);
                      }}
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-ivory text-espresso hover:bg-champagne flex items-center justify-center shrink-0 transition-colors duration-state-change cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        add
                      </span>
                    </button>
                  </div>
                </article>
              )}

              {isTileVisible(penPiece.lenses) && (
                <article
                  onClick={() => setInspectedPiece(penPiece)}
                  className="flex-1 group relative rounded-xl overflow-hidden bg-espresso min-h-44 flex flex-col justify-end cursor-pointer"
                >
                  <AtelierImage
                    src={penPiece.image}
                    alt={penPiece.alt}
                    showFallbackLabel={false}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/65 to-transparent" />
                  <div className="relative p-3 sm:p-gutter-md flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <span className="font-label text-[11px] sm:text-label-md text-dark-secondary uppercase block">
                        {penPiece.kicker}
                      </span>
                      <h2 className="font-headline text-[16px] leading-[20px] sm:text-headline-md font-semibold text-ivory mt-0.5">
                        {penPiece.name}
                      </h2>
                      <span className="font-mono text-[12px] sm:text-mono-sm text-ivory/90 tabular-nums block mt-0.5">
                        {penPiece.priceDisplay}
                      </span>
                    </div>
                    <button
                      type="button"
                      aria-label={`Retenir ${penPiece.bagLabel}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRetainPiece(penPiece);
                      }}
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-ivory text-espresso hover:bg-champagne flex items-center justify-center shrink-0 transition-colors duration-state-change cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        add
                      </span>
                    </button>
                  </div>
                </article>
              )}
            </div>
          )}

          {/* Col 3 (4 Cols): Stacked Voyage & Accessoires */}
          {(isTileVisible(flaskPiece.lenses) || isTileVisible(accessoriesPiece.lenses)) && (
            <div className="col-span-6 lg:col-span-4 flex flex-col gap-3.5 sm:gap-gutter-lg">
              {isTileVisible(flaskPiece.lenses) && (
                <article
                  onClick={() => setInspectedPiece(flaskPiece)}
                  className="flex-1 group relative rounded-xl overflow-hidden bg-espresso min-h-44 flex flex-col justify-end cursor-pointer"
                >
                  <AtelierImage
                    src={flaskPiece.image}
                    alt={flaskPiece.alt}
                    showFallbackLabel={false}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/65 to-transparent" />
                  <div className="relative p-3 sm:p-gutter-md flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <span className="font-label text-[11px] sm:text-label-md text-dark-secondary uppercase block">
                        {flaskPiece.kicker}
                      </span>
                      <h2 className="font-headline text-[16px] leading-[20px] sm:text-headline-md font-semibold text-ivory mt-0.5">
                        {flaskPiece.name}
                      </h2>
                      <span className="font-mono text-[12px] sm:text-mono-sm text-ivory/90 tabular-nums block mt-0.5">
                        {flaskPiece.priceDisplay}
                      </span>
                    </div>
                    <button
                      type="button"
                      aria-label={`Retenir ${flaskPiece.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRetainPiece(flaskPiece);
                      }}
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-ivory text-espresso hover:bg-champagne flex items-center justify-center shrink-0 transition-colors duration-state-change cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        add
                      </span>
                    </button>
                  </div>
                </article>
              )}

              {isTileVisible(accessoriesPiece.lenses) && (
                <article
                  onClick={() => setInspectedPiece(accessoriesPiece)}
                  className="flex-1 group relative rounded-xl overflow-hidden bg-espresso min-h-44 flex flex-col justify-end cursor-pointer"
                >
                  <AtelierImage
                    src={accessoriesPiece.image}
                    alt={accessoriesPiece.alt}
                    showFallbackLabel={false}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/65 to-transparent" />
                  <div className="relative p-3 sm:p-gutter-md flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <span className="font-label text-[11px] sm:text-label-md text-dark-secondary uppercase block">
                        {accessoriesPiece.kicker}
                      </span>
                      <h2 className="font-headline text-[16px] leading-[20px] sm:text-headline-md font-semibold text-ivory mt-0.5">
                        {accessoriesPiece.name}
                      </h2>
                      <span className="font-mono text-[12px] sm:text-mono-sm text-ivory/90 tabular-nums block mt-0.5">
                        {accessoriesPiece.priceDisplay}
                      </span>
                    </div>
                    <button
                      type="button"
                      aria-label={`Retenir ${accessoriesPiece.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRetainPiece(accessoriesPiece);
                      }}
                      className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-ivory text-espresso hover:bg-champagne flex items-center justify-center shrink-0 transition-colors duration-state-change cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        add
                      </span>
                    </button>
                  </div>
                </article>
              )}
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

        {/* STAGE 3B: CATALOGUE COMPLET — Tiles de tous nos produits (Entonnoir Affinage) */}
        <CatalogueTilesSection
          activeFamily={activeFamily}
          onSelectFamily={setActiveFamily}
          onInspectPiece={(piece) => setInspectedPiece(piece)}
          onRetainPiece={handleRetainPiece}
          onSelectForEngraving={handleSelectForEngraving}
        />

        {/* STAGE 4: APPROFONDISSEMENT — Sunlit Engraving Atelier */}
        <section
          id="atelier-gravure"
          aria-labelledby="gravure-heading"
          className="grid grid-cols-12 gap-gutter-lg items-center"
        >
          <div className="col-span-12 lg:col-span-7 relative rounded-xl overflow-hidden min-h-96 bg-espresso">
            <AtelierImage
              src={IMAGES.atelierEngraving}
              alt="Gravure au diamant sur laiton doré"
              fallbackLabel="Atelier de gravure pointe diamant"
              className="w-full h-full object-cover min-h-96"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-espresso/80 backdrop-blur-xl border border-champagne/30 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-col">
                <span className="font-label text-label-md text-dark-secondary uppercase">
                  Aperçu sur <span id="target-piece">{targetPiece}</span>
                </span>
                <span
                  id="live-monogram"
                  className="font-display text-display-md text-ivory italic"
                >
                  {monogram.trim() || 'R.M.'}
                </span>
              </div>
              <span className="font-mono text-mono-sm text-ivory">Pointe diamant · 48h</span>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 flex flex-col gap-5 p-gutter-lg rounded-xl bg-light-surface-container-low border border-light-outline-variant">
            <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-widest">
              Atelier Sur-Mesure
            </span>
            <h2
              id="gravure-heading"
              className="font-display text-display-md font-semibold text-espresso text-balance"
            >
              Une pièce signée de vos initiales
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Chaque montre, briquet ou flasque reçoit un monogramme, une date ou un motif gravé au
              diamant avant expédition sous 48h.
            </p>

            <div className="flex flex-wrap gap-2">
              {MONOGRAM_PRESETS.map((preset) => {
                const isActive = monogram === preset.label;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setMonogram(preset.label)}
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

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Votre inscription (16 caractères max.)
              </span>
              <input
                id="mono-input"
                type="text"
                maxLength={16}
                value={monogram}
                onChange={(e) => setMonogram(e.target.value)}
                className="w-full px-4 py-3 rounded-full bg-ivory border border-light-outline-variant text-espresso font-body text-body-md focus:border-espresso focus:ring-1 focus:ring-espresso focus:outline-none"
              />
            </label>

            <button
              type="button"
              onClick={handleApplyEngraving}
              className="w-full py-3.5 rounded-full bg-espresso text-ivory font-label text-label-lg hover:bg-light-secondary transition-colors duration-state-change cursor-pointer"
            >
              {engravingSaved
                ? `Gravure « ${monogram.trim() || 'R.M.'} » enregistrée`
                : 'Appliquer la gravure offerte'}
            </button>
          </div>
        </section>

        {/* STAGE 5: CONVERSION — Typographic Comparator + Bespoke Coffret Composer */}
        <section
          id="coffret-exhibit"
          aria-label="Comparaison et composition"
          className="grid grid-cols-12 gap-gutter-xl items-start pt-6 border-t border-light-outline-variant"
        >
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
                  Expertise Horlogère
                </span>
                <h2 className="font-display text-headline-lg font-semibold text-espresso mt-1">
                  Trois calibres à la loupe
                </h2>
              </div>
              <span className="font-label text-label-md text-light-on-surface-variant">
                Sélection libre
              </span>
            </div>

            <div className="grid grid-cols-4 border-b border-light-outline-variant py-3 items-center gap-2">
              <span className="font-label text-label-md text-light-on-surface-variant uppercase">
                Modèle
              </span>
              {CALIBRES.map((cal) => (
                <button
                  key={cal.id}
                  type="button"
                  onClick={() => {
                    setSelectedCalibreId(cal.id);
                    setTargetPiece(cal.pieceName);
                    setContextBadge(`${cal.pieceName} · ${cal.priceDisplay}`);
                  }}
                  className={`text-left font-headline text-title-lg transition-colors cursor-pointer ${
                    selectedCalibreId === cal.id
                      ? 'text-burgundy underline decoration-champagne underline-offset-4'
                      : 'text-espresso hover:text-light-secondary'
                  }`}
                >
                  {cal.name}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-4 border-b border-light-outline-variant/60 py-3 items-center gap-2">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Mouvement
              </span>
              {CALIBRES.map((cal) => (
                <span key={cal.id} className="font-body text-body-md text-espresso">
                  {cal.movement}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-4 border-b border-light-outline-variant/60 py-3 items-center gap-2">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Diamètre
              </span>
              {CALIBRES.map((cal) => (
                <span key={cal.id} className="font-mono text-mono-sm text-espresso tabular-nums">
                  {cal.diameter}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-4 py-3 items-center gap-2">
              <span className="font-label text-label-md text-light-on-surface-variant">Tarif</span>
              {CALIBRES.map((cal) => (
                <span
                  key={cal.id}
                  className="font-mono text-mono-sm text-light-secondary tabular-nums"
                >
                  {cal.priceDisplay}
                </span>
              ))}
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 rounded-xl overflow-hidden bg-light-surface-container-low flex flex-col border border-light-outline-variant">
            <div className="relative h-44 bg-espresso">
              <AtelierImage
                src={IMAGES.coffretPrestige}
                alt="Coffret Prestige Roaring 20s"
                fallbackLabel="Composer un Coffret"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                <h2 className="font-headline text-headline-md font-semibold text-ivory">
                  Composer un Coffret
                </h2>
                <span id="coffret-total" className="font-mono text-title-lg text-dark-secondary tabular-nums">
                  {coffretTotal} €
                </span>
              </div>
            </div>

            <div className="p-gutter-md flex flex-col gap-2">
              {COFFRET_COMPOSER_OPTIONS.map((option) => (
                <label
                  key={option.id}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-ivory cursor-pointer border border-light-outline-variant/60 hover:border-champagne transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={Boolean(coffretChecked[option.id])}
                      onChange={(e) =>
                        setCoffretChecked((prev) => ({
                          ...prev,
                          [option.id]: e.target.checked,
                        }))
                      }
                      className="rounded border-light-outline text-espresso focus:ring-espresso"
                    />
                    <span className="font-body text-body-md text-espresso">{option.label}</span>
                  </span>
                  <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
                    {option.price} €
                  </span>
                </label>
              ))}

              <button
                type="button"
                onClick={handleValidateCoffret}
                className="mt-2 w-full py-3 rounded-full bg-espresso text-ivory font-label text-label-lg hover:bg-light-secondary transition-colors duration-state-change cursor-pointer"
              >
                Valider le coffret
              </button>
            </div>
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
          </div>
        </section>
          </main>

          <SalonPrive
            isScrolled={isScrolled}
            isWorkspaceOpen={isWorkspaceOpen}
            onToggleWorkspace={() => setIsWorkspaceOpen((prev) => !prev)}
            onCloseWorkspace={() => setIsWorkspaceOpen(false)}
            onOpenFullPage={() => handleNavigatePage('salon-prive')}
            messages={messages}
            onSendMessage={handleSendShopperMessage}
            inputRef={composerInputRef}
            onInspectPiece={(piece) => setInspectedPiece(piece)}
          />
        </>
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

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed ${
            activePage === 'atelier' ? 'bottom-24' : 'bottom-6'
          } right-6 z-50 px-4 py-2.5 rounded-full bg-espresso text-ivory border border-champagne/50 shadow-xl font-label text-label-md flex items-center gap-2 max-w-[calc(100vw-3rem)]`}
        >
          <span className="material-symbols-outlined text-title-md text-champagne" aria-hidden="true">
            check_circle
          </span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
