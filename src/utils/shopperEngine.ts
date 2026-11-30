import {
  ALL_PIECES,
  AtelierPiece,
  CALIBRES,
  COFFRET_COMPOSER_OPTIONS,
  LENS_OPTIONS,
  LensCategory,
  ProductFamily,
} from '../data/atelierCatalog';

export type EngravingStyleId = 'classique' | 'art-deco' | 'horloger';
export type EngravingPlacementId = 'dos' | 'tranche' | 'ecrin';

export interface EngravingStyleOption {
  id: EngravingStyleId;
  label: string;
  previewClass: string;
  note: string;
}

export interface EngravingPlacementOption {
  id: EngravingPlacementId;
  label: string;
  detail: string;
}

export const ENGRAVING_STYLES: EngravingStyleOption[] = [
  {
    id: 'classique',
    label: 'Classique Italique',
    previewClass: 'font-display italic tracking-normal',
    note: 'Pointe diamant fluide · style Paris 1925',
  },
  {
    id: 'art-deco',
    label: 'Art Déco Gravé',
    previewClass: 'font-headline uppercase tracking-[0.18em]',
    note: 'Capitales géométriques · contraste net',
  },
  {
    id: 'horloger',
    label: 'Chiffres Horlogers',
    previewClass: 'font-mono tracking-[0.12em]',
    note: 'Idéal pour dates, coordonnées et numéros',
  },
];

export const ENGRAVING_PLACEMENTS: EngravingPlacementOption[] = [
  { id: 'dos', label: 'Dos du boîtier', detail: 'Face pleine protégée' },
  { id: 'tranche', label: 'Clapet / Tranche', detail: 'Visible au premier regard' },
  { id: 'ecrin', label: 'Plaque d’écrin', detail: 'Laiton doré intérieur' },
];

export interface CompatibleAccessoryOption {
  id: string;
  label: string;
  price: number;
  detail: string;
  compatibleFamilies: Exclude<ProductFamily, 'toutes'>[];
  defaultChecked?: boolean;
}

export const COMPATIBLE_ACCESSORIES: CompatibleAccessoryOption[] = [
  {
    id: 'watch',
    label: 'Montre Opéra Squelette',
    price: 189,
    detail: 'Calibre apparent · 47 mm',
    compatibleFamilies: ['montres', 'coffrets'],
    defaultChecked: true,
  },
  {
    id: 'chain',
    label: 'Chaîne Albert laiton doré',
    price: 35,
    detail: 'Fermoir T d’époque · compatible gousset',
    compatibleFamilies: ['montres', 'coffrets'],
    defaultChecked: true,
  },
  {
    id: 'chain-onyx',
    label: 'Chaîne double maillon & onyx',
    price: 55,
    detail: 'Pierres taillées · finition champagne',
    compatibleFamilies: ['montres', 'coffrets'],
  },
  {
    id: 'etui-cuir-sellier',
    label: 'Étui de poche cuir sellier',
    price: 38,
    detail: 'Protection surpiquée main',
    compatibleFamilies: ['fumeurs', 'ecriture', 'flasques'],
  },
  {
    id: 'entonnoir-laiton',
    label: 'Entonnoir & pierre d’atelier',
    price: 24,
    detail: 'Laiton usiné rue Saint-Honoré',
    compatibleFamilies: ['flasques', 'fumeurs'],
  },
  {
    id: 'case',
    label: 'Écrin velours & cire scellée',
    price: 45,
    detail: 'Acajou verni & ruban champagne',
    compatibleFamilies: ['montres', 'fumeurs', 'flasques', 'ecriture', 'coffrets'],
  },
];

export function getCompatibleAccessoriesForPiece(piece: AtelierPiece): CompatibleAccessoryOption[] {
  const family = piece.family || 'montres';
  const matched = COMPATIBLE_ACCESSORIES.filter(
    (opt) => opt.id !== 'watch' && opt.compatibleFamilies.includes(family)
  );
  if (matched.length > 0) {
    return matched;
  }
  return COFFRET_COMPOSER_OPTIONS.filter((o) => o.id !== 'watch').map((o) => ({
    ...o,
    detail: 'Finitions atelier Paris',
    compatibleFamilies: ['montres'],
  }));
}

