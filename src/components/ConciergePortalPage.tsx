'use client';

import { FormEvent, useState } from 'react';
import {
  AtelierBadge,
  AtelierBreadcrumb,
  AtelierChoiceControl,
  AtelierEmptyState,
  AtelierErrorState,
  AtelierInput,
  AtelierLoadingState,
  AtelierSelect,
  AtelierSuccessState,
  AtelierTextarea,
  AtelierUnavailableState,
  Button,
  ConciergeNavOption,
  ConciergeSectionNav,
  MemoryLedgerCard,
  OrderTrackingTimeline,
} from '../design-system';
import {
  buildCustomerDataExport,
  CustomerOrder,
  CustomerPreferences,
  MemberProfile,
  MemoryItem,
  PrivacyState,
  SavedAddress,
  SupportCase,
  UNIVERSE_SHOWCASES,
  UniverseId,
  validateAddressInput,
  validateSupportCaseInput,
} from '../utils/conciergeEngine';
import {
  ENGRAVING_PLACEMENTS,
  ENGRAVING_STYLES,
  EngravingPlacementId,
  EngravingStyleId,
  SynchronizedThreadEntry,
} from '../utils/shopperEngine';

export type ConciergeTab =
  | 'overview'
  | 'orders'
  | 'addresses'
  | 'preferences'
  | 'privacy'
  | 'support';

interface ConciergePortalPageProps {
  activeTab: ConciergeTab;
  onSelectTab: (tab: ConciergeTab) => void;
  profile: MemberProfile;
  orders: CustomerOrder[];
  addresses: SavedAddress[];
  onAddAddress: (addr: Omit<SavedAddress, 'id'>) => void;
  onSetPrimaryAddress: (id: string) => void;
  onRemoveAddress: (id: string) => void;
  onRestoreDemoAddresses: () => void;
  preferences: CustomerPreferences;
  onSavePreferences: (next: CustomerPreferences) => void;
  memories: MemoryItem[];
  onAddMemory: (category: MemoryItem['category'], statement: string) => void;
  onUpdateMemory: (id: string, nextStatement: string) => void;
  onToggleMemory: (id: string) => void;
  onDeleteMemory: (id: string) => void;
  onClearMemories: () => void;
  privacyState: PrivacyState;
  onUpdatePrivacy: (next: PrivacyState) => void;
  supportCases: SupportCase[];
  onCreateSupportCase: (subject: string, message: string, orderRef?: string) => void;
  onReplySupportCase: (caseId: string, body: string) => void;
  shopperMessages: SynchronizedThreadEntry[];
  onOpenSalonPrive: () => void;
  onOpenCatalogue: () => void;
  onBackToAtelier: () => void;
  onSignOut: () => void;
  onNotify?: (msg: string) => void;
}

