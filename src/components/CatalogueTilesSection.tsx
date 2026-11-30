import { useMemo, useState } from 'react';
import {
  AtelierPiece,
  CATALOGUE_TILES,
  PRODUCT_FAMILIES,
  ProductFamily,
} from '../data/atelierCatalog';
import { AtelierImage } from './AtelierImage';

type SortOrder = 'atelier' | 'price-asc' | 'price-desc';

interface CatalogueTilesSectionProps {
  activeFamily: ProductFamily;
  onSelectFamily: (family: ProductFamily) => void;
  onInspectPiece: (piece: AtelierPiece) => void;
  onRetainPiece: (piece: AtelierPiece) => void;
  onSelectForEngraving: (piece: AtelierPiece) => void;
}

export function CatalogueTilesSection({
  activeFamily,
  onSelectFamily,
  onInspectPiece,
  onRetainPiece,
  onSelectForEngraving,
}: CatalogueTilesSectionProps) {
  const [under120Only, setUnder120Only] = useState(false);
  const [engravingOnly, setEngravingOnly] = useState(false);
  const [sortOrder, setSortOrder] = useState<SortOrder>('atelier');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTiles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = CATALOGUE_TILES.filter((piece) => {
      if (activeFamily !== 'toutes' && piece.family !== activeFamily) return false;
      if (under120Only && piece.price >= 120) return false;
      if (engravingOnly && !piece.engravable) return false;
      if (q) {
        const haystack = `${piece.name} ${piece.kicker} ${piece.subtitle || ''} ${piece.description}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortOrder === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortOrder === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeFamily, under120Only, engravingOnly, sortOrder, searchQuery]);

  const resetFilters = () => {
    onSelectFamily('toutes');
    setUnder120Only(false);
    setEngravingOnly(false);
    setSortOrder('atelier');
    setSearchQuery('');
  };

  return (
    <section
      id="catalogue-tiles"
      aria-labelledby="catalogue-heading"
      className="flex flex-col gap-gutter-lg pt-6 border-t border-light-outline-variant"
    >
      {/* Editorial Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
            Catalogue Complet · Affinage
          </span>
          <h2
            id="catalogue-heading"
            className="font-display text-display-md font-semibold text-espresso mt-1"
          >
            Toutes nos créations
          </h2>
        </div>
        <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
          {filteredTiles.length} pièce{filteredTiles.length > 1 ? 's' : ''} présentée
          {filteredTiles.length > 1 ? 's' : ''}
        </span>
      </div>

      {/* Funnel Refinement Toolbar (Familles, Budgets, Recherche) */}
      <div className="flex flex-col gap-4 pb-4 border-b border-light-outline-variant">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Familles de produits"
            className="flex flex-wrap items-center gap-2"
          >
            {PRODUCT_FAMILIES.map((fam) => {
              const isSelected = activeFamily === fam.id;
              return (
                <button
                  key={fam.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectFamily(fam.id)}
                  className={`px-4 py-2 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer ${
                    isSelected
                      ? 'bg-espresso text-ivory'
                      : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-espresso border border-light-outline-variant'
                  }`}
                >
                  {fam.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={under120Only}
              onClick={() => setUnder120Only((prev) => !prev)}
              className={`px-3.5 py-2 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer ${
                under120Only
                  ? 'bg-burgundy text-ivory'
                  : 'bg-ivory text-espresso border border-light-outline-variant hover:border-espresso'
              }`}
            >
              Moins de 120 €
            </button>

            <button
              type="button"
              aria-pressed={engravingOnly}
              onClick={() => setEngravingOnly((prev) => !prev)}
              className={`px-3.5 py-2 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer ${
                engravingOnly
                  ? 'bg-burgundy text-ivory'
                  : 'bg-ivory text-espresso border border-light-outline-variant hover:border-espresso'
              }`}
            >
              Gravure offerte
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-56 max-w-sm">
            <span
              className="material-symbols-outlined text-title-md text-light-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher une montre, flasque, briquet…"
              aria-label="Rechercher dans le catalogue"
              className="w-full pl-10 pr-4 py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-espresso placeholder-light-outline font-body text-body-md focus:border-espresso focus:ring-1 focus:ring-espresso focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 font-label text-label-md text-light-on-surface-variant">
              <span className="whitespace-nowrap">Trier :</span>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                className="px-3.5 py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-espresso font-label text-label-md focus:border-espresso focus:outline-none cursor-pointer"
              >
                <option value="atelier">Sélection de l&apos;atelier</option>
                <option value="price-asc">Tarif croissant</option>
                <option value="price-desc">Tarif décroissant</option>
              </select>
            </label>
          </div>
        </div>
      </div>

      {/* Product Tiles Grid */}
      {filteredTiles.length === 0 ? (
        <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-10 text-center flex flex-col items-center gap-3">
          <p className="font-headline text-headline-md text-espresso">
            Aucune pièce ne correspond à ces critères
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
            Élargissez votre recherche ou réinitialisez les filtres pour retrouver nos 12 créations
            emblématiques.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-1 px-5 py-2.5 rounded-full bg-espresso text-ivory font-label text-label-md hover:bg-light-secondary transition-colors cursor-pointer"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          {filteredTiles.map((piece) => (
            <article
              key={piece.id}
              onClick={() => onInspectPiece(piece)}
              className="group flex flex-col rounded-xl bg-light-surface-container-low border border-light-outline-variant overflow-hidden hover:-translate-y-0.5 hover:border-champagne transition-all duration-surface-enter cursor-pointer"
            >
              <div className="relative aspect-[4/3] bg-espresso overflow-hidden">
                <AtelierImage
                  src={piece.image}
                  alt={piece.alt}
                  fallbackLabel={piece.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent" />
                <button
                  type="button"
                  aria-label={`Retenir ${piece.name}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onRetainPiece(piece);
                  }}
                  className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-ivory text-espresso hover:bg-champagne flex items-center justify-center shadow-md transition-colors duration-state-change cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    add
                  </span>
                </button>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-light-secondary uppercase tracking-wider truncate">
                    {piece.kicker}
                  </span>
                  <h3 className="font-headline text-title-lg font-semibold text-espresso group-hover:text-light-secondary transition-colors">
                    {piece.name}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2">
                    {piece.subtitle || piece.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-light-outline-variant/60">
                  <span className="font-mono text-title-md text-espresso tabular-nums">
                    {piece.price === 0 ? 'Offert' : `${piece.price} €`}
                  </span>
                  {piece.engravable ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectForEngraving(piece);
                      }}
                      className="font-label text-label-md text-light-on-surface-variant hover:text-espresso underline decoration-champagne/70 underline-offset-4 whitespace-nowrap cursor-pointer"
                    >
                      Graver
                    </button>
                  ) : (
                    <span className="font-label text-label-md text-light-on-surface-variant whitespace-nowrap">
                      Écrin inclus
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
