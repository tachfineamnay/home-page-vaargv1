import { useState } from 'react';
import { BagItem, IMAGES } from '../data/atelierCatalog';
import { AtelierImage } from './AtelierImage';

type VaultFilter = 'all' | 'horlogerie' | 'coffrets' | 'atelier';

interface VaultCardItem {
  id: string;
  archiveLabel: string;
  editionBadge: string;
  title: string;
  subtitle: string;
  price: number;
  priceDisplay: string;
  category: Exclude<VaultFilter, 'all'>;
  image: string;
  alt: string;
  ctaLabel: string;
}

const VAULT_FILTERS: { id: VaultFilter; label: string }[] = [
  { id: 'all', label: 'Toutes les archives' },
  { id: 'horlogerie', label: 'Horlogerie numérotée' },
  { id: 'coffrets', label: 'Coffrets historiques' },
  { id: 'atelier', label: 'Orfèvrerie & gravure' },
];

const VAULT_CARDS: VaultCardItem[] = [
  {
    id: 'vault-diplomatique',
    archiveLabel: 'Coffret Série Diplomatique N° 03/10',
    editionBadge: 'N° 03 / 10',
    title: 'Coffret Série Diplomatique',
    subtitle: 'Acajou massif, montre & briquet assortis',
    price: 420,
    priceDisplay: '420 €',
    category: 'coffrets',
    image: IMAGES.salonCoffret,
    alt: 'Coffret Série Diplomatique',
    ctaLabel: 'Retenir au dossier',
  },
  {
    id: 'vault-briquet-champagne',
    archiveLabel: 'Briquet Guilloché Champagne N° 14/25',
    editionBadge: 'N° 14 / 25',
    title: 'Briquet Guilloché Champagne',
    subtitle: 'Laiton massif ciselé à Paris',
    price: 245,
    priceDisplay: '245 €',
    category: 'atelier',
    image: IMAGES.salonLighter,
    alt: 'Briquet Guilloché Or Champagne',
    ctaLabel: 'Retenir au dossier',
  },
  {
    id: 'vault-plume-montparnasse',
    archiveLabel: 'Plume Montparnasse Laque N° 09/20',
    editionBadge: 'N° 09 / 20',
    title: 'Plume Montparnasse Laque',
    subtitle: 'Plume or 18 carats & bague gravée',
    price: 290,
    priceDisplay: '290 €',
    category: 'atelier',
    image: IMAGES.vaultPlume,
    alt: 'Plume Montparnasse Laque Noire',
    ctaLabel: 'Retenir au dossier',
  },
  {
    id: 'vault-flasque-sellier',
    archiveLabel: 'Flasque Saint-Germain Sellier N° 11/30',
    editionBadge: 'N° 11 / 30',
    title: 'Flasque Saint-Germain Sellier',
    subtitle: 'Cuir pleine fleur patiné main',
    price: 195,
    priceDisplay: '195 €',
    category: 'coffrets',
    image: IMAGES.vaultFlask,
    alt: 'Flasque Saint-Germain Sellier',
    ctaLabel: 'Retenir au dossier',
  },
  {
    id: 'vault-parure-albert',
    archiveLabel: 'Parure Albert & Onyx N° 05/15',
    editionBadge: 'N° 05 / 15',
    title: 'Parure Albert & Onyx',
    subtitle: 'Chaîne double maillon & boutons',
    price: 165,
    priceDisplay: '165 €',
    category: 'horlogerie',
    image: IMAGES.vaultOnyx,
    alt: 'Parure Albert et Onyx',
    ctaLabel: 'Retenir au dossier',
  },
  {
    id: 'vault-monogramme-orfevre',
    archiveLabel: "Monogramme d'Orfèvre Sur-Mesure",
    editionBadge: 'Sur commande',
    title: "Monogramme d'Orfèvre",
    subtitle: 'Armoiries ou calligraphie au burin',
    price: 0,
    priceDisplay: 'Inclus',
    category: 'atelier',
    image: IMAGES.salonEngraving,
    alt: "Monogramme d'Orfèvre Sur-Mesure",
    ctaLabel: 'Joindre au dossier',
  },
];

interface CoffreArchivesPageProps {
  monogram: string;
  onReserveArchive: (entry: Omit<BagItem, 'quantity'>, notice: string) => void;
  onOpenSalonPrive: () => void;
}

