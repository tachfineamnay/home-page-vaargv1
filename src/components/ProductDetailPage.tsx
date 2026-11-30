import { useState } from 'react';
import { AtelierPiece, BagItem, IMAGES, LensCategory } from '../data/atelierCatalog';
import { AtelierImage } from './AtelierImage';

const FINISH_OPTIONS = ['Bronze satiné', 'Laiton brossé', 'Noir canon'] as const;

interface ProductDetailPageProps {
  piece: AtelierPiece;
  monogram: string;
  onChangeMonogram: (value: string) => void;
  onAddConfiguredToBag: (entries: Omit<BagItem, 'quantity'>[], notice: string) => void;
  onNavigateBackToAtelier: (lens?: LensCategory) => void;
  onOpenSalonPrive: () => void;
}

export function ProductDetailPage({
  piece,
  monogram,
  onChangeMonogram,
  onAddConfiguredToBag,
  onNavigateBackToAtelier,
  onOpenSalonPrive,
}: ProductDetailPageProps) {
  const isOpera = piece.id === 'opera-squelette';
  const [selectedFinish, setSelectedFinish] = useState<string>(FINISH_OPTIONS[0]);
  const [includeChain, setIncludeChain] = useState(true);
  const [includeBox, setIncludeBox] = useState(false);
  const [addedToBag, setAddedToBag] = useState(false);

  const heroImage = isOpera ? IMAGES.pdpOperaWatch : piece.image;
  const total = piece.price + (includeChain ? 35 : 0) + (includeBox ? 45 : 0);
  const cleanMonogram = monogram.trim() || 'R.M. · 1976';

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
        monogram: piece.engravable ? cleanMonogram : undefined,
        detail: `${selectedFinish} · ${piece.subtitle || piece.kicker}`,
      },
    ];

    if (includeChain) {
      entries.push({
        id: 'chaine-albert',
        name: 'Chaîne Albert laiton doré',
        price: 35,
        detail: 'Fermoir T d’époque',
      });
    }

    if (includeBox) {
      entries.push({
        id: 'ecrin-acajou-cire',
        name: 'Écrin acajou & sceau de cire',
        price: 45,
        detail: 'Présentation scellée à Paris',
      });
    }

    onAddConfiguredToBag(
      entries,
      `${piece.bagLabel} (${total} €) retenu dans votre coffret`
    );
    setAddedToBag(true);
    window.setTimeout(() => setAddedToBag(false), 2400);
  };

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-gutter-xl pt-gutter-xl pb-20 flex flex-col gap-section">
      {/* Breadcrumb */}
      <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-2 text-light-on-surface-variant">
        <button
          type="button"
          onClick={() => onNavigateBackToAtelier('all')}
          className="font-label text-label-md hover:text-espresso transition-colors cursor-pointer"
        >
          Atelier
        </button>
        <span className="text-champagne" aria-hidden="true">
          /
        </span>
        <button
          type="button"
          onClick={() => onNavigateBackToAtelier(breadcrumbLens)}
          className="font-label text-label-md hover:text-espresso transition-colors cursor-pointer"
        >
          {breadcrumbCategory}
        </button>
        <span className="text-champagne" aria-hidden="true">
          /
        </span>
        <span className="font-label text-label-md text-espresso">{piece.name}</span>
      </nav>

      {/* Asymmetric 7 + 5 Bento Product Showcase */}
      <section
        aria-label={`Présentation ${piece.name}`}
        className="grid grid-cols-12 gap-gutter-xl items-start"
      >
        {/* Left 7 Cols: Gallery Bento */}
        <div className="col-span-12 lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-espresso">
            <AtelierImage
              src={heroImage}
              alt={piece.alt}
              showFallbackLabel={false}
              className="w-full h-full object-cover"
            />
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-ivory/95 text-espresso font-mono text-mono-sm">
              {badgeText}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-espresso">
              <AtelierImage
                src={IMAGES.pdpEngravingBack}
                alt="Gravure pointe diamant sur le dos du boîtier"
                showFallbackLabel={false}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                <span id="pdp-mono-preview" className="font-display text-title-lg text-ivory italic">
                  {cleanMonogram}
                </span>
                <span className="font-mono text-mono-sm text-dark-secondary shrink-0">48h</span>
              </div>
            </div>

            <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-espresso">
              <AtelierImage
                src={IMAGES.pdpCoffretBox}
                alt="Coffret Acajou et Chaîne Albert"
                showFallbackLabel={false}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 font-label text-label-md text-ivory">
                Écrin acajou &amp; cire
              </span>
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Editorial Specs, Engraving & Configuration */}
        <div className="col-span-12 lg:col-span-5 rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-xl flex flex-col gap-6">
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

          {/* Finish Selector */}
          <div className="flex flex-col gap-2 pt-3 border-t border-light-outline-variant">
            <span className="font-label text-label-md text-espresso uppercase tracking-wider">
              Finition du boîtier
            </span>
            <div className="flex flex-wrap gap-2">
              {FINISH_OPTIONS.map((finish) => {
                const isSelected = selectedFinish === finish;
                return (
                  <button
                    key={finish}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedFinish(finish)}
                    className={`px-3.5 py-1.5 rounded-full font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                      isSelected
                        ? 'bg-espresso text-ivory'
                        : 'bg-ivory border border-light-outline-variant text-espresso hover:border-champagne'
                    }`}
                  >
                    {finish}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Engraving Input */}
          <div className="flex flex-col gap-2 pt-3 border-t border-light-outline-variant">
            <label
              htmlFor="pdp-mono-input"
              className="font-label text-label-md text-espresso uppercase tracking-wider"
            >
              Gravure offerte (16 car. max)
            </label>
            <input
              id="pdp-mono-input"
              type="text"
              maxLength={16}
              value={monogram}
              onChange={(e) => onChangeMonogram(e.target.value)}
              className="w-full px-4 py-2.5 rounded-full bg-ivory border border-light-outline-variant text-espresso font-body text-body-md focus:border-espresso focus:ring-1 focus:ring-espresso focus:outline-none"
            />
          </div>

          {/* Companion Options */}
          <div className="flex flex-col gap-2.5 pt-3 border-t border-light-outline-variant">
            <label className="flex items-center justify-between p-3 rounded-xl bg-ivory border border-light-outline-variant cursor-pointer hover:border-champagne transition-colors">
              <span className="flex items-center gap-2.5">
                <input
                  id="opt-chain"
                  type="checkbox"
                  checked={includeChain}
                  onChange={(e) => setIncludeChain(e.target.checked)}
                  className="w-4 h-4 text-espresso rounded border-light-outline-variant focus:ring-espresso"
                />
                <span className="font-body text-body-md text-espresso">
                  Chaîne Albert laiton doré
                </span>
              </span>
              <span className="font-mono text-mono-sm text-espresso tabular-nums">+ 35 €</span>
            </label>
            <label className="flex items-center justify-between p-3 rounded-xl bg-ivory border border-light-outline-variant cursor-pointer hover:border-champagne transition-colors">
              <span className="flex items-center gap-2.5">
                <input
                  id="opt-box"
                  type="checkbox"
                  checked={includeBox}
                  onChange={(e) => setIncludeBox(e.target.checked)}
                  className="w-4 h-4 text-espresso rounded border-light-outline-variant focus:ring-espresso"
                />
                <span className="font-body text-body-md text-espresso">
                  Écrin acajou &amp; sceau de cire
                </span>
              </span>
              <span className="font-mono text-mono-sm text-espresso tabular-nums">+ 45 €</span>
            </label>
          </div>

          {/* Primary CTA */}
          <div className="flex flex-col gap-2.5 pt-2">
            <button
              type="button"
              id="pdp-add"
              onClick={handleAddConfigured}
              className="w-full py-3.5 rounded-full bg-espresso text-ivory hover:bg-light-secondary font-label text-label-lg transition-colors duration-state-change cursor-pointer"
            >
              {addedToBag ? 'Retenu dans votre coffret' : `Ajouter au coffret · ${total} €`}
            </button>
            <button
              type="button"
              onClick={onOpenSalonPrive}
              className="w-full py-2.5 rounded-full bg-ivory border border-light-outline-variant hover:border-champagne text-center font-label text-label-md text-espresso transition-colors duration-state-change cursor-pointer"
            >
              Demander conseil au Personal Shopper
            </button>
          </div>
        </div>
      </section>

      {/* HOROLOGICAL SPECIFICATIONS */}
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
