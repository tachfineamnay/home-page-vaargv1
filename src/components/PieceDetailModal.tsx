import { AtelierPiece } from '../data/atelierCatalog';
import { AtelierDialog, AtelierImage, Button } from '../design-system';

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
  return (
    <AtelierDialog
      isOpen={Boolean(piece)}
      onClose={onClose}
      ariaLabel={piece?.name || 'Détail de la création'}
    >
      {piece && (
        <div className="grid grid-cols-1 md:grid-cols-12">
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
                <Button
                  variant="icon-outline"
                  size="icon-md"
                  onClick={onClose}
                  aria-label="Fermer la fiche"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    close
                  </span>
                </Button>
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
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-champagne shrink-0"
                      aria-hidden="true"
                    />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <Button
                variant="primary"
                size="lg"
                className="flex-1"
                onClick={() => {
                  onAddToBag(piece);
                  onClose();
                }}
              >
                Retenir dans le coffret
              </Button>
              {onOpenFullDetail && (
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => {
                    onOpenFullDetail(piece);
                    onClose();
                  }}
                >
                  Fiche éditoriale
                </Button>
              )}
              {piece.engravable && (
                <Button
                  variant="sandstone"
                  size="md"
                  onClick={() => {
                    onSelectForEngraving(piece);
                    onClose();
                  }}
                >
                  Prévisualiser gravure
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </AtelierDialog>
  );
}
