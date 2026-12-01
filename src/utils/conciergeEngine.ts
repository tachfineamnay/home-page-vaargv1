import { ALL_PIECES, BagItem, IMAGES, ProductFamily } from '../data/atelierCatalog';
import {
  EngravingPlacementId,
  EngravingStyleId,
  NewsletterConsentState,
} from './shopperEngine';

export type UniverseId = Exclude<ProductFamily, 'toutes'>;

export interface UniverseShowcase {
  id: UniverseId;
  title: string;
  subtitle: string;
  refCountLabel: string;
  priceSpan: string;
  editorialStory: string;
  craftNote: string;
  idealContext: string;
  image: string;
  heroPieceId: string;
  pieceIds: string[];
  compatibleAccessoryLabels: string[];
}

export interface CollectionShowcase {
  id: string;
  label: string;
  badge: string;
  story: string;
  craftNote: string;
  pieceIds: string[];
}

export const UNIVERSE_SHOWCASES: UniverseShowcase[] = [
  {
    id: 'montres',
    title: 'Horlogerie de Poche',
    subtitle: 'Calibres apparents, savonnettes 17 rubis et Lépine',
    refCountLabel: '114 créations',
    priceSpan: '149 € – 219 €',
    editorialStory:
      'Assemblées dans le respect des proportions 1925, nos montres à gousset marient boîtiers en laiton doré ou bronze satiné, verres minéraux double face et chaînes Albert à fermoir T.',
    craftNote: 'Contrôle de marche 48h · Gravure pointe diamant sur dos plein ou clapet',
    idealContext: '50 ans, transmission familiale, témoin de mariage & collectionneur',
    image: IMAGES.pocketWatch,
    heroPieceId: 'opera-squelette',
    pieceIds: ['opera-squelette', 'concorde-savonnette', 'palais-royal-lepine'],
    compatibleAccessoryLabels: ['Chaîne Albert laiton doré', 'Chaîne double maillon & onyx'],
  },
  {
    id: 'fumeurs',
    title: 'Flamme & Fumoir',
    subtitle: 'Briquets guillochés à pierre et étuis Art Déco',
    refCountLabel: '58 créations',
    priceSpan: '65 € – 89 €',
    editorialStory:
      'Façonnés en laiton massif poli miroir ou bronze vieilli à la main, nos briquets à molette offrent une sonorité franche et une flamme douce réglable pour l’usage quotidien.',
    craftNote: 'Laiton guilloché rue Saint-Honoré · Tranche ou flanc gravable sous 48h',
    idealContext: 'Présent sous 120 €, témoins de mariage & pochettes habillées',
    image: IMAGES.lighter,
    heroPieceId: 'briquet-heritage',
    pieceIds: ['briquet-heritage', 'briquet-elysee', 'etui-vendome'],
    compatibleAccessoryLabels: ['Étui de poche cuir sellier', 'Entonnoir & pierre d’atelier'],
  },
  {
    id: 'flasques',
    title: 'Flasques & Voyage',
    subtitle: 'Acier alimentaire gainé de cuir pleine fleur',
    refCountLabel: '38 créations',
    priceSpan: '69 € – 95 €',
    editorialStory:
      'Pensées pour se glisser dans une veste de laine, nos flasques épousent la courbe de la poche grâce au cuir sellier surpiqué et à un cartouche de laiton réservé à votre date.',
    craftNote: 'Acier inoxydable 304 · Bouchon captif usiné & entonnoir laiton fourni',
    idealContext: 'Cérémonie, escapade & gravure de date mémorable',
    image: IMAGES.flask,
    heroPieceId: 'flasque-saint-germain',
    pieceIds: ['flasque-saint-germain', 'fiole-prohibition-1924'],
    compatibleAccessoryLabels: ['Étui de poche cuir sellier', 'Entonnoir & pierre d’atelier'],
  },
  {
    id: 'ecriture',
    title: 'Écriture & Bureau',
    subtitle: 'Plumes laquées 12 couches et rollers guillochés',
    refCountLabel: '42 créations',
    priceSpan: '98 € – 129 €',
    editorialStory:
      'Inspirés des cabinets de lecture de Montparnasse, nos instruments privilégient l’équilibre du laiton sous une laque noire profonde ou un guillochage chevrons champagne.',
    craftNote: 'Plume gravée années 1920 · Capuchon personnalisable aux initiales',
    idealContext: 'Signature d’actes, jubilé professionnel & cadeaux d’écriture',
    image: IMAGES.fountainPen,
    heroPieceId: 'stylo-montparnasse',
    pieceIds: ['stylo-montparnasse', 'roller-saint-sulpice'],
    compatibleAccessoryLabels: ['Étui de poche cuir sellier', 'Écrin velours & cire scellée'],
  },
  {
    id: 'coffrets',
    title: 'Coffrets & Parures',
    subtitle: 'Écrins d’acajou, chaînes Albert et boutons d’onyx',
    refCountLabel: '60 créations',
    priceSpan: '35 € – 214 €',
    editorialStory:
      'Chaque coffret quitte la rue Saint-Honoré enveloppé de papier vergé ivoire, noué d’un ruban de satin champagne et cacheté d’un sceau de cire pressé à la main.',
    craftNote: 'Acajou verni & velours · Carte manuscrite calligraphiée incluse',
    idealContext: 'Grandes occasions, remise officielle & composition sur-mesure',
    image: IMAGES.coffretPrestige,
    heroPieceId: 'coffret-opera-albert',
    pieceIds: ['coffret-opera-albert', 'accessoires-1920', 'sceau-coffret-sur-mesure'],
    compatibleAccessoryLabels: ['Chaîne double maillon & onyx', 'Écrin velours & cire scellée'],
  },
];

