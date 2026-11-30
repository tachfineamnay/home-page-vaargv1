import { useState } from 'react';
import { ALL_PIECES, BagItem, IMAGES } from '../data/atelierCatalog';
import { AtelierImage } from './AtelierImage';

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
        <section
          aria-label="Confirmation de commande"
          className="rounded-xl bg-light-surface-container-low border border-champagne/60 p-gutter-xl max-w-2xl mx-auto w-full flex flex-col items-center text-center gap-4 my-6"
        >
          <span className="w-12 h-12 rounded-full bg-espresso text-champagne flex items-center justify-center">
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              verified
            </span>
          </span>
          <span className="font-mono text-mono-sm text-light-secondary uppercase tracking-widest">
            Dossier {confirmedRef.orderNumber} ·{' '}
            {deliveryMode === 'courier' ? 'Coursier Paris 48h' : 'Retrait Rue Saint-Honoré'}
          </span>
          <h2 className="font-display text-display-md font-semibold text-espresso">
            Dossier d&apos;atelier enregistré
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-lg">
            Vos {confirmedRef.count} création{confirmedRef.count > 1 ? 's' : ''} (
            {confirmedRef.total} €) seront gravées au monogramme « {activeMonogram || 'R.M.'} » et
            accompagnées de votre mot calligraphié sous écrin scellé.
          </p>
          {giftNote.trim() && (
            <blockquote className="rounded-xl bg-ivory border border-light-outline-variant px-5 py-3 font-display italic text-title-md text-espresso max-w-md">
              « {giftNote.trim()} »
            </blockquote>
          )}
          <button
            type="button"
            onClick={onBackToAtelier}
            className="mt-2 px-6 py-3 rounded-full bg-espresso text-ivory hover:bg-light-secondary font-label text-label-lg transition-colors duration-state-change cursor-pointer"
          >
            Retourner à l&apos;atelier
          </button>
        </section>
      ) : (
        <section
          aria-label="Récapitulatif et livraison"
          className="grid grid-cols-12 gap-gutter-xl items-start"
        >
          {/* Left 7 Cols: Items & Gift Presentation */}
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-gutter-lg">
            {items.length === 0 ? (
              <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-3">
                <span className="material-symbols-outlined text-display-md text-champagne" aria-hidden="true">
                  shopping_bag
                </span>
                <h2 className="font-headline text-headline-md text-espresso">
                  Votre coffret est actuellement vide
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-sm">
                  Parcourez nos créations ou nos pièces d&apos;archive pour composer votre écrin.
                </p>
                <button
                  type="button"
                  onClick={onBackToAtelier}
                  className="mt-1 px-5 py-2.5 rounded-full bg-espresso text-ivory font-label text-label-md hover:bg-light-secondary transition-colors cursor-pointer"
                >
                  Parcourir l&apos;atelier
                </button>
              </div>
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

            {/* Handwritten Note & Wax Seal */}
            <div className="rounded-xl bg-ivory border border-light-outline-variant p-gutter-lg flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-headline text-title-lg font-semibold text-espresso">
                  Mot manuscrit &amp; sceau de cire
                </h2>
                <span className="font-mono text-mono-sm text-espresso">Offert</span>
              </div>
              <textarea
                rows={3}
                value={giftNote}
                onChange={(e) => setGiftNote(e.target.value)}
                placeholder="Rédigez quelques mots calligraphiés sur carte vergée…"
                aria-label="Mot manuscrit"
                className="w-full rounded-xl bg-light-surface-container-low border border-light-outline-variant text-espresso font-body text-body-md p-3.5 focus:border-espresso focus:ring-1 focus:ring-espresso focus:outline-none"
              />
            </div>
          </div>

          {/* Right 5 Cols: Delivery & Summary */}
          <div className="col-span-12 lg:col-span-5 rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-xl flex flex-col gap-6">
            <h2 className="font-headline text-headline-lg font-semibold text-espresso">
              Mode de remise
            </h2>

            <div className="flex flex-col gap-2.5">
              <label
                className={`flex items-center justify-between p-3.5 rounded-xl bg-ivory border cursor-pointer transition-colors ${
                  deliveryMode === 'courier'
                    ? 'border-espresso'
                    : 'border-light-outline-variant hover:border-champagne'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryMode === 'courier'}
                    onChange={() => setDeliveryMode('courier')}
                    className="w-4 h-4 text-espresso focus:ring-espresso"
                  />
                  <span className="font-body text-body-md text-espresso">Coursier Paris · 48h</span>
                </span>
                <span className="font-mono text-mono-sm text-espresso">Offert</span>
              </label>
              <label
                className={`flex items-center justify-between p-3.5 rounded-xl bg-ivory border cursor-pointer transition-colors ${
                  deliveryMode === 'boutique'
                    ? 'border-espresso'
                    : 'border-light-outline-variant hover:border-champagne'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryMode === 'boutique'}
                    onChange={() => setDeliveryMode('boutique')}
                    className="w-4 h-4 text-espresso focus:ring-espresso"
                  />
                  <span className="font-body text-body-md text-espresso">
                    Retrait Rue Saint-Honoré
                  </span>
                </span>
                <span className="font-mono text-mono-sm text-espresso">Prêt en 24h</span>
              </label>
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

            <button
              type="button"
              id="confirm-order"
              disabled={items.length === 0}
              onClick={handleConfirm}
              className="w-full py-3.5 rounded-full bg-espresso text-ivory hover:bg-light-secondary disabled:opacity-40 disabled:cursor-not-allowed font-label text-label-lg transition-colors duration-state-change cursor-pointer"
            >
              Confirmer l&apos;acquisition
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
