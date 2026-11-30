import { AtelierPiece } from '../data/atelierCatalog';
import { AtelierImage } from './AtelierImage';

interface PieceDetailModalProps {
  piece: AtelierPiece | null;
  onClose: () => void;
  onAddToBag: (piece: AtelierPiece) => void;
  onSelectForEngraving: (piece: AtelierPiece) => void;
  onOpenFullDetail?: (piece: AtelierPiece) => void;
}

export function PieceDetailModal({
  piece,
  onClose,
  onAddToBag,
  onSelectForEngraving,
  onOpenFullDetail,
}: PieceDetailModalProps) {
  if (!piece) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={piece.name}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-xl overflow-hidden bg-ivory text-espresso border border-light-outline-variant shadow-2xl grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-5 relative min-h-64 bg-espresso">
          <AtelierImage
            src={piece.image}
            alt={piece.alt}
            fallbackLabel={piece.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-transparent" />
        </div>

        <div className="md:col-span-7 p-6 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
                  {piece.kicker}
                </span>
                <h2 className="font-display text-headline-lg font-semibold text-espresso mt-0.5">
                  {piece.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer la fiche"
                className="w-9 h-9 rounded-full bg-light-surface-container-low border border-light-outline-variant text-espresso hover:border-espresso flex items-center justify-center shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <p className="font-mono text-title-lg text-espresso tabular-nums">
              {piece.priceDisplay}
            </p>

            <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
              {piece.description}
            </p>

            <ul className="flex flex-col gap-1.5 pt-2 border-t border-light-outline-variant">
              {piece.specs.map((spec) => (
                <li
                  key={spec}
                  className="font-body text-body-md text-espresso flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-champagne shrink-0" aria-hidden="true" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                onAddToBag(piece);
                onClose();
              }}
              className="flex-1 py-3 px-5 rounded-full bg-espresso text-ivory font-label text-label-lg hover:bg-light-secondary transition-colors whitespace-nowrap cursor-pointer"
            >
              Retenir dans le coffret
            </button>
            {onOpenFullDetail && (
              <button
                type="button"
                onClick={() => {
                  onOpenFullDetail(piece);
                  onClose();
                }}
                className="py-3 px-4 rounded-full bg-ivory border border-light-outline-variant text-espresso hover:border-espresso font-label text-label-md whitespace-nowrap cursor-pointer"
              >
                Fiche éditoriale
              </button>
            )}
            {piece.engravable && (
              <button
                type="button"
                onClick={() => {
                  onSelectForEngraving(piece);
                  onClose();
                }}
                className="py-3 px-4 rounded-full bg-light-surface-container-low border border-light-outline-variant text-espresso hover:border-champagne font-label text-label-md whitespace-nowrap cursor-pointer"
              >
                Prévisualiser gravure
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