export const COLLECTION_SHOWCASES: CollectionShowcase[] = [
  {
    id: 'Toutes',
    label: 'Toutes',
    badge: '312 créations',
    story: 'L’ensemble des créations exposées à Paris, prêtes pour la gravure pointe diamant.',
    craftNote: 'Atelier rue Saint-Honoré · Délai de gravure 48h',
    pieceIds: ALL_PIECES.map((p) => p.id),
  },
  {
    id: '50 ans',
    label: '50 ans',
    badge: 'Transmission · 18 réf.',
    story: 'Des garde-temps et instruments d’écriture pensés pour traverser les générations.',
    craftNote: 'Gravure monogramme & année offerte',
    pieceIds: ['opera-squelette', 'coffret-opera-albert', 'stylo-montparnasse', 'concorde-savonnette', 'palais-royal-lepine', 'roller-saint-sulpice'],
  },
  {
    id: 'Mariage',
    label: 'Mariage',
    badge: 'Témoins & Cérémonie · 24 réf.',
    story: 'Accords horlogers, flasques sellier et boutons d’onyx gravés à la date de l’union.',
    craftNote: 'Sceau de cire bordeaux ou champagne sur chaque écrin',
    pieceIds: ['coffret-opera-albert', 'flasque-saint-germain', 'palais-royal-lepine', 'briquet-heritage', 'briquet-elysee', 'accessoires-1920'],
  },
  {
    id: 'Collection',
    label: 'Collection',
    badge: 'Éditions guillochées · 14 réf.',
    story: 'Calibres mécaniques apparents, clapets 17 rubis et laiton brossé d’inspiration 1925.',
    craftNote: 'Contrôle d’atelier et certificat numéroté',
    pieceIds: ['concorde-savonnette', 'opera-squelette', 'etui-vendome', 'stylo-montparnasse', 'coffret-opera-albert'],
  },
  {
    id: 'Sous 120 €',
    label: 'Sous 120 €',
    badge: 'Attentions choisies · 48 réf.',
    story: 'Briquets à pierre, fioles et parures accessibles avec toute l’attention de la maison.',
    craftNote: 'Gravure pointe diamant & pochette velours incluses',
    pieceIds: ['briquet-heritage', 'flasque-saint-germain', 'roller-saint-sulpice', 'briquet-elysee', 'etui-vendome', 'fiole-prohibition-1924', 'accessoires-1920'],
  },
];

export type OrderStatus = 'en-gravure' | 'expediee' | 'livree';

export interface OrderTimelineStep {
  id: string;
  label: string;
  detail: string;
  timestamp: string;
  state: 'done' | 'active' | 'upcoming';
}

export interface CustomerOrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  monogram?: string;
  detail?: string;
}

export interface CustomerOrder {
  id: string;
  orderNumber: string;
  dateLabel: string;
  status: OrderStatus;
  statusLabel: string;
  deliveryMode: 'courier' | 'boutique';
  deliveryLabel: string;
  addressSummary: string;
  giftNote?: string;
  total: number;
  items: CustomerOrderItem[];
  timeline: OrderTimelineStep[];
  certificateCode: string;
}

