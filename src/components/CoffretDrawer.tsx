import { useState } from 'react';
import { BagItem } from '../data/atelierCatalog';

interface CoffretDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: BagItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearBag: () => void;
  activeMonogram: string;
  onOpenCheckoutPage?: () => void;
}

export function CoffretDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
  activeMonogram,
  onOpenCheckoutPage,
}: CoffretDrawerProps) {
  const [orderConfirmed, setOrderConfirmed] = useState<{
    orderNumber: string;
    total: number;
    count: number;
  } | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleConfirm = () => {
    const orderNumber = `R20-${Math.floor(1040 + Math.random() * 8900)}`;
    setOrderConfirmed({
      orderNumber,
      total: subtotal,
      count: totalCount,
    });
    onClearBag();
  };

  const handleClose = () => {
    setOrderConfirmed(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-espresso/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Votre Coffret Roaring 20s"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="w-full max-w-md bg-ivory text-espresso h-full flex flex-col border-l border-light-outline-variant shadow-2xl">
        <div className="p-6 border-b border-light-outline-variant flex items-center justify-between">
          <div>
            <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
              Rue Saint-Honoré
            </span>
            <h2 className="font-display text-headline-lg font-semibold text-espresso">
              Votre Coffret
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Fermer le coffret"
            className="w-10 h-10 rounded-full bg-light-surface-container-low border border-light-outline-variant text-espresso hover:border-espresso flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
          {orderConfirmed ? (
            <div className="my-auto rounded-xl bg-light-surface-container-low border border-champagne/50 p-6 flex flex-col gap-4 text-center">
              <span className="w-12 h-12 mx-auto rounded-full bg-espresso text-champagne flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  verified
                </span>
              </span>
              <span className="font-mono text-mono-sm text-light-secondary uppercase tracking-wider">
                Commande {orderConfirmed.orderNumber}
              </span>
              <h3 className="font-display text-headline-md font-semibold text-espresso">
                Préparation en atelier engagée
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Vos {orderConfirmed.count} création{orderConfirmed.count > 1 ? 's' : ''} ({orderConfirmed.total} €) seront gravées à la pointe diamant et scellées à la cire sous 48h.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-2 w-full py-3 rounded-full bg-espresso text-ivory font-label text-label-lg hover:bg-light-secondary transition-colors cursor-pointer"
              >
                Poursuivre la visite
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="my-auto text-center flex flex-col items-center gap-3 py-12">
              <span className="material-symbols-outlined text-display-md text-champagne" aria-hidden="true">
                shopping_bag
              </span>
              <p className="font-headline text-headline-md text-espresso">
                Votre coffret est vide
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-xs">
                Parcourez l’exposition ou composez un écrin sur-mesure pour retenir vos créations.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col gap-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-headline text-title-lg text-espresso">{item.name}</h3>
                    {item.detail && (
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {item.detail}
                      </p>
                    )}
                    <p className="font-mono text-mono-sm text-light-secondary mt-1">
                      Gravure : {item.monogram || activeMonogram || 'Sans inscription'}
                    </p>
                  </div>
                  <span className="font-mono text-title-md text-espresso tabular-nums shrink-0">
                    {item.price === 0 ? 'Offert' : `${item.price * item.quantity} €`}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant/60">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, -1)}
                      aria-label={`Diminuer la quantité de ${item.name}`}
                      className="w-8 h-8 rounded-full bg-ivory border border-light-outline-variant text-espresso hover:border-espresso flex items-center justify-center cursor-pointer"
                    >
                      -
                    </button>
                    <span className="font-mono text-mono-sm tabular-nums w-6 text-center">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, 1)}
                      aria-label={`Augmenter la quantité de ${item.name}`}
                      className="w-8 h-8 rounded-full bg-ivory border border-light-outline-variant text-espresso hover:border-espresso flex items-center justify-center cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.id)}
                    className="font-label text-label-md text-light-on-surface-variant hover:text-burgundy transition-colors cursor-pointer"
                  >
                    Retirer
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && !orderConfirmed && (
          <div className="p-6 border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-4">
            <div className="flex items-center justify-between text-light-on-surface-variant font-body text-body-md">
              <span>Gravure pointe diamant & sceau de cire</span>
              <span className="font-mono text-mono-sm text-light-secondary">Offerts</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-headline text-title-lg text-espresso">Total atelier</span>
              <span className="font-mono text-headline-md text-espresso tabular-nums">
                {subtotal} €
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {onOpenCheckoutPage && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCheckoutPage();
                  }}
                  className="w-full py-3.5 rounded-full bg-espresso text-ivory font-label text-label-lg hover:bg-light-secondary transition-colors cursor-pointer"
                >
                  Finaliser l&apos;acquisition
                </button>
              )}
              <button
                type="button"
                onClick={handleConfirm}
                className={
                  onOpenCheckoutPage
                    ? 'w-full py-2.5 rounded-full bg-ivory border border-light-outline-variant text-espresso hover:border-champagne font-label text-label-md transition-colors cursor-pointer'
                    : 'w-full py-3.5 rounded-full bg-espresso text-ivory font-label text-label-lg hover:bg-light-secondary transition-colors cursor-pointer'
                }
              >
                {onOpenCheckoutPage ? 'Réserver en 1 clic' : 'Valider et réserver en atelier'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
