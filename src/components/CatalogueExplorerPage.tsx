'use client';

import { useMemo, useState } from 'react';
import {
  ALL_PIECES,
  AtelierPiece,
  CALIBRES,
  PRODUCT_FAMILIES,
  ProductFamily,
} from '../data/atelierCatalog';
import {
  AtelierBadge,
  AtelierBreadcrumb,
  AtelierEmptyState,
  AtelierErrorState,
  AtelierImage,
  AtelierLoadingState,
  AtelierUnavailableState,
  Button,
  CatalogFilterBar,
  CatalogSortOrder,
  CuratedRecommendationCard,
  ProductTileCard,
  SearchDiscoveryBar,
  UniverseEditorialCard,
} from '../design-system';
import {
  COLLECTION_SHOWCASES,
  UNIVERSE_SHOWCASES,
  UniverseId,
} from '../utils/conciergeEngine';
import {
  computeGuidedRecommendations,
  getCompatibleAccessoriesForPiece,
  GuidedDiscoveryAnswers,
  searchAtelierCatalog,
} from '../utils/shopperEngine';

interface CatalogueExplorerPageProps {
  activeFamily: ProductFamily;
  onSelectFamily: (family: ProductFamily) => void;
  activeCollection: string;
  onSelectCollection: (collection: string) => void;
  searchQuery: string;
  onChangeSearchQuery: (q: string) => void;
  guidedAnswers: GuidedDiscoveryAnswers;
  onInspectPiece: (piece: AtelierPiece) => void;
  onOpenPieceDetail: (piece: AtelierPiece) => void;
  onRetainPiece: (piece: AtelierPiece) => void;
  onSelectForEngraving: (piece: AtelierPiece) => void;
  onAskShopper: (query: string) => void;
  onOpenComparator: () => void;
  onOpenSalonPrive: () => void;
  onBackToAtelier: () => void;
  onNotify?: (msg: string) => void;
}

const EXPLORER_QUICK_QUERIES = [
  'Montre 50 ans gravée',
  'Briquet sous 120 €',
  'Flasque mariage',
  'Stylo plume Paris',
  'Coffret chaîne Albert',
];

