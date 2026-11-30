import { useMemo, useState } from 'react';
import { AtelierPiece, BagItem, IMAGES, LensCategory } from '../data/atelierCatalog';
import {
  AtelierBreadcrumb,
  AtelierChoiceControl,
  AtelierInput,
  Button,
  ProductGallery,
  ToggleChip,
} from '../design-system';
import {
  ENGRAVING_PLACEMENTS,
  ENGRAVING_STYLES,
  EngravingPlacementId,
  EngravingStyleId,
  getCompatibleAccessoriesForPiece,
} from '../utils/shopperEngine';

const FINISH_OPTIONS = ['Bronze satiné', 'Laiton brossé', 'Noir canon'] as const;

interface ProductDetailPageProps {
  piece: AtelierPiece;
  monogram: string;
  onChangeMonogram: (value: string) => void;
  engravingStyle?: EngravingStyleId;
  onChangeEngravingStyle?: (style: EngravingStyleId) => void;
  engravingPlacement?: EngravingPlacementId;
  onChangeEngravingPlacement?: (placement: EngravingPlacementId) => void;
  onAddConfiguredToBag: (entries: Omit<BagItem, 'quantity'>[], notice: string) => void;
  onNavigateBackToAtelier: (lens?: LensCategory) => void;
  onOpenSalonPrive: () => void;
}