export interface SavedAddress {
  id: string;
  label: string;
  recipient: string;
  line1: string;
  postalCode: string;
  city: string;
  country: string;
  phone: string;
  deliveryInstructions?: string;
  isPrimary: boolean;
}

export interface CustomerPreferences {
  preferredUniverse: UniverseId;
  defaultMonogram: string;
  engravingStyle: EngravingStyleId;
  engravingPlacement: EngravingPlacementId;
  waxSealColor: 'bordeaux' | 'champagne' | 'ivoire';
  deliveryCadence: 'courier-48h' | 'boutique-sh';
  correspondanceNewsletter: NewsletterConsentState;
}

export interface MemoryItem {
  id: string;
  category: 'Destinataire' | 'Gravure' | 'Matière & Style' | 'Budget';
  statement: string;
  source: string;
  updatedAt: string;
  active: boolean;
}

export type SupportCaseStatus = 'en-cours' | 'resolu';

export interface SupportCaseMessage {
  id: string;
  author: 'Vous' | 'Conciergerie Paris';
  timestamp: string;
  body: string;
}

export interface SupportCase {
  id: string;
  reference: string;
  subject: string;
  orderRef?: string;
  status: SupportCaseStatus;
  statusLabel: string;
  updatedAt: string;
  priorityLabel: string;
  messages: SupportCaseMessage[];
}

export interface PrivacyState {
  personalizationEnabled: boolean;
  conversationMemoryEnabled: boolean;
  lastExportAt: string | null;
  deletionRequestStatus: 'none' | 'scheduled';
  deletionScheduledDate?: string;
}

export interface MemberProfile {
  fullName: string;
  title: string;
  email: string;
  memberSince: string;
  tierLabel: string;
  salonCode: string;
  preferredSalon: string;
}

export const DEMO_MEMBER_PROFILE: MemberProfile = {
  fullName: 'Henri de Montfort',
  title: 'M.',
  email: 'h.montfort@atelier-paris.fr',
  memberSince: 'Membre depuis 2024',
  tierLabel: 'Cercle Saint-Honoré',
  salonCode: 'R20-SH-1925',
  preferredSalon: '24 Rue Saint-Honoré · Paris Ier',
};

export const INITIAL_ORDERS: CustomerOrder[] = [
  {
    id: 'ord-r20-4812',
    orderNumber: 'R20-4812',
    dateLabel: '28 nov. 2026',
    status: 'en-gravure',
    statusLabel: 'Gravure pointe diamant en cours',
    deliveryMode: 'courier',
    deliveryLabel: 'Coursier Paris · 48h',
    addressSummary: '14 Rue de l’Université, 75007 Paris',
    giftNote: 'Joyeux 50e anniversaire, avec toute notre admiration.',
    total: 224,
    certificateCode: 'CERT-OP-1925-4812',
    items: [
      {
        id: 'opera-squelette',
        name: 'Opéra Squelette',
        quantity: 1,
        price: 189,
        monogram: 'R.M. · 1976',
        detail: 'Calibre apparent · 47 mm',
      },
      {
        id: 'chaine-albert',
        name: 'Chaîne Albert laiton doré',
        quantity: 1,
        price: 35,
        detail: 'Fermoir T d’époque',
      },
    ],
    timeline: [
      {
        id: 'step-1',
        label: 'Dossier enregistré',
        detail: 'Validation du monogramme « R.M. · 1976 » et contrôle d’atelier.',
        timestamp: '28 nov. · 14:15',
        state: 'done',
      },
      {
        id: 'step-2',
        label: 'Gravure à l’établi Paris',
        detail: 'Pointe diamant sur le dos du boîtier en laiton doré (Style Classique Italique).',
        timestamp: 'En cours · Paris Ier',
        state: 'active',
      },
      {
        id: 'step-3',
        label: 'Sceau de cire & écrin acajou',
        detail: 'Enveloppe vergée ivoire, carte manuscrite et cachet bordeaux.',
        timestamp: 'Prévu sous 24h',
        state: 'upcoming',
      },
      {
        id: 'step-4',
        label: 'Remise par coursier privé',
        detail: 'Livraison sur rendez-vous à Saint-Germain-des-Prés.',
        timestamp: 'Prévu 30 nov.',
        state: 'upcoming',
      },
    ],
  },
  {
    id: 'ord-r20-3109',
    orderNumber: 'R20-3109',
    dateLabel: '14 oct. 2026',
    status: 'livree',
    statusLabel: 'Remise en main propre',
    deliveryMode: 'boutique',
    deliveryLabel: 'Retrait Rue Saint-Honoré',
    addressSummary: '24 Rue Saint-Honoré, 75001 Paris',
    giftNote: 'Pour les signatures de cet automne.',
    total: 129,
    certificateCode: 'CERT-MP-1925-3109',
    items: [
      {
        id: 'stylo-montparnasse',
        name: 'Stylo Montparnasse',
        quantity: 1,
        price: 129,
        monogram: 'H.M.',
        detail: 'Laque noire 12 couches & attributs or',
      },
    ],
    timeline: [
      {
        id: 'step-1',
        label: 'Dossier enregistré',
        detail: 'Réservation validée au Salon Privé.',
        timestamp: '14 oct. · 10:40',
        state: 'done',
      },
      {
        id: 'step-2',
        label: 'Gravure capuchon',
        detail: 'Pointe diamant « H.M. » exécutée et contrôlée à la loupe.',
        timestamp: '14 oct. · 16:20',
        state: 'done',
      },
      {
        id: 'step-3',
        label: 'Mise à disposition en salon',
        detail: 'Écrin préparé au 24 Rue Saint-Honoré.',
        timestamp: '15 oct. · 11:00',
        state: 'done',
      },
      {
        id: 'step-4',
        label: 'Remise effectuée',
        detail: 'Remis contre signature en boutique.',
        timestamp: '16 oct. · 17:35',
        state: 'done',
      },
    ],
  },
];

