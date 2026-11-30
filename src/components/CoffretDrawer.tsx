import { useState } from 'react';
import { BagItem } from '../data/atelierCatalog';
import {
  AtelierDrawer,
  AtelierEmptyState,
  AtelierSuccessState,
  Button,
} from '../design-system';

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

  const footer =
    items.length > 0 && !orderConfirmed ? (
      <>
        <div className="flex items-center justify-between text-light-on-surface-variant font-body text-body-md">
          <span>Gravure pointe diamant &amp; sceau de cire</span>
          <span className="font-mono text-mono-sm text-light-secondary">Offerts</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-headline text-title-lg text-espresso">Total atelier</span>
          <span className="font-mono text-headline-md text-espresso tabular-nums">{subtotal} €</span>
        </div>
        <div className="flex flex-col gap-2">
          {onOpenCheckoutPage && (
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={() => {
                onClose();
                onOpenCheckoutPage();
              }}
            >
              Finaliser l&apos;acquisition
            </Button>
          )}
          <Button
            variant={onOpenCheckoutPage ? 'secondary' : 'primary'}
            size={onOpenCheckoutPage ? 'md' : 'lg'}
            fullWidth
            onClick={handleConfirm}
          >
            {onOpenCheckoutPage ? 'Réserver en 1 clic' : 'Valider et réserver en atelier'}
          </Button>
        </div>
      </>
    ) : undefined;

  return (
    <AtelierDrawer
      isOpen={isOpen}
      onClose={handleClose}
      ariaLabel="Votre Coffret Roaring 20s"
      eyebrow="Rue Saint-Honoré"
      title="Votre Coffret"
      closeLabel="Fermer le coffret"
      footer={footer}
    >
      {orderConfirmed ? (
        <AtelierSuccessState
          className="my-auto p-6"
          eyebrow={`Commande ${orderConfirmed.orderNumber}`}
          title="Préparation en atelier engagée"
          description={`Vos ${orderConfirmed.count} création${
            orderConfirmed.count > 1 ? 's' : ''
          } (${orderConfirmed.total} €) seront gravées à la pointe diamant et scellées à la cire sous 48h.`}
          actionLabel="Poursuivre la visite"
          onAction={handleClose}
        />
      ) : items.length === 0 ? (
        <AtelierEmptyState
          compact
          className="my-auto border-0 bg-transparent"
          title="Votre coffret est vide"
          description="Parcourez l’exposition ou composez un écrin sur-mesure pour retenir vos créations."
        />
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
    </AtelierDrawer>
  );
}
