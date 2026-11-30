'use client';

import { AtelierInput, AtelierSelect } from '../primitives/Input';
import { FilterTabGroup, FilterTabOption, ToggleChip } from '../primitives/Tabs';

export type CatalogSortOrder = 'atelier' | 'price-asc' | 'price-desc';

export interface CatalogFilterBarProps<T extends string = string> {
  families: FilterTabOption<T>[];
  activeFamily: T;
  onSelectFamily: (family: T) => void;
  under120Only: boolean;
  onToggleUnder120: () => void;
  engravingOnly: boolean;
  onToggleEngraving: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  sortOrder: CatalogSortOrder;
  onSortChange: (order: CatalogSortOrder) => void;
}

export function CatalogFilterBar<T extends string = string>({
  families,
  activeFamily,
  onSelectFamily,
  under120Only,
  onToggleUnder120,
  engravingOnly,
  onToggleEngraving,
  searchQuery,
  onSearchChange,
  sortOrder,
  onSortChange,
}: CatalogFilterBarProps<T>) {
  return (
    <div className="flex flex-col gap-4 pb-4 border-b border-light-outline-variant">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <FilterTabGroup
          ariaLabel="Familles de produits"
          options={families}
          activeId={activeFamily}
          onSelect={onSelectFamily}
        />

        <div className="flex flex-wrap items-center gap-2">
          <ToggleChip
            tone="burgundy"
            pressed={under120Only}
            onClick={onToggleUnder120}
            className="py-2"
          >
            Moins de 120 €
          </ToggleChip>
          <ToggleChip
            tone="burgundy"
            pressed={engravingOnly}
            onClick={onToggleEngraving}
            className="py-2"
          >
            Gravure offerte
          </ToggleChip>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex-1 min-w-56 max-w-sm">
          <AtelierInput
            type="search"
            surface="sandstone"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Rechercher une montre, flasque, briquet…"
            aria-label="Rechercher dans le catalogue"
            leadingIcon={
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                search
              </span>
            }
          />
        </div>

        <AtelierSelect
          label="Trier :"
          value={sortOrder}
          onChange={(e) => onSortChange(e.target.value as CatalogSortOrder)}
        >
          <option value="atelier">Sélection de l&apos;atelier</option>
          <option value="price-asc">Tarif croissant</option>
          <option value="price-desc">Tarif décroissant</option>
        </AtelierSelect>
      </div>
    </div>
  );
}