export interface SearchIntentSummary {
  normalizedQuery: string;
  detectedFamily?: ProductFamily;
  maxPrice?: number;
  engravableRequested: boolean;
  detectedOccasion?: string;
  intentBadges: string[];
  matches: AtelierPiece[];
}

export function searchAtelierCatalog(
  query: string,
  pieces: AtelierPiece[] = ALL_PIECES
): SearchIntentSummary {
  const clean = query.trim().toLowerCase();
  if (!clean) {
    return {
      normalizedQuery: '',
      engravableRequested: false,
      intentBadges: [],
      matches: pieces.slice(0, 6),
    };
  }

  const intentBadges: string[] = [];
  let detectedFamily: ProductFamily | undefined;
  if (clean.includes('montre') || clean.includes('gousset') || clean.includes('calibre') || clean.includes('opéra') || clean.includes('opera')) {
    detectedFamily = 'montres';
    intentBadges.push('Horlogerie');
  } else if (clean.includes('briquet') || clean.includes('flamme') || clean.includes('cigare') || clean.includes('étui') || clean.includes('etui')) {
    detectedFamily = 'fumeurs';
    intentBadges.push('Briquets & Fumeurs');
  } else if (clean.includes('flasque') || clean.includes('fiole') || clean.includes('voyage')) {
    detectedFamily = 'flasques';
    intentBadges.push('Flasques & Fioles');
  } else if (clean.includes('stylo') || clean.includes('plume') || clean.includes('roller') || clean.includes('écrit') || clean.includes('ecrit')) {
    detectedFamily = 'ecriture';
    intentBadges.push('Stylos & Écriture');
  } else if (clean.includes('coffret') || clean.includes('chaîne') || clean.includes('chaine') || clean.includes('écrin') || clean.includes('ecrin')) {
    detectedFamily = 'coffrets';
    intentBadges.push('Coffrets & Chaînes');
  }

  let maxPrice: number | undefined;
  const priceMatch = clean.match(/(?:sous|moins de|<|budget|autour de|max)\s*(\d{2,3})/);
  if (priceMatch) {
    const parsed = Number(priceMatch[1]);
    if (Number.isFinite(parsed) && parsed > 0) {
      maxPrice = parsed + (clean.includes('autour') ? 25 : 0);
      intentBadges.push(`≤ ${maxPrice} €`);
    }
  } else if (clean.includes('120')) {
    maxPrice = 120;
    intentBadges.push('≤ 120 €');
  }

  const engravableRequested =
    clean.includes('grav') || clean.includes('initial') || clean.includes('monogram') || clean.includes('personnal');
  if (engravableRequested) {
    intentBadges.push('Gravure offerte');
  }

  let detectedOccasion: string | undefined;
  if (clean.includes('50')) detectedOccasion = '50 ans';
  else if (clean.includes('mariage') || clean.includes('témoin') || clean.includes('temoin')) detectedOccasion = 'Mariage';
  else if (clean.includes('collection')) detectedOccasion = 'Collection';
  if (detectedOccasion) {
    intentBadges.push(detectedOccasion);
  }

  const stopWords = new Set([
    'un', 'une', 'des', 'le', 'la', 'les', 'de', 'du', 'pour', 'avec', 'sans', 'sous', 'moins',
    'autour', 'mon', 'père', 'pere', 'cadeau', 'objet', 'pièce', 'piece', 'euros', 'eur', '€', 'et', 'ou',
  ]);
  const tokens = clean
    .replace(/[€.,;:!?]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !stopWords.has(t) && !/^\d+$/.test(t));

  const scored = pieces
    .map((piece) => {
      let score = 0;
      const haystack = `${piece.name} ${piece.kicker} ${piece.subtitle || ''} ${piece.description} ${piece.specs.join(' ')} ${piece.occasions.join(' ')}`.toLowerCase();

      if (detectedFamily && piece.family === detectedFamily) score += 6;
      if (maxPrice !== undefined) {
        if (piece.price <= maxPrice && piece.price > 0) score += 4;
        else if (piece.price > maxPrice) score -= 5;
      }
      if (engravableRequested && piece.engravable) score += 3;
      if (detectedOccasion && piece.occasions.includes(detectedOccasion)) score += 4;

      for (const token of tokens) {
        if (piece.name.toLowerCase().includes(token)) score += 5;
        else if (haystack.includes(token)) score += 2;
      }

      return { piece, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  return {
    normalizedQuery: clean,
    detectedFamily,
    maxPrice,
    engravableRequested,
    detectedOccasion,
    intentBadges,
    matches: scored.map((s) => s.piece),
  };
}

export type GuidedDiscoveryAnswers = {
  occasion: '50-ans' | 'mariage' | 'collection' | 'plaisir';
  budget: 'under-120' | '120-220' | 'unlimited';
  universe: 'horlogerie' | 'flamme' | 'ecriture' | 'indifferent';
};

export const DEFAULT_GUIDED_ANSWERS: GuidedDiscoveryAnswers = {
  occasion: '50-ans',
  budget: '120-220',
  universe: 'horlogerie',
};

export interface GuidedStepDefinition {
  id: keyof GuidedDiscoveryAnswers;
  question: string;
  options: { id: string; label: string; hint: string }[];
}

export const GUIDED_DISCOVERY_STEPS: GuidedStepDefinition[] = [
  {
    id: 'occasion',
    question: 'Pour quelle occasion composez-vous cette pièce ?',
    options: [
      { id: '50-ans', label: '50 ans & Transmission', hint: 'Pièce marquante' },
      { id: 'mariage', label: 'Témoin & Mariage', hint: 'Monogramme & date' },
      { id: 'collection', label: 'Collectionneur', hint: 'Calibre & guillochage' },
      { id: 'plaisir', label: 'Attention spontanée', hint: 'Objet du quotidien' },
    ],
  },
  {
    id: 'budget',
    question: 'Quelle enveloppe souhaitez-vous privilégier ?',
    options: [
      { id: 'under-120', label: 'Moins de 120 €', hint: 'Briquets & flasques' },
      { id: '120-220', label: '120 € – 220 €', hint: 'Montres & coffrets' },
      { id: 'unlimited', label: 'Sans plafond', hint: 'Pièces signatures' },
    ],
  },
  {
    id: 'universe',
    question: 'Quelle matière ou gestuelle lui ressemble ?',
    options: [
      { id: 'horlogerie', label: 'Horlogerie mécanique', hint: 'Rouages & chaîne Albert' },
      { id: 'flamme', label: 'Flamme & Voyage', hint: 'Laiton & cuir sellier' },
      { id: 'ecriture', label: 'Plume & Bureau', hint: 'Laque noire & or' },
      { id: 'indifferent', label: 'Laisser l’atelier choisir', hint: 'Sélection croisée' },
    ],
  },
];

export function computeGuidedRecommendations(
  answers: GuidedDiscoveryAnswers,
  pieces: AtelierPiece[] = ALL_PIECES
): {
  title: string;
  rationale: string;
  recommendedPieces: AtelierPiece[];
  recommendedLens: LensCategory;
  defaultMonogram: string;
} {
  const scored = pieces
    .filter((p) => p.price > 0)
    .map((piece) => {
      let score = 0;

      if (answers.occasion === '50-ans' && piece.occasions.includes('50 ans')) score += 4;
      if (answers.occasion === 'mariage' && piece.occasions.includes('Mariage')) score += 4;
      if (answers.occasion === 'collection' && piece.occasions.includes('Collection')) score += 4;
      if (answers.occasion === 'plaisir' && piece.price <= 130) score += 3;

      if (answers.budget === 'under-120') {
        score += piece.price < 120 ? 5 : -4;
      } else if (answers.budget === '120-220') {
        score += piece.price >= 120 && piece.price <= 220 ? 5 : piece.price < 120 ? 2 : -1;
      } else {
        score += piece.price >= 149 ? 3 : 1;
      }

      if (answers.universe === 'horlogerie' && piece.family === 'montres') score += 5;
      if (
        answers.universe === 'flamme' &&
        (piece.family === 'fumeurs' || piece.family === 'flasques')
      ) {
        score += 5;
      }
      if (answers.universe === 'ecriture' && piece.family === 'ecriture') score += 5;
      if (answers.universe === 'indifferent') score += 1;

      return { piece, score };
    })
    .sort((a, b) => b.score - a.score);

  const recommendedPieces = scored.slice(0, 3).map((s) => s.piece);
  const recommendedLens: LensCategory =
    answers.universe === 'horlogerie'
      ? 'horlogerie'
      : answers.universe === 'flamme' || answers.universe === 'ecriture'
      ? 'flamme'
      : answers.occasion === 'mariage' || answers.occasion === '50-ans'
      ? 'cadeaux'
      : 'all';

  const occasionLabel =
    answers.occasion === '50-ans'
      ? '50 ans & Transmission'
      : answers.occasion === 'mariage'
      ? 'Témoin & Mariage'
      : answers.occasion === 'collection'
      ? 'Collectionneur'
      : 'Attention quotidienne';

  const budgetLabel =
    answers.budget === 'under-120'
      ? 'à moins de 120 €'
      : answers.budget === '120-220'
      ? 'entre 120 € et 220 €'
      : 'd’exception';

  const defaultMonogram =
    answers.occasion === 'mariage'
      ? '14.02.27'
      : answers.occasion === 'collection'
      ? 'Paris · 27'
      : 'R.M. · 1976';

  return {
    title: `Accord ${occasionLabel}`,
    rationale: `Sélection ${budgetLabel} gravée à la pointe diamant et présentée sous sceau de cire.`,
    recommendedPieces,
    recommendedLens,
    defaultMonogram,
  };
}

export interface CartProposalItem {
  id: string;
  name: string;
  price: number;
  monogram?: string;
  detail?: string;
}

export interface CartProposalData {
  id: string;
  title: string;
  subtitle: string;
  items: CartProposalItem[];
  status: 'pending' | 'confirmed' | 'dismissed';
}

export type AgentSurfacePayload =
  | {
      type: 'guided_question';
      title: string;
      subtitle: string;
    }
  | {
      type: 'curated_bento';
      title: string;
      pieceIds: string[];
    }
  | {
      type: 'comparison_matrix';
      title: string;
      calibreIds: string[];
    }
  | {
      type: 'engraving_preview';
      pieceId: string;
      pieceName: string;
      suggestedMonogram: string;
    }
  | {
      type: 'cart_proposal';
      proposal: CartProposalData;
    };

export interface SynchronizedThreadEntry {
  id: string;
  role: 'user' | 'assistant';
  kicker?: string;
  text: string;
  chips?: string[];
  suggestedPieceIds?: string[];
  surfaces?: AgentSurfacePayload[];
}

export interface AgenticTurnResult {
  assistantText: string;
  chips: string[];
  suggestedPieceIds: string[];
  suggestedLens?: LensCategory;
  surfaces: AgentSurfacePayload[];
  suggestedMonogram?: string;
}

export function buildAgenticTurn(
  rawQuery: string,
  monogram: string
): AgenticTurnResult {
  const q = rawQuery.toLowerCase();
  const cleanMono = monogram.trim() || 'R.M. · 1976';

  if (q.includes('compar') || q.includes('calibre') || q.includes('différ')) {
    return {
      assistantText:
        "Voici notre comparatif horloger en direct. L'Opéra Squelette (189 €) mise sur la mécanique apparente, la Concorde (219 €) sur le clapet savonnette 17 rubis, et la Palais Royal (149 €) sur la finesse du quartz suisse.",
      chips: ['3 calibres comparés', 'Gravure dos ou clapet', 'Expédition 48h'],
      suggestedPieceIds: ['opera-squelette', 'concorde-savonnette', 'palais-royal-lepine'],
      suggestedLens: 'horlogerie',
      surfaces: [
        {
          type: 'comparison_matrix',
          title: 'Comparatif Calibres · Rue Saint-Honoré',
          calibreIds: CALIBRES.map((c) => c.id),
        },
      ],
    };
  }

  if (q.includes('grav') || q.includes('initial') || q.includes('monogram') || q.includes('personnal')) {
    const nextMono = q.includes('1976') ? 'R.M. · 1976' : cleanMono;
    return {
      assistantText: `Chaque pièce en laiton ou acier reçoit une gravure pointe diamant sous 48h. Voici un aperçu immédiat de « ${nextMono} » prêt à être appliqué avant confirmation.`,
      chips: ['Pointe diamant', '3 styles typographiques', 'Gravure offerte'],
      suggestedPieceIds: ['opera-squelette', 'briquet-heritage', 'flasque-saint-germain'],
      suggestedLens: 'gravure',
      suggestedMonogram: nextMono,
      surfaces: [
        {
          type: 'engraving_preview',
          pieceId: 'opera-squelette',
          pieceName: 'Opéra Squelette',
          suggestedMonogram: nextMono,
        },
      ],
    };
  }

  if (q.includes('120') || q.includes('100') || q.includes('budget') || q.includes('moins')) {
    return {
      assistantText:
        "Autour ou en dessous de 120 €, j'ai composé une proposition d'atelier associant le Briquet Héritage guilloché et son étui de poche en cuir sellier, avec gravure offerte.",
      chips: ['Sous 120 € / pièce', 'Laiton & cuir sellier', 'Validation explicite'],
      suggestedPieceIds: ['briquet-heritage', 'flasque-saint-germain', 'roller-saint-sulpice'],
      suggestedLens: 'flamme',
      surfaces: [
        {
          type: 'cart_proposal',
          proposal: {
            id: `prop-budget-${Date.now()}`,
            title: 'Proposition Flamme & Voyage',
            subtitle: 'Sélection équilibrée sous 130 € avec gravure pointe diamant offerte',
            status: 'pending',
            items: [
              {
                id: 'briquet-heritage',
                name: 'Briquet Héritage',
                price: 89,
                monogram: cleanMono,
                detail: 'Laiton massif guilloché à pierre',
              },
              {
                id: 'etui-cuir-sellier',
                name: 'Étui de poche cuir sellier',
                price: 38,
                detail: 'Accessoire compatible · surpiqué main',
              },
            ],
          },
        },
      ],
    };
  }

  if (q.includes('150')) {
    return {
      assistantText:
        "Pour rester autour de 150 €, la Palais Royal Lépine (149 €) offre un dos lisse généreux pour votre inscription. Vous pouvez confirmer son ajout au coffret ci-dessous.",
      chips: ['Budget ~150 €', 'Bronze satiné 44 mm', 'Gravure offerte'],
      suggestedPieceIds: ['palais-royal-lepine', 'roller-saint-sulpice'],
      suggestedLens: 'horlogerie',
      surfaces: [
        {
          type: 'cart_proposal',
          proposal: {
            id: `prop-150-${Date.now()}`,
            title: 'Accord Essentiel Bronze',
            subtitle: 'Garde-temps Lépine 44 mm prêt à graver',
            status: 'pending',
            items: [
              {
                id: 'palais-royal-lepine',
                name: 'Palais Royal Lépine',
                price: 149,
                monogram: cleanMono,
                detail: 'Bronze satiné 44 mm · Quartz suisse',
              },
            ],
          },
        },
      ],
    };
  }

  if (q.includes('mariage') || q.includes('témoin') || q.includes('temoin')) {
    return {
      assistantText:
        'Pour un témoin ou un mariage, je vous propose un ensemble scellé à la cire associant la Flasque Saint-Germain et le Briquet Tempête Élysée, gravés à la date de la cérémonie.',
      chips: ['Témoin & Mariage', 'Cire bordeaux incluse', 'Gravure date offerte'],
      suggestedPieceIds: ['flasque-saint-germain', 'briquet-elysee', 'coffret-opera-albert'],
      suggestedLens: 'cadeaux',
      suggestedMonogram: '14.02.27',
      surfaces: [
        {
          type: 'cart_proposal',
          proposal: {
            id: `prop-mariage-${Date.now()}`,
            title: 'Duo Témoin & Mariage',
            subtitle: 'Flasque cuir sellier & briquet patine bronze avec gravure date',
            status: 'pending',
            items: [
              {
                id: 'flasque-saint-germain',
                name: 'Flasque Saint-Germain',
                price: 95,
                monogram: '14.02.27',
                detail: 'Acier & cuir pleine fleur · 170 ml',
              },
              {
                id: 'briquet-elysee',
                name: 'Briquet Tempête Élysée',
                price: 79,
                monogram: '14.02.27',
                detail: 'Patine bronze vieilli',
              },
            ],
          },
        },
      ],
    };
  }

  if (q.includes('guid') || q.includes('aide') || q.includes('hésite') || q.includes('hesite')) {
    return {
      assistantText:
        'Précisons ensemble votre intention en trois choix simples : la galerie et mes propositions s’ajustent instantanément.',
      chips: ['Parcours guidé', 'Synchronisé avec la vitrine'],
      suggestedPieceIds: ['opera-squelette', 'coffret-opera-albert'],
      surfaces: [
        {
          type: 'guided_question',
          title: 'Affiner votre recherche',
          subtitle: 'Trois repères pour composer l’accord juste',
        },
      ],
    };
  }

  const searchResult = searchAtelierCatalog(rawQuery);
  const topIds =
    searchResult.matches.length > 0
      ? searchResult.matches.slice(0, 3).map((m) => m.id)
      : ['opera-squelette', 'coffret-opera-albert', 'briquet-heritage'];

  const firstPiece = ALL_PIECES.find((p) => p.id === topIds[0]) || ALL_PIECES[0];
  const recommendedLens: LensCategory =
    searchResult.detectedFamily === 'montres'
      ? 'horlogerie'
      : searchResult.detectedFamily === 'fumeurs' || searchResult.detectedFamily === 'ecriture'
      ? 'flamme'
      : searchResult.detectedFamily === 'coffrets'
      ? 'cadeaux'
      : 'all';

  return {
    assistantText:
      q.includes('50') || q.includes('père') || q.includes('pere') || q.includes('180')
        ? "Pour les 50 ans de votre père autour de 180 €, je vous recommande l'Opéra Squelette (189 €) avec sa chaîne Albert et l'écrin scellé. Vous pouvez confirmer cet ensemble directement ci-dessous."
        : `J'ai sélectionné ${topIds.length} créations adaptées à votre demande et préparé une proposition prête à confirmer dans votre coffret.`,
    chips:
      searchResult.intentBadges.length > 0
        ? searchResult.intentBadges
        : ['Sélection atelier', 'Gravure pointe diamant', 'Expédition 48h'],
    suggestedPieceIds: topIds,
    suggestedLens: recommendedLens,
    surfaces: [
      {
        type: 'cart_proposal',
        proposal: {
          id: `prop-curated-${Date.now()}`,
          title: `Proposition · ${firstPiece.name}`,
          subtitle: 'Ensemble sur-mesure avec gravure offerte · confirmation requise',
          status: 'pending',
          items: [
            {
              id: firstPiece.id,
              name: firstPiece.bagLabel,
              price: firstPiece.price,
              monogram: firstPiece.engravable ? cleanMono : undefined,
              detail: firstPiece.subtitle || firstPiece.kicker,
            },
            {
              id: 'chain',
              name: 'Chaîne Albert laiton doré',
              price: 35,
              detail: 'Accessoire compatible · fermoir T d’époque',
            },
          ],
        },
      },
    ],
  };
}

export interface NewsletterConsentState {
  archivesAndEditions: boolean;
  parisInvitations: boolean;
  privateAdvisory: boolean;
}

export function validateNewsletterSubmission(
  email: string,
  consents: NewsletterConsentState
): { valid: boolean; error?: string } {
  const cleanEmail = email.trim();
  if (!cleanEmail) {
    return { valid: false, error: 'Veuillez renseigner une adresse électronique.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return { valid: false, error: 'Format d’adresse électronique invalide.' };
  }
  if (!consents.archivesAndEditions && !consents.parisInvitations && !consents.privateAdvisory) {
    return {
      valid: false,
      error: 'Sélectionnez au moins une préférence de correspondance.',
    };
  }
  return { valid: true };
}

export function getLensCountLabel(lens: LensCategory): string {
  return LENS_OPTIONS.find((l) => l.id === lens)?.countLabel || '312 créations';
}