export function CoffreArchivesPage({
  monogram,
  onReserveArchive,
  onOpenSalonPrive,
}: CoffreArchivesPageProps) {
  const [activeFilter, setActiveFilter] = useState<VaultFilter>('all');
  const [reservedIds, setReservedIds] = useState<Record<string, boolean>>({});
  const [dossierCount, setDossierCount] = useState(1);
  const [lastReservedName, setLastReservedName] = useState<string | null>(null);

  const visibleCards = VAULT_CARDS.filter(
    (card) => activeFilter === 'all' || card.category === activeFilter
  );

  const handleReserve = (
    id: string,
    archiveLabel: string,
    price: number,
    detail: string
  ) => {
    setReservedIds((prev) => ({ ...prev, [id]: true }));
    setDossierCount((prev) => prev + 1);
    setLastReservedName(archiveLabel);
    onReserveArchive(
      {
        id,
        name: archiveLabel,
        price,
        monogram: monogram || 'R.M. · 1976',
        detail,
      },
      `${archiveLabel} ajouté au dossier`
    );
  };

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-gutter-xl pt-gutter-xl pb-20 flex flex-col gap-section">
      {/* Editorial Vault Header & Filter Strip */}
      <section
        aria-label="Introduction du Coffre d'Archives"
        className="flex flex-col gap-6 border-b border-light-outline-variant pb-6"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums tracking-wider">
                COFFRE D&apos;ARCHIVES · RUE SAINT-HONORÉ
              </span>
              <span className="h-px w-10 bg-champagne" aria-hidden="true" />
              <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-widest">
                Éditions Numérotées
              </span>
            </div>
            <h1 className="font-display text-[36px] leading-[42px] sm:text-display-lg font-bold text-espresso text-balance">
              Pièces d&apos;archive &amp;{' '}
              <em className="italic text-burgundy font-semibold">acquisitions.</em>
            </h1>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
            Séries confidentielles numérotées à la main, accompagnées de leur certificat
            d&apos;atelier et gravées à vos initiales avant remise en coffret.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {VAULT_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-1.5 rounded-full font-label text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-espresso text-ivory'
                    : 'bg-light-surface-container-low text-espresso border border-light-outline-variant hover:border-champagne'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* HERO ARCHIVE DOSSIER (Asymmetric 7 + 5 Split) */}
      <section
        aria-label="Pièce d'archive majeure"
        className="grid grid-cols-12 gap-gutter-lg items-stretch"
      >
        <article className="col-span-12 lg:col-span-7 group relative rounded-xl overflow-hidden bg-espresso min-h-96 flex flex-col justify-end">
          <AtelierImage
            src={IMAGES.salonOperaWatch}
            alt="Calibre Concorde Édition Centenaire"
            showFallbackLabel={false}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/60 to-transparent" />
          <div className="relative p-gutter-xl flex items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-mono-sm text-dark-secondary uppercase tracking-widest">
                ARCHIVE N° 07 / 12 · SAVONNETTE
              </span>
              <h2 className="font-display text-[28px] leading-[34px] sm:text-display-md font-semibold text-ivory">
                Concorde Centenaire
              </h2>
              <span className="font-body text-body-md text-ivory/90">
                17 rubis mécaniques · Boîtier bronze patiné &amp; verre saphir
              </span>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-ivory/15 border border-champagne/40 font-mono text-mono-sm text-ivory tabular-nums shrink-0">
              640 €
            </span>
          </div>
        </article>

        <div className="col-span-12 lg:col-span-5 rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-xl flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-widest">
              Dossier de Provenance
            </span>
            <h3 className="font-headline text-headline-lg font-semibold text-espresso">
              Attribution sur-mesure
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Chaque pièce du Coffre d&apos;Archives est vérifiée par notre maître horloger,
              numérotée au poinçon et scellée à la cire bordeaux avant expédition sécurisée.
            </p>
          </div>

          <dl className="flex flex-col gap-3 py-4 border-y border-light-outline-variant">
            <div className="flex items-center justify-between gap-4">
              <dt className="font-label text-label-md text-light-on-surface-variant">
                Tirage limité
              </dt>
              <dd className="font-mono text-mono-sm text-espresso tabular-nums">
                12 exemplaires · Paris
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="font-label text-label-md text-light-on-surface-variant">
                Gravure d&apos;atelier
              </dt>
              <dd className="font-mono text-mono-sm text-espresso">Offerte · Pointe diamant</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="font-label text-label-md text-light-on-surface-variant">
                Certificat
              </dt>
              <dd className="font-mono text-mono-sm text-espresso">Signé &amp; numéroté</dd>
            </div>
          </dl>

          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() =>
                handleReserve(
                  'archive-concorde-centenaire',
                  'Concorde Centenaire N° 07/12',
                  640,
                  'Archive N° 07/12 · Certificat signé'
                )
              }
              className="w-full py-3 rounded-full bg-espresso text-ivory hover:bg-light-secondary font-label text-label-lg transition-colors duration-state-change cursor-pointer"
            >
              {reservedIds['archive-concorde-centenaire']
                ? 'Retenu au dossier'
                : "Demander l'attribution privée"}
            </button>
            <button
              type="button"
              onClick={onOpenSalonPrive}
              className="w-full py-2.5 rounded-full bg-ivory border border-light-outline-variant hover:border-champagne text-center font-label text-label-md text-espresso transition-colors duration-state-change cursor-pointer"
            >
              Consulter le Personal Shopper
            </button>
          </div>
        </div>
      </section>

      {/* CURATED ARCHIVE COLLECTION GRID */}
      <section aria-labelledby="archive-grid-heading" className="flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-light-outline-variant pb-4">
          <div>
            <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-widest">
              Sélection Conservée
            </span>
            <h2
              id="archive-grid-heading"
              className="font-display text-display-md font-semibold text-espresso mt-1"
            >
              Pièces numérotées du coffre
            </h2>
          </div>
          <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
            {visibleCards.length} série{visibleCards.length > 1 ? 's' : ''} disponible
            {visibleCards.length > 1 ? 's' : ''}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl">
          {visibleCards.map((card) => {
            const isReserved = Boolean(reservedIds[card.id]);
            return (
              <article key={card.id} className="flex flex-col gap-3 group">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-espresso">
                  <AtelierImage
                    src={card.image}
                    alt={card.alt}
                    fallbackLabel={card.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-ivory/95 text-espresso font-mono text-mono-sm tabular-nums">
                    {card.editionBadge}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-headline text-title-lg font-semibold text-espresso">
                      {card.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {card.subtitle}
                    </p>
                  </div>
                  <span className="font-mono text-mono-sm text-espresso tabular-nums shrink-0 pt-1">
                    {card.priceDisplay}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleReserve(card.id, card.archiveLabel, card.price, card.subtitle)
                  }
                  className={`self-start px-4 py-1.5 rounded-full border font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                    isReserved
                      ? 'bg-espresso text-ivory border-espresso'
                      : 'bg-light-surface-container-low hover:bg-espresso text-espresso hover:text-ivory border-light-outline-variant'
                  }`}
                >
                  {isReserved ? 'Retenu au dossier' : card.ctaLabel}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* PROVENANCE & ATTRIBUTION LEDGER */}
      <section
        id="vault-ledger"
        aria-labelledby="ledger-heading"
        className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-xl flex flex-col gap-6"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-light-outline-variant pb-4">
          <div>
            <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-widest">
              Registre d&apos;Acquisition
            </span>
            <h2
              id="ledger-heading"
              className="font-display text-headline-lg font-semibold text-espresso mt-1"
            >
              Certificats &amp; disponibilités
            </h2>
          </div>
          <span id="dossier-status" className="font-mono text-mono-sm text-espresso tabular-nums">
            {lastReservedName
              ? `${dossierCount} pièces retenues · Dernière : ${lastReservedName}`
              : '1 pièce retenue dans votre dossier'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-1">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-mono-sm text-light-on-surface-variant">RÉF. 07/12</span>
            <span className="font-headline text-title-lg font-semibold text-espresso">
              Concorde Centenaire
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">
              Disponible · Paris
            </span>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-mono-sm text-light-on-surface-variant">RÉF. 03/10</span>
            <span className="font-headline text-title-lg font-semibold text-espresso">
              Série Diplomatique
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">
              Disponible · 2 coffrets
            </span>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-mono-sm text-light-on-surface-variant">RÉF. 14/25</span>
            <span className="font-headline text-title-lg font-semibold text-espresso">
              Guilloché Champagne
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">
              Disponible · Gravure 48h
            </span>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-mono-sm text-light-on-surface-variant">RÉF. 09/20</span>
            <span className="font-headline text-title-lg font-semibold text-espresso">
              Montparnasse Laque
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">
              Dernier exemplaire
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
