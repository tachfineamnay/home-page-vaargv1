import { useMemo, useState } from 'react';
import {
  AtelierPiece,
  CATALOGUE_TILES,
  PRODUCT_FAMILIES,
  ProductFamily,
} from '../data/atelierCatalog';
import {
  AtelierEmptyState,
  CatalogFilterBar,
  CatalogSortOrder,
  ProductTileCard,
  ToggleChip,
} from '../design-system';

const COLLECTION_FILTERS = ['Toutes', '50 ans', 'Mariage', 'Collection', 'Sous 120 €'] as const;

interface CatalogueTilesSectionProps {
  activeFamily: ProductFamily;
  onSelectFamily: (family: ProductFamily) => void;
  activeCollection?: string;
  onSelectCollection?: (collection: string) => void;
  onInspectPiece: (piece: AtelierPiece) => void;
  onRetainPiece: (piece: AtelierPiece) => void;
  onSelectForEngraving: (piece: AtelierPiece) => void;
}

export function CatalogueTilesSection({
  activeFamily,
  onSelectFamily,
  activeCollection,
  onSelectCollection,
  onInspectPiece,
  onRetainPiece,
  onSelectForEngraving,
}: CatalogueTilesSectionProps) {
  const [localCollection, setLocalCollection] = useState<string>('Toutes');
  const [under120Only, setUnder120Only] = useState(false);
  const [engravingOnly, setEngravingOnly] = useState(false);
  const [sortOrder, setSortOrder] = useState<CatalogSortOrder>('atelier');
  const [searchQuery, setSearchQuery] = useState('');

  const selectedCollection = activeCollection ?? localCollection;
  const setCollection = onSelectCollection ?? setLocalCollection;

  const filteredTiles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = CATALOGUE_TILES.filter((piece) => {
      if (activeFamily !== 'toutes' && piece.family !== activeFamily) return false;
      if (selectedCollection !== 'Toutes' && !piece.occasions.includes(selectedCollection)) {
        return false;
      }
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
  }, [activeFamily, selectedCollection, under120Only, engravingOnly, sortOrder, searchQuery]);

  const resetFilters = () => {
    onSelectFamily('toutes');
    setCollection('Toutes');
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
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
            Collections &amp; Catalogue · Affinage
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

      <div className="flex flex-wrap items-center gap-2">
        <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-wider mr-1">
          Collections :
        </span>
        {COLLECTION_FILTERS.map((col) => (
          <ToggleChip
            key={col}
            tone="burgundy"
            pressed={selectedCollection === col}
            onClick={() => setCollection(col)}
          >
            {col === 'Toutes' ? 'Toutes les collections' : col}
          </ToggleChip>
        ))}
      </div>

      <CatalogFilterBar
        families={PRODUCT_FAMILIES}
        activeFamily={activeFamily}
        onSelectFamily={onSelectFamily}
        under120Only={under120Only}
        onToggleUnder120={() => setUnder120Only((prev) => !prev)}
        engravingOnly={engravingOnly}
        onToggleEngraving={() => setEngravingOnly((prev) => !prev)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sortOrder={sortOrder}
        onSortChange={setSortOrder}
      />

      {filteredTiles.length === 0 ? (
        <AtelierEmptyState
          title="Aucune pièce ne correspond à ces critères"
          description="Élargissez votre recherche ou réinitialisez les filtres pour retrouver nos 12 créations emblématiques."
          actionLabel="Réinitialiser les filtres"
          onAction={resetFilters}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          {filteredTiles.map((piece) => (
            <ProductTileCard
              key={piece.id}
              image={piece.image}
              alt={piece.alt}
              kicker={piece.kicker}
              name={piece.name}
              subtitle={piece.subtitle || piece.description}
              price={piece.price}
              badgeText={selectedCollection !== 'Toutes' ? selectedCollection : undefined}
              engravable={piece.engravable}
              onInspect={() => onInspectPiece(piece)}
              onRetain={() => onRetainPiece(piece)}
              onSelectForEngraving={() => onSelectForEngraving(piece)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
