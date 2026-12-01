import { LENS_OPTIONS, LensCategory } from '../data/atelierCatalog';
import { MaisonMark } from '../design-system';

export type AppPage =
  | 'atelier'
  | 'catalogue'
  | 'comparatif'
  | 'salon-prive'
  | 'coffre-archives'
  | 'produit-detail'
  | 'mon-coffret'
  | 'connexion'
  | 'concierge'
  | 'design-system';

interface LiquidHeaderProps {
  activePage: AppPage;
  onNavigatePage: (page: AppPage, anchorId?: string) => void;
  activeLens: LensCategory;
  onSelectLens: (lens: LensCategory) => void;
  contextBadge: string;
  bagCount: number;
  isScrolled: boolean;
  isAuthenticated?: boolean;
  memberBadgeLabel?: string;
  onOpenAccount?: () => void;
  onOpenBag: () => void;
}

const ATELIER_HEADER_LENSES = LENS_OPTIONS.filter(
  (l) => l.id === 'all' || l.id === 'horlogerie' || l.id === 'flamme'
);

export function LiquidHeader({
  activePage,
  onNavigatePage,
  activeLens,
  onSelectLens,
  contextBadge,
  bagCount,
  isScrolled,
  isAuthenticated = false,
  memberBadgeLabel = 'H. de Montfort',
  onOpenAccount,
  onOpenBag,
}: LiquidHeaderProps) {
  const isAccountPage = activePage === 'connexion' || activePage === 'concierge';

  return (
    <div className="sticky top-3 lg:top-4 z-40 px-4 sm:px-gutter-xl pointer-events-none">
      {activePage === 'salon-prive' && (
        <header
          id="liquid-header-mobile-salon"
          className={`liquid-glass-header lg:hidden pointer-events-auto h-12 px-4 rounded-full backdrop-blur-2xl backdrop-saturate-150 border border-light-outline-variant flex items-center justify-between gap-3 ${
            isScrolled ? 'is-scrolled' : ''
          }`}
        >
          <button
            type="button"
            onClick={() => onNavigatePage('atelier', 'atelier-top')}
            className="flex items-center gap-1.5 font-label text-label-md text-espresso hover:text-light-secondary transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Atelier</span>
          </button>
          <span className="font-display text-title-md text-espresso whitespace-nowrap">
            Salon Privé
          </span>
          <span className="font-mono text-mono-sm text-light-on-surface-variant whitespace-nowrap tabular-nums">
            50 ans
          </span>
        </header>
      )}
      <header
        id="liquid-header"
        className={`liquid-glass-header pointer-events-auto max-w-6xl mx-auto h-12 lg:h-14 px-4 lg:px-5 rounded-full backdrop-blur-2xl backdrop-saturate-150 border border-light-outline-variant items-center justify-between gap-2 lg:gap-3 xl:gap-5 ${
          activePage === 'salon-prive' ? 'hidden lg:flex' : 'flex'
        } ${isScrolled ? 'is-scrolled' : ''}`}
      >
        <button
          type="button"
          onClick={() => onNavigatePage('atelier', 'atelier-top')}
          className="flex items-center gap-2 lg:gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso rounded-full shrink-0 cursor-pointer"
        >
          <MaisonMark />
          <span className="flex items-center gap-1.5 whitespace-nowrap">
            <span className="font-display text-title-md lg:text-title-lg text-espresso tracking-wide">
              ROARING 20s
            </span>
            <span className="hidden xl:inline font-label text-label-md text-light-secondary uppercase tracking-widest">
              Paris
            </span>
          </span>
        </button>

        {activePage === 'atelier' ? (
          <nav aria-label="Univers de l'atelier" className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {ATELIER_HEADER_LENSES.map((option) => {
              const isActive = activeLens === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onSelectLens(option.id)}
                  className={`px-2.5 xl:px-3 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso cursor-pointer ${
                    isActive
                      ? 'bg-espresso text-ivory'
                      : 'text-light-on-surface-variant hover:text-espresso hover:bg-light-surface-container-low'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => onNavigatePage('catalogue')}
              className="px-2.5 xl:px-3 py-1.5 rounded-full text-light-on-surface-variant hover:text-espresso hover:bg-light-surface-container-low font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer"
            >
              Catalogue
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('comparatif')}
              className="px-2.5 xl:px-3 py-1.5 rounded-full text-light-on-surface-variant hover:text-espresso hover:bg-light-surface-container-low font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer"
            >
              Comparatif
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('salon-prive')}
              className="inline-flex items-center gap-1 px-2.5 xl:px-3 py-1.5 rounded-full text-light-on-surface-variant hover:text-espresso hover:bg-light-surface-container-low font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer"
            >
              <span
                className="material-symbols-outlined text-body-md text-champagne"
                aria-hidden="true"
              >
                auto_awesome
              </span>
              <span>Salon Privé</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('coffre-archives')}
              className="inline-flex items-center gap-1 px-2.5 xl:px-3 py-1.5 rounded-full text-light-on-surface-variant hover:text-espresso hover:bg-light-surface-container-low font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer"
            >
              <span
                className="material-symbols-outlined text-body-md text-champagne"
                aria-hidden="true"
              >
                verified
              </span>
              <span>Archives</span>
            </button>
          </nav>
        ) : (
          <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-1">
            <button
              type="button"
              onClick={() => onNavigatePage('atelier', 'atelier-top')}
              className="px-3 py-1.5 rounded-full text-light-on-surface-variant hover:text-espresso hover:bg-light-surface-container-low font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              Tout l&apos;atelier
            </button>
            <button
              type="button"
              aria-current={activePage === 'catalogue' ? 'page' : undefined}
              onClick={() => onNavigatePage('catalogue')}
              className={`px-3 py-1.5 rounded-full font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'catalogue'
                  ? 'bg-espresso text-ivory'
                  : 'text-light-on-surface-variant hover:text-espresso hover:bg-light-surface-container-low'
              }`}
            >
              Catalogue
            </button>
            <button
              type="button"
              aria-current={activePage === 'comparatif' ? 'page' : undefined}
              onClick={() => onNavigatePage('comparatif')}
              className={`px-3 py-1.5 rounded-full font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'comparatif'
                  ? 'bg-espresso text-ivory'
                  : 'text-light-on-surface-variant hover:text-espresso hover:bg-light-surface-container-low'
              }`}
            >
              Comparatif
            </button>
            <button
              type="button"
              aria-current={activePage === 'salon-prive' ? 'page' : undefined}
              onClick={() => onNavigatePage('salon-prive')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'salon-prive'
                  ? 'bg-espresso text-ivory'
                  : 'text-light-on-surface-variant hover:text-espresso hover:bg-light-surface-container-low'
              }`}
            >
              <span
                className="material-symbols-outlined text-body-md text-champagne"
                aria-hidden="true"
              >
                auto_awesome
              </span>
              <span>Salon Privé</span>
            </button>
            <button
              type="button"
              aria-current={activePage === 'coffre-archives' ? 'page' : undefined}
              onClick={() => onNavigatePage('coffre-archives')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-label text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'coffre-archives'
                  ? 'bg-espresso text-ivory'
                  : 'text-light-on-surface-variant hover:text-espresso hover:bg-light-surface-container-low'
              }`}
            >
              <span
                className="material-symbols-outlined text-body-md text-champagne"
                aria-hidden="true"
              >
                verified
              </span>
              <span>Archives</span>
            </button>
          </nav>
        )}

        {activePage === 'mon-coffret' ? (
          <div className="flex items-center gap-2 shrink-0">
            {onOpenAccount && (
              <button
                type="button"
                onClick={onOpenAccount}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant hover:border-espresso font-label text-label-md text-espresso whitespace-nowrap cursor-pointer"
              >
                <span className="material-symbols-outlined text-body-md text-champagne" aria-hidden="true">
                  account_circle
                </span>
                <span>{isAuthenticated ? memberBadgeLabel : 'Espace Privé'}</span>
              </button>
            )}
            <span className="hidden sm:inline font-mono text-mono-sm text-light-on-surface-variant whitespace-nowrap">
              Remise sécurisée
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 lg:gap-2 shrink-0">
            {activePage === 'atelier' && (
              <button
                type="button"
                onClick={() => onNavigatePage('salon-prive')}
                className="lg:hidden px-2.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-md text-espresso whitespace-nowrap shrink-0 cursor-pointer"
              >
                Salon Privé
              </button>
            )}
            {activePage !== 'produit-detail' && !isAccountPage && (
              <span
                id={activePage === 'coffre-archives' ? 'vault-count' : 'context-badge'}
                className="hidden 2xl:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container-low text-light-on-surface-variant font-mono text-mono-sm border border-light-outline-variant tabular-nums whitespace-nowrap"
              >
                {activePage === 'salon-prive'
                  ? '50 ans · ~220 €'
                  : activePage === 'coffre-archives'
                  ? '18 pièces numérotées'
                  : activePage === 'design-system'
                  ? 'v2027.1 · Tokens & UI'
                  : activePage === 'catalogue'
                  ? '5 univers · Paris'
                  : activePage === 'comparatif'
                  ? 'Comparatif calibres'
                  : contextBadge}
              </span>
            )}
            {onOpenAccount && (
              <button
                id="header-account-btn"
                type="button"
                onClick={onOpenAccount}
                aria-current={isAccountPage ? 'page' : undefined}
                className={`h-8 lg:h-9 px-2.5 lg:px-3 rounded-full flex items-center gap-1.5 font-label text-label-md transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  isAccountPage
                    ? 'bg-espresso text-ivory border-espresso'
                    : 'bg-light-surface-container-low text-espresso border-light-outline-variant hover:border-espresso'
                }`}
              >
                <span
                  className="material-symbols-outlined text-body-md text-champagne"
                  aria-hidden="true"
                >
                  {isAuthenticated ? 'verified_user' : 'person_outline'}
                </span>
                <span className="hidden sm:inline">
                  {isAuthenticated ? memberBadgeLabel : 'Espace Privé'}
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={onOpenBag}
              aria-label={
                activePage === 'coffre-archives'
                  ? `Dossier d'acquisition (${bagCount} pièces)`
                  : `Ouvrir le coffret (${bagCount} pièces)`
              }
              className="h-8 lg:h-9 px-3 lg:px-3.5 rounded-full bg-espresso text-ivory flex items-center gap-1.5 hover:bg-light-secondary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-body-md lg:text-title-md text-champagne" aria-hidden="true">
                {activePage === 'coffre-archives' ? 'inventory_2' : 'shopping_bag'}
              </span>
              <span id="bag-count" className="font-mono text-mono-sm tabular-nums">
                {bagCount}
              </span>
            </button>
          </div>
        )}
      </header>
    </div>
  );
}