export const INITIAL_ADDRESSES: SavedAddress[] = [
  {
    id: 'addr-paris-7',
    label: 'Résidence Saint-Germain',
    recipient: 'Henri de Montfort',
    line1: '14 Rue de l’Université',
    postalCode: '75007',
    city: 'Paris',
    country: 'France',
    phone: '+33 6 42 18 90 12',
    deliveryInstructions: 'Remettre à la loge ou sur rendez-vous après 18h.',
    isPrimary: true,
  },
  {
    id: 'addr-paris-8',
    label: 'Cabinet Monceau',
    recipient: 'Henri de Montfort',
    line1: '8 Avenue Velasquez',
    postalCode: '75008',
    city: 'Paris',
    country: 'France',
    phone: '+33 1 42 68 55 10',
    deliveryInstructions: 'Accueil au premier étage · remise discrète sans logo apparent.',
    isPrimary: false,
  },
];

export const INITIAL_CUSTOMER_PREFERENCES: CustomerPreferences = {
  preferredUniverse: 'montres',
  defaultMonogram: 'R.M. · 1976',
  engravingStyle: 'classique',
  engravingPlacement: 'dos',
  waxSealColor: 'bordeaux',
  deliveryCadence: 'courier-48h',
  correspondanceNewsletter: {
    archivesAndEditions: true,
    parisInvitations: true,
    privateAdvisory: false,
  },
};

export const INITIAL_AI_MEMORIES: MemoryItem[] = [
  {
    id: 'mem-1',
    category: 'Destinataire',
    statement: 'Préparation du 50e anniversaire paternel — goût marqué pour l’horlogerie mécanique.',
    source: 'Salon Privé',
    updatedAt: '28 nov. 2026',
    active: true,
  },
  {
    id: 'mem-2',
    category: 'Gravure',
    statement: 'Privilégier la gravure Classique Italique « R.M. · 1976 » au dos du boîtier.',
    source: 'Atelier Sur-Mesure',
    updatedAt: '28 nov. 2026',
    active: true,
  },
  {
    id: 'mem-3',
    category: 'Matière & Style',
    statement: 'Affinité pour le laiton massif doré, la laque noire et le cuir pleine fleur.',
    source: 'Parcours guidé',
    updatedAt: '16 oct. 2026',
    active: true,
  },
  {
    id: 'mem-4',
    category: 'Budget',
    statement: 'Enveloppe privilégiée entre 150 € et 230 € pour les pièces de transmission.',
    source: 'Personal Shopper',
    updatedAt: '14 oct. 2026',
    active: false,
  },
];