export function ConciergePortalPage({
  activeTab,
  onSelectTab,
  profile,
  orders,
  addresses,
  onAddAddress,
  onSetPrimaryAddress,
  onRemoveAddress,
  onRestoreDemoAddresses,
  preferences,
  onSavePreferences,
  memories,
  onAddMemory,
  onUpdateMemory,
  onToggleMemory,
  onDeleteMemory,
  onClearMemories,
  privacyState,
  onUpdatePrivacy,
  supportCases,
  onCreateSupportCase,
  onReplySupportCase,
  shopperMessages,
  onOpenSalonPrive,
  onOpenCatalogue,
  onBackToAtelier,
  onSignOut,
  onNotify,
}: ConciergePortalPageProps) {
  const [selectedOrderId, setSelectedOrderId] = useState<string>(orders[0]?.id || '');
  const [selectedCaseId, setSelectedCaseId] = useState<string>(supportCases[0]?.id || '');

  // Address form state
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addrLabel, setAddrLabel] = useState('');
  const [addrRecipient, setAddrRecipient] = useState(profile.fullName);
  const [addrLine1, setAddrLine1] = useState('');
  const [addrPostalCode, setAddrPostalCode] = useState('');
  const [addrCity, setAddrCity] = useState('Paris');
  const [addrPhone, setAddrPhone] = useState('');
  const [addrInstructions, setAddrInstructions] = useState('');
  const [addrError, setAddrError] = useState<string | undefined>();

  // Preferences & memory state
  const [prefDraft, setPrefDraft] = useState<CustomerPreferences>(preferences);
  const [prefsSavedBanner, setPrefsSavedBanner] = useState(false);
  const [newMemoryCat, setNewMemoryCat] = useState<MemoryItem['category']>('Destinataire');
  const [newMemoryText, setNewMemoryText] = useState('');
  const [confirmClearMemories, setConfirmClearMemories] = useState(false);

  // Privacy export & deletion state
  const [exportPreviewJson, setExportPreviewJson] = useState<string | null>(null);
  const [exportCount, setExportCount] = useState<number>(0);
  const [isExporting, setIsExporting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const [deleteError, setDeleteError] = useState<string | undefined>();

  // Support state
  const [newCaseSubject, setNewCaseSubject] = useState('');
  const [newCaseOrderRef, setNewCaseOrderRef] = useState(orders[0]?.orderNumber || '');
  const [newCaseBody, setNewCaseBody] = useState('');
  const [caseError, setCaseError] = useState<string | undefined>();
  const [replyDraft, setReplyDraft] = useState('');
  const [isSyncingSupport, setIsSyncingSupport] = useState(false);
  const [supportSyncError, setSupportSyncError] = useState(false);

  const selectedOrder = orders.find((o) => o.id === selectedOrderId) || orders[0] || null;
  const selectedCase =
    supportCases.find((c) => c.id === selectedCaseId) || supportCases[0] || null;

  const navOptions: ConciergeNavOption<ConciergeTab>[] = [
    { id: 'overview', label: 'Aperçu', icon: 'verified_user' },
    { id: 'orders', label: 'Commandes', icon: 'inventory_2', count: orders.length },
    { id: 'addresses', label: 'Adresses', icon: 'location_on', count: addresses.length },
    { id: 'preferences', label: 'Préférences & Mémoire IA', icon: 'auto_awesome', count: memories.length },
    { id: 'privacy', label: 'Confidentialité & Données', icon: 'shield' },
    { id: 'support', label: 'Assistance & Échanges', icon: 'support_agent', count: supportCases.length },
  ];

  const handleCreateAddress = (e: FormEvent) => {
    e.preventDefault();
    const check = validateAddressInput({
      label: addrLabel,
      recipient: addrRecipient,
      line1: addrLine1,
      postalCode: addrPostalCode,
      city: addrCity,
    });
    if (!check.valid) {
      setAddrError(check.error);
      return;
    }
    setAddrError(undefined);
    onAddAddress({
      label: addrLabel.trim(),
      recipient: addrRecipient.trim(),
      line1: addrLine1.trim(),
      postalCode: addrPostalCode.trim(),
      city: addrCity.trim(),
      country: 'France',
      phone: addrPhone.trim() || '+33 6 00 00 00 00',
      deliveryInstructions: addrInstructions.trim() || undefined,
      isPrimary: addresses.length === 0,
    });
    setAddrLabel('');
    setAddrLine1('');
    setAddrPostalCode('');
    setAddrPhone('');
    setAddrInstructions('');
    setShowAddressForm(false);
    onNotify?.('Adresse ajoutée à votre carnet de remise');
  };

  const handleSavePrefs = (e: FormEvent) => {
    e.preventDefault();
    onSavePreferences(prefDraft);
    setPrefsSavedBanner(true);
    window.setTimeout(() => setPrefsSavedBanner(false), 2600);
  };

  const handleAddMemorySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newMemoryText.trim()) return;
    onAddMemory(newMemoryCat, newMemoryText);
    setNewMemoryText('');
    onNotify?.('Repère mémorisé pour votre Personal Shopper');
  };

  const handleTriggerExport = () => {
    setIsExporting(true);
    window.setTimeout(() => {
      const result = buildCustomerDataExport({
        profile,
        orders,
        addresses,
        preferences: prefDraft,
        memories,
        supportCases,
      });
      setExportPreviewJson(result.json);
      setExportCount(result.itemCount);
      setIsExporting(false);
      onUpdatePrivacy({
        ...privacyState,
        lastExportAt: 'À l’instant',
      });

      try {
        const blob = new Blob([result.json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `roaring-20s-dossier-${profile.salonCode.toLowerCase()}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      } catch {
        // Fallback when Blob downloads are blocked in restricted headless frames
      }
      onNotify?.('Dossier JSON généré et prêt au téléchargement');
    }, 320);
  };

  const handleConfirmDeletion = (e: FormEvent) => {
    e.preventDefault();
    if (deleteConfirmText.trim().toUpperCase() !== 'EFFACER') {
      setDeleteError('Saisissez EFFACER en majuscules pour confirmer votre demande.');
      return;
    }
    setDeleteError(undefined);
    onUpdatePrivacy({
      ...privacyState,
      deletionRequestStatus: 'scheduled',
      deletionScheduledDate: '31 déc. 2026',
    });
    setShowDeleteConfirm(false);
    setDeleteConfirmText('');
    onNotify?.('Demande d’effacement enregistrée (révocable pendant 30 jours)');
  };

  const handleSubmitSupportCase = (e: FormEvent) => {
    e.preventDefault();
    const check = validateSupportCaseInput(newCaseSubject, newCaseBody);
    if (!check.valid) {
      setCaseError(check.error);
      return;
    }
    setCaseError(undefined);
    onCreateSupportCase(newCaseSubject.trim(), newCaseBody.trim(), newCaseOrderRef || undefined);
    setNewCaseSubject('');
    setNewCaseBody('');
    onNotify?.('Votre message a été transmis au concierge Rue Saint-Honoré');
  };

  return (
    <main
      id="concierge-portal-top"
      className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-gutter-xl pt-6 lg:pt-gutter-xl pb-28 lg:pb-40 flex flex-col gap-8"
    >
      {/* Private Concierge Header */}
      <section className="flex flex-col gap-5 border-b border-light-outline-variant pb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <AtelierBreadcrumb
            items={[
              { label: "Tout l'atelier", onClick: onBackToAtelier },
              { label: 'Conciergerie Privée' },
            ]}
          />
          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-light-outline-variant text-light-on-surface-variant hover:text-espresso hover:border-espresso font-label text-label-md transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              logout
            </span>
            <span>Quitter la session démo</span>
          </button>
        </div>

        <div className="rounded-xl bg-espresso text-ivory p-gutter-lg sm:p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-champagne/30">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <AtelierBadge variant="champagne-dark" mono>
                {profile.tierLabel}
              </AtelierBadge>
              <span className="font-mono text-mono-sm text-ivory/75">
                {profile.salonCode} · {profile.memberSince}
              </span>
            </div>
            <h1 className="font-display text-[28px] leading-[34px] sm:text-display-md font-bold text-ivory">
              Bonjour, {profile.title} {profile.fullName}
            </h1>
            <p className="font-body text-body-md text-ivory/85 max-w-2xl text-pretty">
              Votre concierge parisien veille sur vos gravures au diamant, vos préférences de
              présentation et la mémoire de votre Personal Shopper.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Button variant="champagne" size="md" onClick={onOpenSalonPrive}>
              Ouvrir le Salon Privé
            </Button>
            <Button
              variant="ghost-dark"
              size="md"
              onClick={onOpenCatalogue}
            >
              Explorer les univers
            </Button>
          </div>
        </div>

        <ConciergeSectionNav
          options={navOptions}
          activeId={activeTab}
          onSelect={onSelectTab}
        />
      </section>

      {/* 1. OVERVIEW */}
      {activeTab === 'overview' && (
        <section aria-label="Aperçu de votre compte privé" className="grid grid-cols-12 gap-gutter-lg items-start">
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-gutter-lg">
            {selectedOrder ? (
              <OrderTrackingTimeline
                orderNumber={selectedOrder.orderNumber}
                statusLabel={selectedOrder.statusLabel}
                stages={selectedOrder.timeline}
                certificateCode={selectedOrder.certificateCode}
              />
            ) : (
              <AtelierEmptyState
                title="Aucune acquisition récente"
                description="Vos commandes gravées et certificats apparaîtront ici."
                actionLabel="Explorer les univers"
                onAction={onOpenCatalogue}
              />
            )}

            <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
                    Mémoire du Personal Shopper
                  </span>
                  <h2 className="font-headline text-headline-md text-espresso mt-0.5">
                    {memories.filter((m) => m.active).length} repères actifs pour vos conseils
                  </h2>
                </div>
                <Button variant="secondary" size="sm" onClick={() => onSelectTab('preferences')}>
                  Corriger ou gérer
                </Button>
              </div>
              <div className="flex flex-col gap-2">
                {memories.slice(0, 2).map((mem) => (
                  <div
                    key={mem.id}
                    className="rounded-lg bg-ivory border border-light-outline-variant px-3.5 py-2.5 flex items-start justify-between gap-3"
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="font-label text-label-md text-light-secondary">
                        {mem.category}
                      </span>
                      <span className="font-body text-body-md text-espresso">{mem.statement}</span>
                    </div>
                    <AtelierBadge variant={mem.active ? 'success' : 'sandstone'}>
                      {mem.active ? 'Actif' : 'Pause'}
                    </AtelierBadge>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 flex flex-col gap-4">
            <div className="rounded-xl bg-ivory border border-light-outline-variant p-gutter-lg flex flex-col gap-4">
              <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
                Signature &amp; Remise Favorite
              </span>
              <div className="rounded-xl bg-espresso text-champagne p-4 text-center border border-champagne/40">
                <span className="font-mono text-mono-sm text-ivory/70 uppercase block mb-1">
                  Monogramme enregistré
                </span>
                <span className="font-display italic text-headline-lg">
                  {preferences.defaultMonogram}
                </span>
              </div>
              <dl className="flex flex-col gap-2 text-body-md">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-light-on-surface-variant">Salon de référence</dt>
                  <dd className="text-espresso font-medium">{profile.preferredSalon}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-light-on-surface-variant">Lieu principal</dt>
                  <dd className="text-espresso font-medium">
                    {addresses.find((a) => a.isPrimary)?.label || 'Non défini'}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-light-on-surface-variant">Sceau de cire</dt>
                  <dd className="text-espresso capitalize font-medium">
                    Cire {preferences.waxSealColor}
                  </dd>
                </div>
              </dl>
              <div className="flex flex-wrap gap-2 pt-2 border-t border-light-outline-variant">
                <Button variant="secondary" size="sm" onClick={() => onSelectTab('orders')}>
                  Voir toutes mes commandes ({orders.length})
                </Button>
                <Button variant="secondary" size="sm" onClick={() => onSelectTab('privacy')}>
                  Confidentialité &amp; export
                </Button>
              </div>
            </div>

            {supportCases[0] && (
              <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-sm text-light-secondary">
                    {supportCases[0].reference}
                  </span>
                  <AtelierBadge variant="espresso">{supportCases[0].statusLabel}</AtelierBadge>
                </div>
                <h3 className="font-headline text-title-lg font-semibold text-espresso">
                  {supportCases[0].subject}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2">
                  {supportCases[0].messages[supportCases[0].messages.length - 1]?.body}
                </p>
                <Button variant="primary" size="sm" onClick={() => onSelectTab('support')}>
                  Ouvrir le fil d&apos;assistance
                </Button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 2. ORDERS & LIVE TRACKING DETAIL */}
      {activeTab === 'orders' && (
        <section aria-label="Historique et suivi des commandes" className="grid grid-cols-12 gap-gutter-xl items-start">
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-3">
            <h2 className="font-display text-headline-lg font-semibold text-espresso">
              Vos dossiers d&apos;atelier ({orders.length})
            </h2>
            {orders.length === 0 ? (
              <AtelierEmptyState
                title="Aucune commande enregistrée"
                description="Composez un premier coffret gravé depuis la boutique."
                actionLabel="Découvrir les créations"
                onAction={onOpenCatalogue}
              />
            ) : (
              orders.map((order) => {
                const isSelected = selectedOrder?.id === order.id;
                return (
                  <button
                    key={order.id}
                    type="button"
                    onClick={() => setSelectedOrderId(order.id)}
                    aria-pressed={isSelected}
                    className={`text-left rounded-xl p-4 border transition-colors cursor-pointer flex flex-col gap-2 ${
                      isSelected
                        ? 'bg-espresso text-ivory border-espresso'
                        : 'bg-light-surface-container-low text-espresso border-light-outline-variant hover:border-champagne'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-mono-sm ${
                          isSelected ? 'text-champagne' : 'text-light-secondary'
                        }`}
                      >
                        {order.orderNumber} · {order.dateLabel}
                      </span>
                      <span className="font-mono text-mono-sm tabular-nums">{order.total} €</span>
                    </div>
                    <span className="font-headline text-title-lg font-semibold">
                      {order.items.map((i) => i.name).join(' + ')}
                    </span>
                    <span
                      className={`font-label text-label-md ${
                        isSelected ? 'text-ivory/80' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {order.statusLabel}
                    </span>
                  </button>
                );
              })
            )}
          </div>

          <div className="col-span-12 lg:col-span-7 flex flex-col gap-5">
            {selectedOrder && (
              <>
                <OrderTrackingTimeline
                  orderNumber={selectedOrder.orderNumber}
                  statusLabel={selectedOrder.statusLabel}
                  stages={selectedOrder.timeline}
                  certificateCode={selectedOrder.certificateCode}
                />

                <div className="rounded-xl bg-ivory border border-light-outline-variant p-gutter-lg flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-light-outline-variant pb-3">
                    <div>
                      <span className="font-label text-label-md text-light-secondary uppercase">
                        Détail des pièces &amp; gravures
                      </span>
                      <h3 className="font-headline text-title-lg font-semibold text-espresso">
                        {selectedOrder.deliveryLabel}
                      </h3>
                    </div>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      {selectedOrder.addressSummary}
                    </span>
                  </div>

                  <ul className="flex flex-col gap-2.5">
                    {selectedOrder.items.map((item, idx) => (
                      <li
                        key={`${item.id}-${idx}`}
                        className="rounded-lg bg-light-surface-container-low border border-light-outline-variant/60 px-3.5 py-2.5 flex items-center justify-between gap-3"
                      >
                        <div>
                          <span className="font-headline text-title-md text-espresso block">
                            {item.quantity} × {item.name}
                          </span>
                          <span className="font-body text-body-md text-light-on-surface-variant">
                            {item.monogram ? `Gravure « ${item.monogram} »` : item.detail || 'Finition atelier'}
                          </span>
                        </div>
                        <span className="font-mono text-mono-sm text-espresso tabular-nums">
                          {item.price * item.quantity} €
                        </span>
                      </li>
                    ))}
                  </ul>

                  {selectedOrder.giftNote && (
                    <p className="font-display italic text-body-lg text-espresso bg-light-surface-container-low rounded-lg px-4 py-3 border border-light-outline-variant">
                      Mot calligraphié : « {selectedOrder.giftNote} »
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() =>
                        onNotify?.(
                          `Certificat ${selectedOrder.certificateCode} affiché en mode démonstration`
                        )
                      }
                    >
                      Certificat d&apos;authenticité ({selectedOrder.certificateCode})
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => {
                        setNewCaseOrderRef(selectedOrder.orderNumber);
                        setNewCaseSubject(`Question sur le dossier ${selectedOrder.orderNumber}`);
                        onSelectTab('support');
                      }}
                    >
                      Écrire au concierge pour ce dossier
                    </Button>
                  </div>
                </div>
              </>
            )}
          </div>
        </section>
      )}

      {/* 3. SAVED ADDRESSES */}
      {activeTab === 'addresses' && (
        <section aria-label="Carnet d'adresses de remise" className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-headline-lg font-semibold text-espresso">
                Lieux de remise confidentiels
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Vos écrins sont remis sous emballage neutre par coursier privé ou conservés rue
                Saint-Honoré.
              </p>
            </div>
            <Button
              variant="primary"
              size="md"
              onClick={() => setShowAddressForm((prev) => !prev)}
            >
              {showAddressForm ? 'Fermer le formulaire' : 'Ajouter une adresse'}
            </Button>
          </div>

          {showAddressForm && (
            <form
              onSubmit={handleCreateAddress}
              noValidate
              className="rounded-xl bg-light-surface-container-low border border-champagne/60 p-gutter-lg flex flex-col gap-4"
            >
              <h3 className="font-headline text-title-lg font-semibold text-espresso">
                Nouvelle adresse de livraison
              </h3>
              {addrError && (
                <AtelierErrorState
                  title="Adresse incomplète"
                  message={addrError}
                />
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <AtelierInput
                  label="Intitulé du lieu"
                  placeholder="Ex. Atelier Rive Gauche"
                  value={addrLabel}
                  onChange={(e) => setAddrLabel(e.target.value)}
                />
                <AtelierInput
                  label="Destinataire"
                  value={addrRecipient}
                  onChange={(e) => setAddrRecipient(e.target.value)}
                />
                <AtelierInput
                  label="Numéro et voie"
                  placeholder="Ex. 22 Rue Jacob"
                  value={addrLine1}
                  onChange={(e) => setAddrLine1(e.target.value)}
                />
                <div className="grid grid-cols-2 gap-3">
                  <AtelierInput
                    label="Code postal"
                    placeholder="75006"
                    value={addrPostalCode}
                    onChange={(e) => setAddrPostalCode(e.target.value)}
                  />
                  <AtelierInput
                    label="Ville"
                    value={addrCity}
                    onChange={(e) => setAddrCity(e.target.value)}
                  />
                </div>
                <AtelierInput
                  label="Téléphone pour le coursier"
                  placeholder="+33 6 ..."
                  value={addrPhone}
                  onChange={(e) => setAddrPhone(e.target.value)}
                />
                <AtelierInput
                  label="Instructions de remise"
                  placeholder="Code porte, loge, remise discrète…"
                  value={addrInstructions}
                  onChange={(e) => setAddrInstructions(e.target.value)}
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <Button type="submit" variant="primary" size="md">
                  Enregistrer l&apos;adresse
                </Button>
                <Button type="button" variant="secondary" size="md" onClick={() => setShowAddressForm(false)}>
                  Annuler
                </Button>
              </div>
            </form>
          )}

          {addresses.length === 0 ? (
            <AtelierEmptyState
              icon="location_off"
              title="Aucune adresse enregistrée dans votre carnet"
              description="Ajoutez une adresse de résidence ou de cabinet pour accélérer vos futures remises par coursier."
              actionLabel="Restaurer les adresses de démonstration"
              onAction={onRestoreDemoAddresses}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addresses.map((addr) => (
                <article
                  key={addr.id}
                  className={`rounded-xl border p-gutter-lg flex flex-col justify-between gap-4 ${
                    addr.isPrimary
                      ? 'bg-ivory border-espresso'
                      : 'bg-light-surface-container-low border-light-outline-variant'
                  }`}
                >
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-headline text-title-lg font-semibold text-espresso">
                        {addr.label}
                      </h3>
                      {addr.isPrimary && <AtelierBadge variant="espresso">Principale</AtelierBadge>}
                    </div>
                    <p className="font-body text-body-md text-espresso">
                      {addr.recipient} · {addr.line1}, {addr.postalCode} {addr.city}
                    </p>
                    <span className="font-mono text-mono-sm text-light-secondary">{addr.phone}</span>
                    {addr.deliveryInstructions && (
                      <p className="font-body text-body-md text-light-on-surface-variant italic">
                        {addr.deliveryInstructions}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-light-outline-variant">
                    {!addr.isPrimary && (
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => onSetPrimaryAddress(addr.id)}
                      >
                        Définir comme principale
                      </Button>
                    )}
                    <button
                      type="button"
                      onClick={() => onRemoveAddress(addr.id)}
                      className="px-3 py-1.5 rounded-full font-label text-label-md text-light-on-surface-variant hover:text-burgundy transition-colors cursor-pointer"
                    >
                      Retirer
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* 4. PREFERENCES & AI MEMORY MANAGEMENT */}
      {activeTab === 'preferences' && (
        <section
          aria-label="Préférences de maison et mémoire du Personal Shopper"
          className="grid grid-cols-12 gap-gutter-xl items-start"
        >
          <form
            onSubmit={handleSavePrefs}
            className="col-span-12 lg:col-span-5 rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-4"
          >
            <div>
              <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
                Atelier Sur-Mesure
              </span>
              <h2 className="font-display text-headline-lg font-semibold text-espresso mt-0.5">
                Préférences de gravure &amp; remise
              </h2>
            </div>

            <AtelierSelect
              label="Univers favori"
              value={prefDraft.preferredUniverse}
              onChange={(e) =>
                setPrefDraft((p) => ({ ...p, preferredUniverse: e.target.value as UniverseId }))
              }
            >
              {UNIVERSE_SHOWCASES.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.title}
                </option>
              ))}
            </AtelierSelect>

            <AtelierInput
              label="Monogramme par défaut"
              maxLength={24}
              showCharCount
              value={prefDraft.defaultMonogram}
              onChange={(e) => setPrefDraft((p) => ({ ...p, defaultMonogram: e.target.value }))}
            />

            <AtelierSelect
              label="Style de pointe diamant"
              value={prefDraft.engravingStyle}
              onChange={(e) =>
                setPrefDraft((p) => ({
                  ...p,
                  engravingStyle: e.target.value as EngravingStyleId,
                }))
              }
            >
              {ENGRAVING_STYLES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </AtelierSelect>

            <AtelierSelect
              label="Emplacement favori"
              value={prefDraft.engravingPlacement}
              onChange={(e) =>
                setPrefDraft((p) => ({
                  ...p,
                  engravingPlacement: e.target.value as EngravingPlacementId,
                }))
              }
            >
              {ENGRAVING_PLACEMENTS.map((pl) => (
                <option key={pl.id} value={pl.id}>
                  {pl.label}
                </option>
              ))}
            </AtelierSelect>

            <AtelierSelect
              label="Cachet de cire"
              value={prefDraft.waxSealColor}
              onChange={(e) =>
                setPrefDraft((p) => ({
                  ...p,
                  waxSealColor: e.target.value as CustomerPreferences['waxSealColor'],
                }))
              }
            >
              <option value="bordeaux">Cire Bordeaux Signature</option>
              <option value="champagne">Cire Or Champagne</option>
              <option value="ivoire">Cire Ivoire Écume</option>
            </AtelierSelect>

            <Button id="concierge-save-prefs" type="submit" variant="primary" size="md">
              Enregistrer mes préférences
            </Button>

            {prefsSavedBanner && (
              <p role="status" className="font-label text-label-md text-success">
                Préférences synchronisées avec l’Atelier Sur-Mesure et le Salon Privé.
              </p>
            )}
          </form>

          <div className="col-span-12 lg:col-span-7 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
                  Transparence Personal Shopper
                </span>
                <h2 className="font-display text-headline-lg font-semibold text-espresso mt-0.5">
                  Mémoire personnalisée ({memories.length})
                </h2>
              </div>
              {memories.length > 0 && (
                <button
                  type="button"
                  onClick={() => setConfirmClearMemories((prev) => !prev)}
                  className="font-label text-label-md text-burgundy hover:underline cursor-pointer"
                >
                  Effacer toute la mémoire
                </button>
              )}
            </div>

            {confirmClearMemories && (
              <div className="rounded-xl bg-light-error-container/55 border border-light-error/30 p-4 flex flex-wrap items-center justify-between gap-3">
                <p className="font-body text-body-md text-espresso">
                  Confirmez-vous l’oubli immédiat de tous les repères mémorisés par votre conseiller ?
                </p>
                <div className="flex items-center gap-2">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      onClearMemories();
                      setConfirmClearMemories(false);
                    }}
                  >
                    Confirmer l&apos;oubli
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => setConfirmClearMemories(false)}>
                    Annuler
                  </Button>
                </div>
              </div>
            )}

            <form
              onSubmit={handleAddMemorySubmit}
              className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col sm:flex-row items-stretch sm:items-end gap-3"
            >
              <AtelierSelect
                label="Catégorie"
                value={newMemoryCat}
                onChange={(e) => setNewMemoryCat(e.target.value as MemoryItem['category'])}
              >
                <option value="Destinataire">Destinataire</option>
                <option value="Gravure">Gravure</option>
                <option value="Matière & Style">Matière &amp; Style</option>
                <option value="Budget">Budget</option>
              </AtelierSelect>
              <AtelierInput
                id="concierge-new-memory"
                label="Ajouter un repère au Personal Shopper"
                placeholder="Ex. Préfère le bronze satiné au laiton poli…"
                value={newMemoryText}
                onChange={(e) => setNewMemoryText(e.target.value)}
              />
              <Button type="submit" variant="primary" size="md">
                Ajouter
              </Button>
            </form>

            {memories.length === 0 ? (
              <AtelierEmptyState
                icon="psychology_alt"
                title="Mémoire du Personal Shopper vierge"
                description="Votre conseiller repartira de zéro lors de chaque session tant que vous n’ajoutez pas de repère ci-dessus."
              />
            ) : (
              <div className="flex flex-col gap-3">
                {memories.map((item) => (
                  <MemoryLedgerCard
                    key={item.id}
                    {...item}
                    onUpdateStatement={onUpdateMemory}
                    onToggleActive={onToggleMemory}
                    onDelete={onDeleteMemory}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 5. PRIVACY, CONSENT, EXPORT & DELETION REQUESTS */}
      {activeTab === 'privacy' && (
        <section aria-label="Confidentialité, export et effacement" className="grid grid-cols-12 gap-gutter-xl items-start">
          <div className="col-span-12 lg:col-span-6 flex flex-col gap-4">
            <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-4">
              <h2 className="font-display text-headline-lg font-semibold text-espresso">
                Consentements &amp; usage de la mémoire
              </h2>
              <AtelierChoiceControl
                checked={privacyState.personalizationEnabled}
                onChange={(checked) =>
                  onUpdatePrivacy({ ...privacyState, personalizationEnabled: checked })
                }
                label="Recommandations adaptées en boutique"
                sublabel="Ajuste la vitrine Bento selon vos univers préférés"
              />
              <AtelierChoiceControl
                checked={privacyState.conversationMemoryEnabled}
                onChange={(checked) =>
                  onUpdatePrivacy({ ...privacyState, conversationMemoryEnabled: checked })
                }
                label="Mémorisation continue dans le Salon Privé"
                sublabel="Conserve les repères éditables d’une visite à l’autre"
              />
            </div>

            <div className="rounded-xl bg-ivory border border-light-outline-variant p-gutter-lg flex flex-col gap-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-label text-label-md text-light-secondary uppercase">
                    Portabilité RGPD
                  </span>
                  <h3 className="font-headline text-title-lg font-semibold text-espresso">
                    Exporter mon dossier complet (JSON)
                  </h3>
                </div>
                {privacyState.lastExportAt && (
                  <AtelierBadge variant="success">{privacyState.lastExportAt}</AtelierBadge>
                )}
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Téléchargez l’archive structurée de votre profil, vos commandes, vos adresses, vos
                repères de mémoire et vos échanges d’assistance.
              </p>
              <Button
                id="concierge-export-json"
                variant="primary"
                size="md"
                isLoading={isExporting}
                onClick={handleTriggerExport}
              >
                Générer et télécharger mon archive JSON
              </Button>

              {exportPreviewJson && (
                <div className="flex flex-col gap-2 pt-2">
                  <span className="font-mono text-mono-sm text-light-secondary">
                    Archive générée ({exportCount} enregistrements)
                  </span>
                  <pre className="max-h-56 overflow-auto rounded-lg bg-espresso text-ivory/90 p-3 font-mono text-mono-sm">
                    {exportPreviewJson}
                  </pre>
                </div>
              )}
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6 flex flex-col gap-4">
            {privacyState.deletionRequestStatus === 'scheduled' ? (
              <AtelierSuccessState
                eyebrow={`Demande enregistrée · Échéance ${privacyState.deletionScheduledDate}`}
                title="Effacement du compte programmé"
                description="Vos données personnelles et votre mémoire Salon Privé seront purgées sous 30 jours. Vous pouvez encore révoquer cette demande à tout moment."
                actionLabel="Révoquer la demande d'effacement"
                onAction={() =>
                  onUpdatePrivacy({
                    ...privacyState,
                    deletionRequestStatus: 'none',
                    deletionScheduledDate: undefined,
                  })
                }
              />
            ) : (
              <div className="rounded-xl bg-light-surface-container-low border border-light-error/30 p-gutter-lg flex flex-col gap-4">
                <span className="font-label text-label-md text-burgundy uppercase tracking-widest">
                  Droit à l&apos;oubli
                </span>
                <h2 className="font-display text-headline-lg font-semibold text-espresso">
                  Demander la suppression du compte
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  L’effacement supprime vos adresses, vos préférences et la mémoire du Personal
                  Shopper tout en conservant le certificat d’authenticité horlogère si vous le
                  souhaitez.
                </p>

                {!showDeleteConfirm ? (
                  <Button
                    id="concierge-request-deletion"
                    variant="secondary"
                    size="md"
                    onClick={() => setShowDeleteConfirm(true)}
                  >
                    Initier une demande d&apos;effacement
                  </Button>
                ) : (
                  <form onSubmit={handleConfirmDeletion} className="flex flex-col gap-3 pt-2 border-t border-light-outline-variant">
                    <AtelierInput
                      id="concierge-delete-confirm-input"
                      label="Saisissez EFFACER pour confirmer"
                      placeholder="EFFACER"
                      value={deleteConfirmText}
                      onChange={(e) => {
                        setDeleteConfirmText(e.target.value);
                        if (deleteError) setDeleteError(undefined);
                      }}
                      error={deleteError}
                    />
                    <div className="flex flex-wrap gap-2">
                      <Button id="concierge-confirm-deletion" type="submit" variant="primary" size="md">
                        Confirmer l&apos;effacement
                      </Button>
                      <Button type="button" variant="secondary" size="md" onClick={() => setShowDeleteConfirm(false)}>
                        Annuler
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 6. SUPPORT, SYNCHRONIZED CONVERSATIONS & CASE DETAILS */}
      {activeTab === 'support' && (
        <section aria-label="Assistance, dossiers et historique Salon Privé" className="flex flex-col gap-6">
          <div className="grid grid-cols-12 gap-gutter-lg items-start">
            {/* Case List + New Request */}
            <div className="col-span-12 lg:col-span-5 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-headline-lg font-semibold text-espresso">
                  Dossiers d&apos;assistance ({supportCases.length})
                </h2>
                <button
                  type="button"
                  onClick={() => setSupportSyncError((prev) => !prev)}
                  className="font-label text-label-md text-light-on-surface-variant hover:text-burgundy cursor-pointer"
                >
                  {supportSyncError ? 'Masquer alerte' : 'Tester erreur sync'}
                </button>
              </div>

              {supportSyncError && (
                <AtelierErrorState
                  title="Messagerie d’établi momentanément lente"
                  message="Les échanges restent enregistrés localement en mode démonstration. Relancez l’actualisation."
                  onRetry={() => {
                    setSupportSyncError(false);
                    setIsSyncingSupport(true);
                    window.setTimeout(() => setIsSyncingSupport(false), 320);
                  }}
                />
              )}

              {isSyncingSupport ? (
                <AtelierLoadingState label="Actualisation des dossiers Paris…" rows={3} />
              ) : (
                <div className="flex flex-col gap-2.5">
                  {supportCases.map((sc) => {
                    const isSelected = selectedCase?.id === sc.id;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => setSelectedCaseId(sc.id)}
                        aria-pressed={isSelected}
                        className={`text-left rounded-xl p-4 border transition-colors cursor-pointer flex flex-col gap-1.5 ${
                          isSelected
                            ? 'bg-espresso text-ivory border-espresso'
                            : 'bg-light-surface-container-low text-espresso border-light-outline-variant hover:border-champagne'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-mono text-mono-sm ${
                              isSelected ? 'text-champagne' : 'text-light-secondary'
                            }`}
                          >
                            {sc.reference} {sc.orderRef ? `· ${sc.orderRef}` : ''}
                          </span>
                          <span className="font-label text-label-md">{sc.statusLabel}</span>
                        </div>
                        <span className="font-headline text-title-md font-semibold">{sc.subject}</span>
                        <span
                          className={`font-mono text-mono-sm ${
                            isSelected ? 'text-ivory/75' : 'text-light-on-surface-variant'
                          }`}
                        >
                          {sc.updatedAt}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              <form
                onSubmit={handleSubmitSupportCase}
                noValidate
                className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-3"
              >
                <h3 className="font-headline text-title-lg font-semibold text-espresso">
                  Nouvelle sollicitation concierge
                </h3>
                {caseError && <AtelierErrorState title="Demande incomplète" message={caseError} />}
                <AtelierInput
                  id="concierge-new-case-subject"
                  label="Objet"
                  placeholder="Ex. Ajustement chaîne Albert ou coffret mariage"
                  value={newCaseSubject}
                  onChange={(e) => setNewCaseSubject(e.target.value)}
                />
                <AtelierSelect
                  label="Dossier lié"
                  value={newCaseOrderRef}
                  onChange={(e) => setNewCaseOrderRef(e.target.value)}
                >
                  <option value="">Demande générale</option>
                  {orders.map((o) => (
                    <option key={o.id} value={o.orderNumber}>
                      {o.orderNumber} · {o.total} €
                    </option>
                  ))}
                </AtelierSelect>
                <AtelierTextarea
                  id="concierge-new-case-body"
                  rows={3}
                  label="Votre message au maître graveur ou concierge"
                  placeholder="Précisez votre demande…"
                  value={newCaseBody}
                  onChange={(e) => setNewCaseBody(e.target.value)}
                />
                <Button id="concierge-submit-case" type="submit" variant="primary" size="md">
                  Transmettre au concierge
                </Button>
              </form>
            </div>

            {/* Selected Case Detail + Synchronized Shopper Archive */}
            <div className="col-span-12 lg:col-span-7 flex flex-col gap-5">
              {selectedCase && (
                <div className="rounded-xl bg-ivory border border-light-outline-variant p-gutter-lg flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-light-outline-variant pb-3">
                    <div>
                      <span className="font-mono text-mono-sm text-light-secondary">
                        {selectedCase.reference} · {selectedCase.priorityLabel}
                      </span>
                      <h3 className="font-headline text-headline-md font-semibold text-espresso">
                        {selectedCase.subject}
                      </h3>
                    </div>
                    <AtelierBadge variant={selectedCase.status === 'resolu' ? 'success' : 'espresso'}>
                      {selectedCase.statusLabel}
                    </AtelierBadge>
                  </div>

                  <div className="flex flex-col gap-3">
                    {selectedCase.messages.map((m) => (
                      <div
                        key={m.id}
                        className={`rounded-xl p-3.5 border ${
                          m.author === 'Vous'
                            ? 'bg-light-surface-container-low border-light-outline-variant ml-6'
                            : 'bg-espresso text-ivory border-espresso mr-6'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span
                            className={`font-label text-label-md ${
                              m.author === 'Vous' ? 'text-light-secondary' : 'text-champagne'
                            }`}
                          >
                            {m.author}
                          </span>
                          <span
                            className={`font-mono text-mono-sm ${
                              m.author === 'Vous' ? 'text-light-on-surface-variant' : 'text-ivory/70'
                            }`}
                          >
                            {m.timestamp}
                          </span>
                        </div>
                        <p className="font-body text-body-md text-pretty">{m.body}</p>
                      </div>
                    ))}
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!replyDraft.trim()) return;
                      onReplySupportCase(selectedCase.id, replyDraft.trim());
                      setReplyDraft('');
                    }}
                    className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-light-outline-variant"
                  >
                    <AtelierInput
                      value={replyDraft}
                      onChange={(e) => setReplyDraft(e.target.value)}
                      placeholder="Répondre dans ce dossier d'assistance…"
                      aria-label="Répondre dans ce dossier"
                    />
                    <Button type="submit" variant="primary" size="md">
                      Envoyer
                    </Button>
                  </form>
                </div>
              )}

              {/* Synchronized Personal Shopper Conversation History */}
              <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-label text-label-md text-light-secondary uppercase tracking-widest">
                      Fil Synchronisé
                    </span>
                    <h3 className="font-headline text-title-lg font-semibold text-espresso">
                      Historique Salon Privé &amp; Personal Shopper ({shopperMessages.length})
                    </h3>
                  </div>
                  <Button variant="secondary" size="sm" onClick={onOpenSalonPrive}>
                    Reprendre la conversation
                  </Button>
                </div>

                <div className="flex flex-col gap-2 max-h-60 overflow-y-auto pr-1">
                  {shopperMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className="rounded-lg bg-ivory border border-light-outline-variant px-3.5 py-2.5 flex flex-col gap-1"
                    >
                      <span className="font-label text-label-md text-light-secondary">
                        {msg.kicker || (msg.role === 'user' ? 'Vous' : 'Personal Shopper')}
                      </span>
                      <p className="font-body text-body-md text-espresso">{msg.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <AtelierUnavailableState
                editionLabel="Ligne directe Paris · Horaires atelier"
                title="Standard téléphonique Rue Saint-Honoré fermé ce soir"
                description="Nos maîtres graveurs et conseillers vous répondent en priorité par écrit dans votre dossier ci-dessus dès l’ouverture à 9h30."
                actionLabel="Ouvrir le Salon Privé"
                onAction={onOpenSalonPrive}
              />
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
