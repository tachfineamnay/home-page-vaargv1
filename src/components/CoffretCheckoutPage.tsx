import { useState } from 'react';
import { ALL_PIECES, BagItem, IMAGES } from '../data/atelierCatalog';
import {
  AtelierChoiceControl,
  AtelierEmptyState,
  AtelierImage,
  AtelierSuccessState,
  AtelierTextarea,
  Button,
} from '../design-system';

type DeliveryMode = 'courier' | 'boutique';

function resolveBagItemImage(item: BagItem): string {
  if (item.id === 'opera-squelette') return IMAGES.pdpOperaWatch;
  if (item.id === 'briquet-heritage') return IMAGES.checkoutBriquet;
  if (item.id === 'archive-concorde-centenaire') return IMAGES.salonOperaWatch;
  if (item.id === 'vault-diplomatique') return IMAGES.salonCoffret;
  if (item.id === 'vault-briquet-champagne') return IMAGES.salonLighter;
  if (item.id === 'vault-plume-montparnasse') return IMAGES.vaultPlume;
  if (item.id === 'vault-flasque-sellier') return IMAGES.vaultFlask;
  if (item.id === 'vault-parure-albert') return IMAGES.vaultOnyx;
  if (item.id === 'vault-monogramme-orfevre') return IMAGES.salonEngraving;
  const matched = ALL_PIECES.find((p) => p.id === item.id || p.bagLabel === item.name);
  return matched?.image || IMAGES.coffretPrestige;
}

interface CoffretCheckoutPageProps {
  items: BagItem[];
  activeMonogram: string;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onConfirmOrder: (summary: {
    orderNumber: string;
    total: number;
    count: number;
    deliveryMode: DeliveryMode;
  }) => void;
  onBackToAtelier: () => void;
}