export const INITIAL_SUPPORT_CASES: SupportCase[] = [
  {
    id: 'case-1',
    reference: 'CONC-884',
    subject: 'Vérification du centrage de la gravure « R.M. · 1976 »',
    orderRef: 'R20-4812',
    status: 'en-cours',
    statusLabel: 'Suivi maître graveur',
    updatedAt: 'Aujourd’hui · 11:20',
    priorityLabel: 'Conciergerie Paris',
    messages: [
      {
        id: 'm1',
        author: 'Vous',
        timestamp: 'Hier · 18:05',
        body: 'Souhaitant offrir cette montre pour ses 50 ans samedi, pourriez-vous confirmer que la date 1976 figurera sous les initiales R.M. ?',
      },
      {
        id: 'm2',
        author: 'Conciergerie Paris',
        timestamp: 'Aujourd’hui · 11:20',
        body: 'Bonjour Monsieur de Montfort. Notre maître graveur a centré « R.M. » en italique classique avec « 1976 » juste au-dessous sur le fond du boîtier. Le coursier est prévu pour demain en fin d’après-midi.',
      },
    ],
  },
  {
    id: 'case-2',
    reference: 'CONC-612',
    subject: 'Cartouches d’encre & entretien du Stylo Montparnasse',
    orderRef: 'R20-3109',
    status: 'resolu',
    statusLabel: 'Clos avec satisfaction',
    updatedAt: '19 oct. 2026',
    priorityLabel: 'Archives & Entretien',
    messages: [
      {
        id: 'm3',
        author: 'Vous',
        timestamp: '18 oct. · 09:40',
        body: 'Le convertisseur à piston est-il déjà installé dans l’écrin du Stylo Montparnasse ?',
      },
      {
        id: 'm4',
        author: 'Conciergerie Paris',
        timestamp: '19 oct. · 10:15',
        body: 'Oui, il est monté d’origine avec deux cartouches noir d’archive en réserve sous le plateau velours.',
      },
    ],
  },
];

export const INITIAL_PRIVACY_STATE: PrivacyState = {
  personalizationEnabled: true,
  conversationMemoryEnabled: true,
  lastExportAt: null,
  deletionRequestStatus: 'none',
};