export function ProductDetailPage({
  piece,
  monogram,
  onChangeMonogram,
  engravingStyle = 'classique',
  onChangeEngravingStyle,
  engravingPlacement = 'dos',
  onChangeEngravingPlacement,
  onAddConfiguredToBag,
  onNavigateBackToAtelier,
  onOpenSalonPrive,
}: ProductDetailPageProps) {
  const isOpera = piece.id === 'opera-squelette';
  const [selectedFinish, setSelectedFinish] = useState<string>(FINISH_OPTIONS[0]);
  const compatibleAccessories = useMemo(() => getCompatibleAccessoriesForPiece(piece), [piece]);
  const [selectedAccMap, setSelectedAccMap] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    compatibleAccessories.forEach((acc, idx) => {
      initial[acc.id] = idx === 0;
    });
    return initial;
  });
  const [addedToBag, setAddedToBag] = useState(false);

  const heroImage = isOpera ? IMAGES.pdpOperaWatch : piece.image;
  const selectedAccessories = compatibleAccessories.filter((acc) => selectedAccMap[acc.id]);
  const accessoriesTotal = selectedAccessories.reduce((sum, acc) => sum + acc.price, 0);
  const total = piece.price + accessoriesTotal;
  const cleanMonogram = monogram.trim() || 'R.M. · 1976';

  const activeStyleMeta =
    ENGRAVING_STYLES.find((s) => s.id === engravingStyle) || ENGRAVING_STYLES[0];
  const activePlacementMeta =
    ENGRAVING_PLACEMENTS.find((p) => p.id === engravingPlacement) || ENGRAVING_PLACEMENTS[0];

  const breadcrumbCategory = piece.lenses.includes('horlogerie')
    ? 'Horlogerie'
    : piece.lenses.includes('flamme')
    ? 'Flamme & Plume'
    : 'Cadeaux';
  const breadcrumbLens: LensCategory = piece.lenses[0] || 'all';

  const refCode = isOpera ? 'HORLOGERIE · RÉF. OP-1927' : `${piece.kicker.toUpperCase()} · ATELIER PARIS`;
  const badgeText = isOpera
    ? 'Calibre apparent · 47 mm'
    : piece.specs[0] || piece.subtitle || piece.kicker;
  const editorialCopy = isOpera
    ? 'Mouvement mécanique à remontage manuel visible des deux faces, chiffres romains sculptés et boîtier en laiton patiné prêt à recevoir vos initiales.'
    : piece.description;

  const specColumns = isOpera
    ? [
        { label: 'Mouvement', title: 'Squelette manuel', detail: 'Réserve de marche 38h' },
        { label: 'Boîtier', title: '47 mm · 12 mm', detail: 'Verre minéral bombé' },
        { label: 'Atelier Paris', title: 'Pointe diamant', detail: 'Expédition sous 48h' },
        { label: 'Garantie', title: '5 ans Maison', detail: 'Certificat numéroté' },
      ]
    : [
        { label: 'Spécification', title: piece.specs[0] || piece.kicker, detail: piece.subtitle || 'Édition Atelier' },
        { label: 'Matériaux', title: piece.specs[1] || 'Laiton & finitions main', detail: 'Contrôle à Paris' },
        { label: 'Atelier Paris', title: piece.engravable ? 'Pointe diamant' : 'Sceau de cire', detail: 'Expédition sous 48h' },
        { label: 'Garantie', title: '5 ans Maison', detail: 'Certificat numéroté' },
      ];

  const handleAddConfigured = () => {
    const entries: Omit<BagItem, 'quantity'>[] = [
      {
        id: piece.id,
        name: piece.bagLabel,
        price: piece.price,
        monogram: piece.engravable
          ? `${cleanMonogram} (${activeStyleMeta.label} · ${activePlacementMeta.label})`
          : undefined,
        detail: `${selectedFinish} · ${piece.subtitle || piece.kicker}`,
      },
    ];

    selectedAccessories.forEach((acc) => {
      entries.push({
        id: acc.id,
        name: acc.label,
        price: acc.price,
        detail: acc.detail,
      });
    });

    onAddConfiguredToBag(
      entries,
      `${piece.bagLabel} (${total} €) retenu dans votre coffret`
    );
    setAddedToBag(true);
    window.setTimeout(() => setAddedToBag(false), 2400);
  };

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-gutter-xl pt-gutter-xl pb-20 flex flex-col gap-section">
      <AtelierBreadcrumb
        items={[
          { label: 'Atelier', onClick: () => onNavigateBackToAtelier('all') },
          { label: breadcrumbCategory, onClick: () => onNavigateBackToAtelier(breadcrumbLens) },
          { label: piece.name },
        ]}
      />

      <section
        aria-label={`Présentation ${piece.name}`}
        className="grid grid-cols-12 gap-gutter-xl items-start"
      >
        <ProductGallery
          className="col-span-12 lg:col-span-7"
          heroImage={heroImage}
          heroAlt={piece.alt}
          heroBadge={badgeText}
          engravingImage={IMAGES.pdpEngravingBack}
          monogramPreview={`${cleanMonogram} · ${activePlacementMeta.label}`}
          monogramPreviewId="pdp-mono-preview"
          coffretImage={IMAGES.pdpCoffretBox}
        />

        <div className="col-span-12 lg:col-span-5 rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-xl flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-widest">
              {refCode}
            </span>
            <h1 className="font-display text-[28px] leading-[34px] sm:text-display-md font-bold text-espresso">
              {piece.name}
            </h1>
            <div className="flex flex-wrap items-baseline gap-3 pt-1">
              <span
                id="pdp-price"
                className="font-display text-headline-lg font-semibold text-espresso tabular-nums"
              >
                {total} €
              </span>
              <span className="font-label text-label-md text-light-on-surface-variant">
                Gravure pointe diamant offerte
              </span>
            </div>
          </div>

          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {editorialCopy}
          </p>

          <div className="flex flex-col gap-2 pt-3 border-t border-light-outline-variant">
            <span className="font-label text-label-md text-espresso uppercase tracking-wider">
              Finition du boîtier
            </span>
            <div className="flex flex-wrap gap-2">
              {FINISH_OPTIONS.map((finish) => (
                <ToggleChip
                  key={finish}
                  pressed={selectedFinish === finish}
                  onClick={() => setSelectedFinish(finish)}
                >
                  {finish}
                </ToggleChip>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-3 border-t border-light-outline-variant">
            <AtelierInput
              id="pdp-mono-input"
              type="text"
              maxLength={16}
              label="Gravure offerte (16 car. max)"
              showCharCount
              value={monogram}
              onChange={(e) => onChangeMonogram(e.target.value)}
            />

            {onChangeEngravingStyle && (
              <div className="flex flex-wrap gap-1.5">
                {ENGRAVING_STYLES.map((st) => (
                  <ToggleChip
                    key={st.id}
                    pressed={engravingStyle === st.id}
                    onClick={() => onChangeEngravingStyle(st.id)}
                  >
                    {st.label}
                  </ToggleChip>
                ))}
              </div>
            )}

            {onChangeEngravingPlacement && (
              <div className="flex flex-wrap gap-1.5">
                {ENGRAVING_PLACEMENTS.map((pl) => (
                  <ToggleChip
                    key={pl.id}
                    tone="burgundy"
                    pressed={engravingPlacement === pl.id}
                    onClick={() => onChangeEngravingPlacement(pl.id)}
                  >
                    {pl.label}
                  </ToggleChip>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2.5 pt-3 border-t border-light-outline-variant">
            <span className="font-label text-label-md text-espresso uppercase tracking-wider">
              Accessoires compatibles · Coffret
            </span>
            {compatibleAccessories.map((acc) => (
              <AtelierChoiceControl
                key={acc.id}
                id={`opt-${acc.id}`}
                type="checkbox"
                compact
                checked={Boolean(selectedAccMap[acc.id])}
                onChange={(checked) =>
                  setSelectedAccMap((prev) => ({ ...prev, [acc.id]: checked }))
                }
                label={acc.label}
                sublabel={acc.detail}
                trailingLabel={`+ ${acc.price} €`}
              />
            ))}
          </div>

          <div className="flex flex-col gap-2.5 pt-2">
            <Button
              id="pdp-add"
              variant="primary"
              size="lg"
              fullWidth
              onClick={handleAddConfigured}
            >
              {addedToBag ? 'Retenu dans votre coffret' : `Ajouter au coffret · ${total} €`}
            </Button>
            <Button variant="secondary" size="md" fullWidth onClick={onOpenSalonPrive}>
              Demander conseil au Personal Shopper
            </Button>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="specs-heading"
        className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-xl grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        {specColumns.map((col, idx) => (
          <div key={col.label}>
            <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-widest">
              {col.label}
            </span>
            {idx === 0 ? (
              <h2
                id="specs-heading"
                className="font-headline text-title-lg font-semibold text-espresso mt-1"
              >
                {col.title}
              </h2>
            ) : (
              <p className="font-headline text-title-lg font-semibold text-espresso mt-1">
                {col.title}
              </p>
            )}
            <p className="font-body text-body-md text-light-on-surface-variant">{col.detail}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
