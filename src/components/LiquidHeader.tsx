import { LENS_OPTIONS, LensCategory } from '../data/atelierCatalog';

interface LiquidHeaderProps {
  activeLens: LensCategory;
  onSelectLens: (lens: LensCategory) => void;
  contextBadge: string;
  bagCount: number;
  isScrolled: boolean;
  onOpenBag: () => void;
}

export function LiquidHeader({
  activeLens,
  onSelectLens,
  contextBadge,
  bagCount,
  isScrolled,
  onOpenBag,
}: LiquidHeaderProps) {
  return (
    <div className="sticky top-4 z-40 px-4 sm:px-gutter-xl pointer-events-none">
      <header
        id="liquid-header"
        className={`liquid-glass-header pointer-events-auto max-w-6xl mx-auto h-14 px-5 rounded-full backdrop-blur-2xl backdrop-saturate-150 border border-light-outline-variant flex items-center justify-between gap-6 ${
          isScrolled ? 'is-scrolled' : ''
        }`}
      >
        <a
          href="#atelier-top"
          className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso rounded-full shrink-0"
        >
          <svg className="w-6 h-4 text-espresso shrink-0" viewBox="0 0 40 24" fill="none" aria-hidden="true">
            <path
              d="M20 22L4 12M20 22L9 6M20 22L15 3M20 22V2M20 22L25 3M20 22L31 6M20 22L36 12"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M6 15C10 9 15 6 20 6C25 6 30 9 34 15"
              stroke="#B8965A"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
          <span className="flex items-center gap-2 whitespace-nowrap">
            <span className="font-display text-title-lg text-espresso tracking-wide">ROARING 20s</span>
            <span className="hidden sm:inline font-label text-label-md text-light-secondary uppercase tracking-widest">
              Paris
            </span>
          </span>
        </a>

        <nav aria-label="Univers de l'atelier" className="hidden lg:flex items-center gap-1">
          {LENS_OPTIONS.map((option) => {
            const isActive = activeLens === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelectLens(option.id)}
                className={`px-3.5 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso ${
                  isActive
                    ? 'bg-espresso text-ivory'
                    : 'text-light-on-surface-variant hover:text-espresso hover:bg-light-surface-container-low'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <span
            id="context-badge"
            className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container-low text-light-on-surface-variant font-mono text-mono-sm border border-light-outline-variant tabular-nums whitespace-nowrap"
          >
            {contextBadge}
          </span>
          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Ouvrir le coffret (${bagCount} pièces)`}
            className="h-9 px-4 rounded-full bg-espresso text-ivory flex items-center gap-2 hover:bg-light-secondary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md text-champagne" aria-hidden="true">
              shopping_bag
            </span>
            <span id="bag-count" className="font-mono text-mono-sm tabular-nums">
              {bagCount}
            </span>
          </button>
        </div>
      </header>
    </div>
  );
}