export function validateSignInEmail(email: string): { valid: boolean; error?: string } {
  const clean = email.trim();
  if (!clean) {
    return { valid: false, error: 'Veuillez saisir votre adresse électronique de membre.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
    return { valid: false, error: 'Le format de l’adresse électronique semble incomplet.' };
  }
  return { valid: true };
}

export function validateVerificationCode(code: string): { valid: boolean; error?: string } {
  const clean = code.replace(/\s+/g, '');
  if (!clean) {
    return { valid: false, error: 'Saisissez le code confidentiel à 4 chiffres.' };
  }
  if (!/^\d{4,6}$/.test(clean)) {
    return { valid: false, error: 'Le code confidentiel doit comporter 4 à 6 chiffres.' };
  }
  return { valid: true };
}

export function validateAddressInput(input: {
  label: string;
  recipient: string;
  line1: string;
  postalCode: string;
  city: string;
}): { valid: boolean; error?: string } {
  if (!input.label.trim() || !input.recipient.trim()) {
    return { valid: false, error: 'Indiquez un intitulé de lieu et un destinataire.' };
  }
  if (!input.line1.trim() || !input.city.trim()) {
    return { valid: false, error: 'Renseignez l’adresse complète et la ville.' };
  }
  if (!/^\d{4,6}$/.test(input.postalCode.trim())) {
    return { valid: false, error: 'Le code postal doit comporter 4 à 6 chiffres.' };
  }
  return { valid: true };
}

export function validateSupportCaseInput(
  subject: string,
  message: string
): { valid: boolean; error?: string } {
  if (subject.trim().length < 4) {
    return { valid: false, error: 'Précisez l’objet de votre demande (4 caractères minimum).' };
  }
  if (message.trim().length < 10) {
    return {
      valid: false,
      error: 'Décrivez votre besoin en quelques mots afin que le concierge vous réponde.',
    };
  }
  return { valid: true };
}

export function createOrderRecordFromCheckout(params: {
  orderNumber: string;
  total: number;
  deliveryMode: 'courier' | 'boutique';
  items: BagItem[];
  activeMonogram: string;
  giftNote?: string;
  addressSummary?: string;
}): CustomerOrder {
  return {
    id: `ord-${params.orderNumber.toLowerCase()}`,
    orderNumber: params.orderNumber,
    dateLabel: 'Aujourd’hui',
    status: 'en-gravure',
    statusLabel: 'Dossier enregistré · Gravure programmée',
    deliveryMode: params.deliveryMode,
    deliveryLabel:
      params.deliveryMode === 'courier' ? 'Coursier Paris · 48h' : 'Retrait Rue Saint-Honoré',
    addressSummary:
      params.addressSummary ||
      (params.deliveryMode === 'boutique'
        ? '24 Rue Saint-Honoré, 75001 Paris'
        : '14 Rue de l’Université, 75007 Paris'),
    giftNote: params.giftNote,
    total: params.total,
    certificateCode: `CERT-R20-${params.orderNumber}`,
    items: params.items.map((item) => ({
      id: item.id,
      name: item.name,
      quantity: item.quantity,
      price: item.price,
      monogram: item.monogram || params.activeMonogram,
      detail: item.detail,
    })),
    timeline: [
      {
        id: 'new-1',
        label: 'Dossier enregistré',
        detail: `Gravure « ${params.activeMonogram || 'R.M.'} » transmise à l’atelier.`,
        timestamp: 'À l’instant',
        state: 'active',
      },
      {
        id: 'new-2',
        label: 'Gravure pointe diamant',
        detail: 'Passage sur établi horloger Rue Saint-Honoré.',
        timestamp: 'Sous 24h',
        state: 'upcoming',
      },
      {
        id: 'new-3',
        label: 'Sceau de cire & présentation',
        detail: 'Écrin scellé et mot calligraphié.',
        timestamp: 'Sous 36h',
        state: 'upcoming',
      },
      {
        id: 'new-4',
        label:
          params.deliveryMode === 'boutique'
            ? 'Mise à disposition salon'
            : 'Remise par coursier privé',
        detail:
          params.deliveryMode === 'boutique'
            ? 'Salon 24 Rue Saint-Honoré'
            : 'Remise sur rendez-vous',
        timestamp: 'Sous 48h',
        state: 'upcoming',
      },
    ],
  };
}

export function upsertMemoryItem(
  list: MemoryItem[],
  category: MemoryItem['category'],
  statement: string,
  source = 'Espace Privé'
): MemoryItem[] {
  const clean = statement.trim();
  if (!clean) return list;
  const newItem: MemoryItem = {
    id: `mem-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    category,
    statement: clean,
    source,
    updatedAt: 'À l’instant',
    active: true,
  };
  return [newItem, ...list];
}

export function updateMemoryStatement(
  list: MemoryItem[],
  id: string,
  nextStatement: string
): MemoryItem[] {
  const clean = nextStatement.trim();
  if (!clean) return list;
  return list.map((item) =>
    item.id === id ? { ...item, statement: clean, updatedAt: 'Modifié à l’instant' } : item
  );
}

export function toggleMemoryActive(list: MemoryItem[], id: string): MemoryItem[] {
  return list.map((item) => (item.id === id ? { ...item, active: !item.active } : item));
}

export function removeMemoryItem(list: MemoryItem[], id: string): MemoryItem[] {
  return list.filter((item) => item.id !== id);
}

export function buildCustomerDataExport(payload: {
  profile: MemberProfile;
  orders: CustomerOrder[];
  addresses: SavedAddress[];
  preferences: CustomerPreferences;
  memories: MemoryItem[];
  supportCases: SupportCase[];
}): { json: string; itemCount: number } {
  const itemCount =
    payload.orders.length +
    payload.addresses.length +
    payload.memories.length +
    payload.supportCases.length;

  const doc = {
    maison: 'Roaring 20s Paris · Archives Membres',
    mode: 'Démonstration simulée',
    exportedAt: new Date().toISOString(),
    profile: payload.profile,
    preferences: payload.preferences,
    orders: payload.orders.map((o) => ({
      orderNumber: o.orderNumber,
      dateLabel: o.dateLabel,
      statusLabel: o.statusLabel,
      totalEur: o.total,
      certificateCode: o.certificateCode,
      items: o.items,
    })),
    addresses: payload.addresses,
    aiMemories: payload.memories,
    supportCasesCount: payload.supportCases.length,
  };

  return {
    json: JSON.stringify(doc, null, 2),
    itemCount,
  };
}