export function CoffretCheckoutPage({
  items,
  activeMonogram,
  onUpdateQty,
  onRemoveItem,
  onConfirmOrder,
  onBackToAtelier,
}: CoffretCheckoutPageProps) {
  const [giftNote, setGiftNote] = useState(
    'Joyeux 50e anniversaire, avec toute notre admiration.'
  );
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>('courier');
  const [confirmedRef, setConfirmedRef] = useState<{
    orderNumber: string;
    total: number;
    count: number;
  } | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleConfirm = () => {
    if (items.length === 0 || confirmedRef) return;
    const orderNumber = `R20-${Math.floor(1040 + Math.random() * 8900)}`;
    setConfirmedRef({ orderNumber, total: subtotal, count: totalCount });
    onConfirmOrder({
      orderNumber,
      total: subtotal,
      count: totalCount,
      deliveryMode,
    });
  };

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-gutter-xl pt-gutter-xl pb-20 flex flex-col gap-gutter-xl">
      <div className="border-b border-light-outline-variant pb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-widest">
            VOTRE COFFRET SUR-MESURE
          </span>
          <h1 className="font-display text-[28px] leading-[34px] sm:text-display-md font-bold text-espresso mt-1">
            Finaliser <em className="italic text-burgundy font-semibold">l&apos;acquisition.</em>
          </h1>
        </div>
        <span className="font-body text-body-md text-light-on-surface-variant">
          Gravure pointe diamant &amp; sceau de cire inclus
        </span>
      </div>

      {confirmedRef ? (
        <section aria-label="Confirmation de commande" className="max-w-2xl mx-auto w-full my-6">
          <AtelierSuccessState
            eyebrow={`Dossier ${confirmedRef.orderNumber} · ${
              deliveryMode === 'courier' ? 'Coursier Paris 48h' : 'Retrait Rue Saint-Honoré'
            }`}
            title="Dossier d'atelier enregistré"
            description={`Vos ${confirmedRef.count} création${
              confirmedRef.count > 1 ? 's' : ''
            } (${confirmedRef.total} €) seront gravées au monogramme « ${
              activeMonogram || 'R.M.'
            } » et accompagnées de votre mot calligraphié sous écrin scellé.`}
            quote={giftNote.trim() || undefined}
            actionLabel="Retourner à l'atelier"
            onAction={onBackToAtelier}
          />
        </section>
      ) : (
        <section
          aria-label="Récapitulatif et livraison"
          className="grid grid-cols-12 gap-gutter-xl items-start"
        >
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-gutter-lg">
            {items.length === 0 ? (
              <AtelierEmptyState
                title="Votre coffret est actuellement vide"
                description="Parcourez nos créations ou nos pièces d'archive pour composer votre écrin."
                actionLabel="Parcourir l'atelier"
                onAction={onBackToAtelier}
              />
            ) : (
              items.map((item) => {
                const itemImage = resolveBagItemImage(item);
                const itemMono = item.monogram || activeMonogram || 'R.M. · 1976';
                return (
                  <article
                    key={`${item.id}-${itemMono}`}
                    className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col sm:flex-row sm:items-center gap-4"
                  >
                    <div className="w-24 h-24 rounded-lg overflow-hidden bg-espresso shrink-0">
                      <AtelierImage
                        src={itemImage}
                        alt={item.name}
                        showFallbackLabel={false}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 flex flex-col gap-1 min-w-0">
                      <span className="font-label text-label-md text-light-on-surface-variant uppercase truncate">
                        Gravée « {itemMono} »
                      </span>
                      <h2 className="font-headline text-title-lg font-semibold text-espresso">
                        {item.name}
                      </h2>
                      <span className="font-body text-body-md text-light-on-surface-variant">
                        {item.detail || 'Gravure offerte · Écrin Roaring 20s'}
                      </span>
                      <div className="flex items-center gap-3 pt-1.5">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label={`Diminuer la quantité de ${item.name}`}
                            className="w-7 h-7 rounded-full bg-ivory border border-light-outline-variant text-espresso hover:border-espresso flex items-center justify-center cursor-pointer"
                          >
                            -
                          </button>
                          <span className="font-mono text-mono-sm tabular-nums w-5 text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label={`Augmenter la quantité de ${item.name}`}
                            className="w-7 h-7 rounded-full bg-ivory border border-light-outline-variant text-espresso hover:border-espresso flex items-center justify-center cursor-pointer"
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
                    <span className="font-mono text-mono-sm text-espresso tabular-nums shrink-0 self-end sm:self-center">
                      {item.price === 0 ? 'Offert' : `${item.price * item.quantity} €`}
                    </span>
                  </article>
                );
              })
            )}

            <div className="rounded-xl bg-ivory border border-light-outline-variant p-gutter-lg flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-headline text-title-lg font-semibold text-espresso">
                  Mot manuscrit &amp; sceau de cire
                </h2>
                <span className="font-mono text-mono-sm text-espresso">Offert</span>
              </div>
              <AtelierTextarea
                rows={3}
                value={giftNote}
                onChange={(e) => setGiftNote(e.target.value)}
                placeholder="Rédigez quelques mots calligraphiés sur carte vergée…"
                aria-label="Mot manuscrit"
              />
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-xl flex flex-col gap-6">
            <h2 className="font-headline text-headline-lg font-semibold text-espresso">
              Mode de remise
            </h2>

            <div className="flex flex-col gap-2.5">
              <AtelierChoiceControl
                type="radio"
                name="delivery"
                checked={deliveryMode === 'courier'}
                onChange={() => setDeliveryMode('courier')}
                label="Coursier Paris · 48h"
                trailingLabel="Offert"
              />
              <AtelierChoiceControl
                type="radio"
                name="delivery"
                checked={deliveryMode === 'boutique'}
                onChange={() => setDeliveryMode('boutique')}
                label="Retrait Rue Saint-Honoré"
                trailingLabel="Prêt en 24h"
              />
            </div>

            <dl className="flex flex-col gap-2.5 py-4 border-y border-light-outline-variant">
              <div className="flex items-center justify-between">
                <dt className="font-body text-body-md text-light-on-surface-variant">
                  Sous-total ({totalCount} pièce{totalCount > 1 ? 's' : ''})
                </dt>
                <dd className="font-mono text-mono-sm text-espresso tabular-nums">{subtotal} €</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="font-body text-body-md text-light-on-surface-variant">
                  Gravure &amp; sceau de cire
                </dt>
                <dd className="font-mono text-mono-sm text-espresso">Offerts</dd>
              </div>
              <div className="flex items-center justify-between pt-2">
                <dt className="font-headline text-title-lg font-semibold text-espresso">Total</dt>
                <dd
                  id="checkout-total"
                  className="font-display text-headline-lg font-bold text-espresso tabular-nums"
                >
                  {subtotal} €
                </dd>
              </div>
            </dl>

            <Button
              id="confirm-order"
              variant="primary"
              size="lg"
              fullWidth
              disabled={items.length === 0}
              onClick={handleConfirm}
            >
              Confirmer l&apos;acquisition
            </Button>
          </div>
        </section>
      )}
    </main>
  );
}