export function CatalogueExplorerPage({
  activeFamily,
  onSelectFamily,
  activeCollection,
  onSelectCollection,
  searchQuery,
  onChangeSearchQuery,
  guidedAnswers,
  onInspectPiece,
  onOpenPieceDetail,
  onRetainPiece,
  onSelectForEngraving,
  onAskShopper,
  onOpenComparator,
  onOpenSalonPrive,
  onBackToAtelier,
  onNotify,
}: CatalogueExplorerPageProps) {
  const [selectedUniverseId, setSelectedUniverseId] = useState<UniverseId>(
    activeFamily === 'toutes' ? 'montres' : activeFamily
  );
  const [under120Only, setUnder120Only] = useState(false);
  const [engravableOnly, setEngravableOnly] = useState(false);
  const [sortOrder, setSortOrder] = useState<CatalogSortOrder>('atelier');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [simulatedError, setSimulatedError] = useState(false);

  const selectedUniverse = useMemo(
    () => UNIVERSE_SHOWCASES.find((u) => u.id === selectedUniverseId) || UNIVERSE_SHOWCASES[0],
    [selectedUniverseId]
  );

  const selectedCollectionShowcase = useMemo(
    () =>
      COLLECTION_SHOWCASES.find((c) => c.label === activeCollection) || COLLECTION_SHOWCASES[0],
    [activeCollection]
  );

  const searchIntent = useMemo(
    () => searchAtelierCatalog(searchQuery, ALL_PIECES),
    [searchQuery]
  );

  const guidedRec = useMemo(
    () => computeGuidedRecommendations(guidedAnswers, ALL_PIECES),
    [guidedAnswers]
  );

  const filteredPieces = useMemo(() => {
    const base = searchQuery.trim() ? searchIntent.matches : ALL_PIECES;
    const filtered = base.filter((piece) => {
      if (activeFamily !== 'toutes' && piece.family !== activeFamily) return false;
      if (activeCollection !== 'Toutes' && !piece.occasions.includes(activeCollection)) return false;
      if (under120Only && (piece.price >= 120 || piece.price === 0)) return false;
      if (engravableOnly && !piece.engravable) return false;
      return true;
    });

    if (sortOrder === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortOrder === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    return filtered;
  }, [
    searchQuery,
    searchIntent.matches,
    activeFamily,
    activeCollection,
    under120Only,
    engravableOnly,
    sortOrder,
  ]);

  const heroPiece = useMemo(
    () => ALL_PIECES.find((p) => p.id === selectedUniverse.heroPieceId) || ALL_PIECES[0],
    [selectedUniverse.heroPieceId]
  );

  const compatibleAccessories = useMemo(
    () => getCompatibleAccessoriesForPiece(heroPiece),
    [heroPiece]
  );

  const handleSelectUniverse = (universeId: UniverseId) => {
    setSelectedUniverseId(universeId);
    onSelectFamily(universeId);
    setSimulatedError(false);
    setIsRefreshing(true);
    window.setTimeout(() => setIsRefreshing(false), 240);
  };

  const handleResetFilters = () => {
    onSelectFamily('toutes');
    onSelectCollection('Toutes');
    onChangeSearchQuery('');
    setUnder120Only(false);
    setEngravableOnly(false);
    setSortOrder('atelier');
    setSimulatedError(false);
  };

  return (
    <main
      id="catalogue-explorer-top"
      className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-gutter-xl pt-6 lg:pt-gutter-xl pb-28 lg:pb-40 flex flex-col gap-10 lg:gap-section"
    >
      {/* Editorial Breadcrumb & Manifesto Header */}
      <section className="flex flex-col gap-5 border-b border-light-outline-variant pb-6">
        <AtelierBreadcrumb
          items={[
            { label: "Tout l'atelier", onClick: onBackToAtelier },
            { label: 'Catalogue & Univers' },
            { label: selectedUniverse.title },
          ]}
        />

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-mono-sm text-light-secondary uppercase tracking-wider">
                312 créations · Démonstration Paris
              </span>
              <span className="h-px w-10 bg-champagne" aria-hidden="true" />
              <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-widest">
                Exploration Éditoriale
              </span>
            </div>
            <h1 className="font-display text-[32px] leading-[38px] sm:text-display-lg font-bold text-espresso text-balance">
              Cinq univers façonnés pour <em className="italic text-burgundy font-semibold">durer.</em>
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Explorez nos familles horlogères, briquets guillochés, flasques sellier et plumes par
              matière, intention ou budget, avec gravure pointe diamant offerte sous 48h.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button variant="secondary" size="md" onClick={onOpenComparator}>
              Comparatif des calibres
            </Button>
            <Button variant="primary" size="md" onClick={onOpenSalonPrive}>
              Ouvrir le Salon Privé
            </Button>
          </div>
        </div>
      </section>

      {/* Universes Editorial Strip */}
      <section aria-labelledby="universes-heading" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
              Savoir-Faire &amp; Métiers
            </span>
            <h2 id="universes-heading" className="font-display text-display-md font-semibold text-espresso mt-1">
              Univers de la Maison
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectFamily('toutes')}
            className="font-label text-label-md text-light-on-surface-variant hover:text-espresso transition-colors cursor-pointer"
          >
            Voir les 5 univers sans filtre ({ALL_PIECES.length} pièces exposées)
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {UNIVERSE_SHOWCASES.map((universe) => (
            <UniverseEditorialCard
              key={universe.id}
              title={universe.title}
              subtitle={universe.subtitle}
              refCountLabel={universe.refCountLabel}
              priceSpan={universe.priceSpan}
              editorialStory={universe.editorialStory}
              craftNote={universe.craftNote}
              image={universe.image}
              isSelected={selectedUniverse.id === universe.id && activeFamily === universe.id}
              onExplore={() => handleSelectUniverse(universe.id)}
              onCompare={onOpenComparator}
            />
          ))}
        </div>
      </section>

      {/* Selected Universe & Collection Deep-Dive + Compatible Accessories */}
      <section
        aria-label="Focus Univers et Collection"
        className="rounded-xl bg-espresso text-ivory overflow-hidden grid grid-cols-12 border border-champagne/30"
      >
        <div className="col-span-12 lg:col-span-5 relative min-h-[240px]">
          <AtelierImage
            src={selectedUniverse.image}
            alt={selectedUniverse.title}
            fallbackLabel={selectedUniverse.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/40 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-2">
            <AtelierBadge variant="champagne-dark" mono>
              {selectedUniverse.refCountLabel}
            </AtelierBadge>
            <AtelierBadge variant="frosted-dark">{selectedUniverse.priceSpan}</AtelierBadge>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-7 p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-mono-sm text-champagne uppercase tracking-widest">
              Focus Collection · {selectedCollectionShowcase.label}
            </span>
            <h2 className="font-display text-display-md font-semibold text-ivory">
              {selectedUniverse.title}
            </h2>
            <p className="font-body text-body-lg text-ivory/90 text-pretty">
              {selectedUniverse.editorialStory}
            </p>
            <p className="font-body text-body-md text-ivory/75 text-pretty">
              Contexte conseillé : {selectedUniverse.idealContext}. {selectedCollectionShowcase.craftNote}.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 pt-3 border-t border-ivory/15">
            <span className="font-label text-label-md text-champagne uppercase tracking-wider">
              Accessoires compatibles avec « {heroPiece.name} »
            </span>
            <div className="flex flex-wrap gap-2">
              {compatibleAccessories.slice(0, 3).map((acc) => (
                <button
                  key={acc.id}
                  type="button"
                  onClick={() => {
                    onRetainPiece({
                      ...heroPiece,
                      id: acc.id,
                      name: acc.label,
                      bagLabel: acc.label,
                      price: acc.price,
                      priceDisplay: `${acc.price} €`,
                      subtitle: acc.detail,
                    });
                  }}
                  className="px-3 py-1.5 rounded-full bg-ivory/10 hover:bg-champagne hover:text-espresso border border-champagne/40 font-label text-label-md text-ivory transition-colors cursor-pointer"
                >
                  + {acc.label} ({acc.price} €)
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button variant="champagne" size="md" onClick={() => onOpenPieceDetail(heroPiece)}>
              Configurer {heroPiece.name}
            </Button>
            <Button
              variant="ghost-dark"
              size="md"
              onClick={() => onAskShopper(`Conseille-moi dans l'univers ${selectedUniverse.title}`)}
            >
              Demander au Shopper
            </Button>
          </div>
        </div>
      </section>

      {/* Intelligent Search + Personalized Atelier Recommendations */}
      <section aria-label="Recherche et recommandations" className="grid grid-cols-12 gap-gutter-lg items-start">
        <div className="col-span-12 lg:col-span-8">
          <SearchDiscoveryBar
            query={searchQuery}
            onChangeQuery={onChangeSearchQuery}
            quickQueries={EXPLORER_QUICK_QUERIES}
            intentBadges={searchIntent.intentBadges}
            matches={searchIntent.matches.map((p) => ({
              id: p.id,
              name: p.name,
              kicker: p.kicker,
              priceDisplay: p.price === 0 ? 'Offert' : `${p.price} €`,
              engravable: p.engravable,
            }))}
            onInspectPiece={(pieceId) => {
              const found = ALL_PIECES.find((p) => p.id === pieceId);
              if (found) onInspectPiece(found);
            }}
            onRetainPiece={(pieceId) => {
              const found = ALL_PIECES.find((p) => p.id === pieceId);
              if (found) onRetainPiece(found);
            }}
            onAskShopper={onAskShopper}
            onReset={() => onChangeSearchQuery('')}
          />
        </div>

        <div className="col-span-12 lg:col-span-4 flex flex-col gap-3">
          {guidedRec.recommendedPieces[0] && (
            <CuratedRecommendationCard
              image={guidedRec.recommendedPieces[0].image}
              imageAlt={guidedRec.recommendedPieces[0].alt}
              badgeText={`${guidedRec.title} · ${guidedRec.recommendedPieces[0].price} €`}
              title={guidedRec.recommendedPieces[0].name}
              subtitle={guidedRec.rationale}
              ctaLabel={`Retenir · ${guidedRec.recommendedPieces[0].name}`}
              onInspect={() => onOpenPieceDetail(guidedRec.recommendedPieces[0])}
              onRetain={() => onRetainPiece(guidedRec.recommendedPieces[0])}
            />
          )}
          <Button variant="secondary" size="sm" fullWidth onClick={onOpenSalonPrive}>
            Affiner avec le Personal Shopper
          </Button>
        </div>
      </section>

      {/* Full Multi-Criteria Filter Bar & Product Grid */}
      <section aria-labelledby="catalogue-grid-heading" className="flex flex-col gap-5">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-light-outline-variant pb-4">
          <div>
            <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
              Inventaire d&apos;exposition
            </span>
            <h2 id="catalogue-grid-heading" className="font-display text-display-md font-semibold text-espresso mt-1">
              Explorer &amp; filtrer les créations
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
              {filteredPieces.length} création{filteredPieces.length > 1 ? 's' : ''}
            </span>
            <button
              type="button"
              onClick={() => {
                setSimulatedError(false);
                setIsRefreshing(true);
                window.setTimeout(() => setIsRefreshing(false), 380);
              }}
              className="px-3 py-1 rounded-full border border-light-outline-variant font-label text-label-md text-light-on-surface-variant hover:text-espresso hover:border-espresso transition-colors cursor-pointer"
            >
              Actualiser la disponibilité
            </button>
            <button
              type="button"
              onClick={() => setSimulatedError((prev) => !prev)}
              className="px-3 py-1 rounded-full border border-light-outline-variant font-label text-label-md text-light-on-surface-variant hover:text-burgundy hover:border-burgundy transition-colors cursor-pointer"
            >
              {simulatedError ? 'Masquer erreur test' : 'Tester état erreur'}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-wider">
              Collections :
            </span>
            {COLLECTION_SHOWCASES.map((col) => {
              const isSelected = activeCollection === col.label;
              return (
                <button
                  key={col.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectCollection(col.label)}
                  className={`px-3 py-1 rounded-full font-label text-label-md border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-espresso text-ivory border-espresso'
                      : 'bg-ivory text-espresso border-light-outline-variant hover:border-champagne'
                  }`}
                >
                  {col.label}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={handleResetFilters}
            className="font-label text-label-md text-light-on-surface-variant hover:text-espresso underline decoration-champagne/60 underline-offset-4 cursor-pointer"
          >
            Réinitialiser les filtres
          </button>
        </div>

        <CatalogFilterBar
          families={PRODUCT_FAMILIES}
          activeFamily={activeFamily}
          onSelectFamily={(id) => onSelectFamily(id as ProductFamily)}
          under120Only={under120Only}
          onToggleUnder120={() => setUnder120Only((prev) => !prev)}
          engravingOnly={engravableOnly}
          onToggleEngraving={() => setEngravableOnly((prev) => !prev)}
          searchQuery={searchQuery}
          onSearchChange={onChangeSearchQuery}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
        />

        {simulatedError ? (
          <AtelierErrorState
            title="Synchronisation d’atelier momentanément indisponible"
            message="Le registre des pièces numérotées n’a pas pu répondre à temps. Relancez la consultation ou poursuivez avec nos créations disponibles."
            retryLabel="Réessayer la synchronisation"
            onRetry={() => {
              setSimulatedError(false);
              setIsRefreshing(true);
              window.setTimeout(() => setIsRefreshing(false), 260);
            }}
          />
        ) : isRefreshing ? (
          <AtelierLoadingState label="Consultation de l’établi rue Saint-Honoré…" rows={3} />
        ) : filteredPieces.length === 0 ? (
          <AtelierEmptyState
            icon="search_off"
            title="Aucune pièce ne correspond à ces critères combinés"
            description="Essayez d’élargir la famille, le budget ou la collection pour retrouver l’ensemble de nos créations gravables."
            actionLabel="Réinitialiser les filtres"
            onAction={handleResetFilters}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-gutter-lg">
            {filteredPieces.map((piece) => (
              <ProductTileCard
                key={piece.id}
                image={piece.image}
                alt={piece.alt}
                kicker={piece.kicker}
                name={piece.name}
                subtitle={piece.subtitle || piece.description}
                price={piece.price}
                engravable={piece.engravable}
                onInspect={() => onOpenPieceDetail(piece)}
                onRetain={() => onRetainPiece(piece)}
                onSelectForEngraving={
                  piece.engravable ? () => onSelectForEngraving(piece) : undefined
                }
              />
            ))}
          </div>
        )}

        {/* Realistic Archive / Unavailable Re-edition Notice */}
        <AtelierUnavailableState
          editionLabel={`Édition Archive · ${CALIBRES.length} calibres actifs`}
          title="Série Centenaire Or Rose 1925 — Attribution close"
          description="Les 12 exemplaires numérotés de l’édition Centenaire Or Rose ont été remis cette saison. Demandez à être prévenu lors de l’ouverture du prochain registre parisien."
          actionLabel="M’avertir de la prochaine série"
          onAction={() =>
            onNotify?.('Votre alerte de réédition Centenaire Or Rose a été notée (démo)')
          }
        />
      </section>
    </main>
  );
}
