export type LensCategory = 'all' | 'horlogerie' | 'flamme' | 'cadeaux' | 'gravure';

export type ProductFamily =
  | 'toutes'
  | 'montres'
  | 'fumeurs'
  | 'flasques'
  | 'ecriture'
  | 'coffrets';

export interface AtelierPiece {
  id: string;
  name: string;
  bagLabel: string;
  kicker: string;
  price: number;
  priceDisplay: string;
  subtitle?: string;
  description: string;
  specs: string[];
  image: string;
  alt: string;
  lenses: Exclude<LensCategory, 'all'>[];
  family?: Exclude<ProductFamily, 'toutes'>;
  engravable: boolean;
  occasions: string[];
}

export interface CalibreSpec {
  id: string;
  name: string;
  pieceName: string;
  movement: string;
  diameter: string;
  price: number;
  priceDisplay: string;
  reserve: string;
}

export interface OccasionOption {
  id: string;
  label: string;
  badgeText: string;
  promptSummary: string;
  recommendedPieceIds: string[];
}

export interface CoffretItemOption {
  id: string;
  label: string;
  price: number;
  defaultChecked: boolean;
}

export interface BagItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  monogram?: string;
  detail?: string;
}

export const IMAGES = {
  pocketWatch:
    'https://lh3.googleusercontent.com/aida/ALJJyrB0cDXK2_wnH-JFGIu5YLoZeuAEICwvHksmZrvdHhYF4wrGQ4GI3b3MGtqZtNMkOAE_xsLbJRePuyFbbPndaMHS-jGPg-YxX8ax2UsQOr-cEF6c_RWiR-vgF6Z1arTBdLh_H1XnLQrB2_UulHafz4TmN1R5kZ7-ZiF0w9KWaEtTUW9bpzVrqHvgHFOfZKh6wadZlNYy7TcXJ_wtrmxmaCfli957ifAoi0P8ZYkS6K7dnvfW7ATYG9KWQm37iA',
  lighter:
    'https://lh3.googleusercontent.com/aida/ALJJyrC0iShp8fvcGhMqy4tz1riK1uwoZTX7yxogLlMiq6gXizQevqn2oLRw93FPZsq7NWa3jtj15BbNdjkQ3leRFwz7bXE07jHdfBzHddsetuQwX05LqVr_KDs1G7NUMiKyXNXb5zYr_Q-3zjr3qBLZY-nPpeJZDjHJ_mmpXm-aFpUEdbx9nIiwGIVs1MYYzpTm_dFhY6gwX_RG8z1CGzu6VUVICQyBJv7RmZ4zOs3Xf2KtUSseBGwBY_n5',
  fountainPen:
    'https://lh3.googleusercontent.com/aida/ALJJyrBVZW_4SXTTaLMJgq7ShiOs2qJBFBRMKSKdZsn8lHDD2pzZnotHTwoNVW1mdW1Td3sQ58MJIyACttYFez6t4sB3j2MHFFjPc48ZLeWYhVYVuXaq9kheEwJDRJqM1QO_a2XMedSMyUav1M7nMc59Ch7F0HdoxuZTJw_AauI42k7yPlT_yZcsa5WVyusIGippwQmaltQFm6pTh2ljfplRHS4ClTWTI0rErDLzCDrpN_KC9PcQWfV6ZAdXaZ957A',
  flask:
    'https://lh3.googleusercontent.com/aida/ALJJyrAKfx89kigecYLyKKokVgXLrUcJ0EvbgwXjhCLMvCWwPtjQGbufSHB_ROlOWqBEl4gK3cGARWoRwWB2Yg8OdCgWjfwvTmpOT9578GywS8tMM2ACmSLOZklLNFy_LVKPSlzPxJAnuVlYlrVHl6g7hwVSQ4N-KhR8a0r05ePUCiEiAjLqvR9yVQs8rrtjlxocSvkgjaXZI8bNacT1Jj2EBcm4vjfC8nnY-6OjwQDeeWPN_Fod80WV',
  accessories:
    'https://lh3.googleusercontent.com/aida/ALJJyrCxPpOwh33aRiZR43R-TGTJyVatPjKP4ancUCmGNcPtEOa5dWLsrjJdco1iqsvRdC57uARAQDySoEJf4yXP9CXQSwgSaXgPSoC9A_QjlgxVeikVXmWX3bsDq9-U9XT-DZ-FNdoTkb1y32aXWQKZXQ8rsWDNtQGG5-bWgsw7TOYMCNmOIIHklsLkm7lgw_KmAMqf9bha8cUgO0EG48mXb6DRnkxr2A5SCroz8AL12-kZc65vq-IVuX1FeARl6Q',
  coffretPrestige:
    'https://lh3.googleusercontent.com/aida/ALJJyrAt0DzPluumIz-awxPuIAbZh21zQNj69bd11EPx-IFiLfZRhT_Ny0yNeuvw-8V395tMAMU6iCtfLYl2-U0wmGmfm-7muNU-_6CQFV5Gv_LgMO_HypYJHZZCowqaeJJ-IQMGYG0ri6eLf2Pk232zljnd9kG7PrnF8aomqKYevvmC4aWcUnAeR0YXAX4oD34nDj2UV0nXIv9B0-QypU8nSUVvbP22MUQ7QxmufHKeQ2u82yLktMU8KUXgr8o',
  bentoGifts:
    'https://lh3.googleusercontent.com/aida/ALJJyrC1Kd8wpu5euW7Oi31_gWGlhs5wvkCZgrs2yQSmclmP_1HCQIMtMtRydtrmtTPJXZbWPvIFGiUmUZ8qstn-NQqIjkGqwF3rKmRxLYCaXshSWHTKLitwpWzAi_mekGMNzbQBWk-Oq7VWxCkS4SmwzHCmO5IpIjld7R9NfCJsQhrFDXFYMWuC9L9ZjSy-wZ2Xu-9MQT2r2biJwGNVQKf3JUbbJQ4hdfQQ1rdP8nni0bafXqUbtrY',
  atelierEngraving:
    'https://lh3.googleusercontent.com/aida/ALJJyrAuIQNVFvg_B4HBJq0EcuN6JBiZFy_UqzHDB39jTue7ZoBhFEcbetrzi6s-_li2rp0MbcxnQo-f8avvCsbkbCBSQnu2Vpg8jmwrbCJTHSL6xoj_ZVXNRgfGvYsFypWzhmC7N5foCnnIbZ0pCQkIcQnCzXma3XQ7nkjop9eIZs1oTCUpqzGpMvODr53f4hLAPJ_LJ9p51qUliW4-VcyS3YlVEfM0yGWibP1QZhS0r_mmPQvt7rA7YXXAs9K2Uw',
  maisonParis:
    'https://lh3.googleusercontent.com/aida/ALJJyrCBkT0Dp7NMcbcq6f2TKgb4oSl5g-5p5iLIY68jFDP1m0uR7YcISJykyXNeXDCW5Coaor61CUaeYrNl9MAGoR9kP3ipckirBxfMePF2ITE45qRM-MoBcKV7b3MOOfzqB_SzUKg4suku_nFIx1cxgL-HpM6-Bson6GMIzyvBCQWQSLUOOsWPXEi3rcBUcsGRFwl84b4SY2L-rmLXKLMbMYheFQx6lS9AqsSegW9ngVVR7Fxxw1RtcA',
  salonOperaWatch:
    'https://lh3.googleusercontent.com/aida/ALJJyrCX1m-ltuwDPVwbysLSgJ3OuK3iGrppyVFTSx2Lh7818qBpxOyZ2SgrcGcmaQUnyjM4glcT98G_rvfHsYxAeDtNwYWJreOSOFg_YzRavyLWmv1OKE3cfDNBJYIOHwS6dyr3sCCU3Fx0-g7J4XMT5XG7NeNIyzx0XoVruBTUCLKJbUORD8-e36AXOO1g0GGjhM5AkLay_Wf7CstJ-Gj5GapjEV1HlSO_hF9IRIDYC7leL0gUuNN6DBO8rQxavg',
  salonCoffret:
    'https://lh3.googleusercontent.com/aida/ALJJyrBqOl5mkqqaQfkJgnMCuOUz6vOfSA71PIm7xiCnuh08q47y3oSsfIR5pt256lMomW8psIHnvvG2-mqD6BnGDYIGwo4_SKhkEw_EK8VUdUhaKE32Yl7Shmv6eUUaJn2iH6d4G_SPwefKf4J_UY7jWw1KMMKMIRoIkF0Bi6EiE5tibfiwG2COV3dZ4hIvWeCpwwr16Havj5Zf6GrQEFnYCASa8qMJHLDWWrZPEVUcReP3ReZRNHr7KpJBCGc',
  salonEngraving:
    'https://lh3.googleusercontent.com/aida/ALJJyrAapwEmp3kqUU_TNk6FyLUPk_I5XM_FkzqzQozF6M7nt8MEX7QlaR2Do0_BxXpRpReaN4RuoSXgLbqrNbEgPejfwI8yX8AU_d5JRbiY71vpwxN3a37ZeDjJ5HWF8bTV1scKjNk-zNszYvvz6JmooA35TYhIvr1q5kILTnI39_XjEaq1G7kkpgoTI85B4vf2LUnalxRzdwiGopQXiG9br5vAy3hyM4-nPpI5C2_Ds1kHHaeM9VbTDUMsYqhxSA',
  salonLighter:
    'https://lh3.googleusercontent.com/aida/ALJJyrDsdnWz98RzQocCBsZjofgEAlHyHjKmbhgSl6sliywOiqHdBdfTJQTTj7oEDuS3jnUbhNXnujJIdM2oxuMK53mGxjRN6AX0L8mdi0ijrzYHeedU2CtONHJBLtVmkq6OEqgVy6uyG48Z7eO3MHAfUrJXwfJUq8FR99SaZ-saxLhDDQX1gqhHJGKR1FkLeB8OLqmOrXD2z3LkWm02O7_Z7ew8xGi7FnPnc6R4mxRO6f43Gsy6O5bvTMc4',
  vaultPlume:
    'https://lh3.googleusercontent.com/aida/ALJJyrD_i3K5Sf-zjjwKuwcFto1NQat57XxghhnzqbvI4NofTl3I_z8qiSJlz074tLIESzJ72S2GP4VnumhNZpkRharRg4IhPMRXj1EVdu2GX20HPHrGxq33ZO6epCRjhaxW7SMhBqRIf54bIoaD0lyHX9tNF0R3UYuRzXVMxrR5vvcu9GgYFKlWVsM6GU8TXmwmLw4LQPUPD7_i2B08sSHizrirFb0frxVZz4CjoXN_Kmngg-uLrYSUjLz1eVNo1w',
  vaultFlask:
    'https://lh3.googleusercontent.com/aida/ALJJyrDaUzAmjJCtaKIl8YLWW8sMrfOjy3VdzrS5lvNQOFWJoMAqbCpkBElVGBvPVFdavXsN3ugviWqePhomJHw0k-CgtZ74EYHWMY1P_9wSIHvrRuJ-bAD_qzYfv6dXDuahAsXd7tJ2TUlAoU6VPg0Eh44vjHeXvuTUlURsMKLywQVupYxTgUORWETZUYiTRBX40lB-jTdbkOqP9MEd1gb-6bp-nBrjDYnX3rSfyAKxRkG3Vuc-RGmp',
  vaultOnyx:
    'https://lh3.googleusercontent.com/aida/ALJJyrDBeboceQwDEgJ1vu1oFbgm2Eq128WfwjdhFQ3Jq4YdNpIKGLg30Eeyvt_NHVdXAMwvlao9HEeDi6iGorYXTMMn_-iXtTqrZYIIk3sm-Islq_S7298Bf9FZLFF-8d7zKJptFipoOn2-tiIg4DV1v59aBbw26Bp3XxFGd-YULDfdZ53UzokpG185Bmm_t_Ng0DjutBMnwX8SmUPwLNezHChhFO8CwDFr19sT8K2qzPVcR3TllYiakBVohuNuxA',
  pdpOperaWatch:
    'https://lh3.googleusercontent.com/aida/ALJJyrCJKThBv5qEDP88ObJPHKcxFwWnQbukzzKHFNuyidqnGRdp9rE1Cyfri62Qc6CiISMQGDyrudwcL-W4JiuTEkG6dluUJnYFxWRecV95Q8QPKh4y_GQSY-ijw431Z3Ko8r6D85JjLTRPEW3S16tRd4gRHfsjo2v8toLcc-NrhDb9AKPOw0Q2w2LhLdjYfdo7PhAxZHJvvx4HsOdaZHH22S8jUFV-PhETJsXBiVilE6ZmNpubs6t43Au_tj6D1g',
  pdpEngravingBack:
    'https://lh3.googleusercontent.com/aida/ALJJyrBmY0_4TG7K3yfbEHqD5XrW3U9UDD6YIUZ9dIH58uath59XFaIAoIeD9mm9BweB9JQoksM0trTcuA903eBn2yCqxUIdL5ujBFqk9_hArFEc4c3Z2M9-fYzvWAizuvZOQyPpZLM_AIprcbFB4AQMzP91BU7-iWbu1he-pseI6zR8vGL_mW0cL2P_lUYAt__McFoX3C82PH8LQmjC6gQaYovPWMzGLiyQWRcVhl-_uhWrJ3-M1lVB05LnsEpXPg',
  pdpCoffretBox:
    'https://lh3.googleusercontent.com/aida/ALJJyrDQBfLlue1pJ64k6y2Cjn2eRBAkccB0aTEwJe6K0kzcH9jN1V656k8brkEw1Ft6hh0NMj-s-_yM6DyluWHeq7hb-fMZB1RFMgId5VBnAjMCty1NG1vwsWefDEsdNHfHhnXA2OwRbNylk_6FZo2nvld9lkKCWNbG0tGGtSmY81vxOmWoN8hzZms6Zinr2XTanB8_LOWbGkUJF4isiJ4albif0tNJqSMil8baAbv0axMlsziKQHe0zNjRZuo',
  checkoutBriquet:
    'https://lh3.googleusercontent.com/aida/ALJJyrDqzf2GsJC8yqj_0Pla8OV_4434czkcoNvwGqcBSvzeHm4Xz3Jc9aQXW7YP2bfzBiq_ubKwUTPSzjcOv9q1p9jN5_mqYko9AelQ0yDEkt81k4QsHmBvrdxrc062YQrNcn0qfwg0diFj9YUHi1s54CVGGnQdBztOTS4KwOWfTkN1XjQW2NCZt55vPOiuWOHFokg9mmd-eX-ugfJ1UYubjs-rU4YAO7HLRvAdvxpkjiw6x7mhhJ38DKnt',
};

export const LENS_OPTIONS: { id: LensCategory; label: string; countLabel: string }[] = [
  { id: 'all', label: "Tout l'atelier", countLabel: '312 créations' },
  { id: 'horlogerie', label: 'Horlogerie', countLabel: '114 créations' },
  { id: 'flamme', label: 'Flamme & Plume', countLabel: '100 créations' },
  { id: 'cadeaux', label: 'Cadeaux', countLabel: '54 créations' },
  { id: 'gravure', label: 'Gravure', countLabel: 'Gravure offerte' },
];

export const PRODUCT_FAMILIES: { id: ProductFamily; label: string }[] = [
  { id: 'toutes', label: 'Toutes les pièces' },
  { id: 'montres', label: 'Montres à gousset' },
  { id: 'fumeurs', label: 'Briquets & Fumeurs' },
  { id: 'flasques', label: 'Flasques & Fioles' },
  { id: 'ecriture', label: 'Stylos & Écriture' },
  { id: 'coffrets', label: 'Coffrets & Chaînes' },
];

export const BENTO_PIECES: AtelierPiece[] = [
  {
    id: 'opera-squelette',
    name: 'Opéra Squelette',
    bagLabel: 'Opéra Squelette',
    kicker: 'Pièce Signature · 114 Réf.',
    price: 189,
    priceDisplay: '189 € · Calibre apparent & chaîne Albert',
    subtitle: 'Mouvement mécanique apparent & chaîne Albert',
    description:
      'Montre à gousset mécanique squelette à double verre minéral, laissant admirer les rouages dorés et accompagnée de sa chaîne Albert en laiton massif.',
    specs: [
      'Mouvement mécanique manuel',
      'Boîtier 47 mm laiton doré',
      'Chaîne Albert incluse',
      'Gravure pointe diamant sur le fond',
    ],
    image: IMAGES.pocketWatch,
    alt: 'Montre à gousset Opéra Squelette',
    lenses: ['horlogerie', 'gravure'],
    family: 'montres',
    engravable: true,
    occasions: ['50 ans', 'Mariage', 'Collection'],
  },
  {
    id: 'briquet-heritage',
    name: 'Briquet Héritage',
    bagLabel: 'Briquet Héritage',
    kicker: 'Flamme · 58 Réf.',
    price: 89,
    priceDisplay: '89 €',
    subtitle: 'Laiton massif guilloché à pierre',
    description:
      'Briquet à pierre guilloché en laiton massif poli miroir, sonorité cristalline à l’ouverture et réserve gravable sur la tranche.',
    specs: [
      'Laiton massif guilloché',
      'Flamme douce réglable',
      'Poids 118 g',
      'Sous 120 € · Gravure offerte',
    ],
    image: IMAGES.lighter,
    alt: 'Briquet Héritage',
    lenses: ['flamme', 'gravure'],
    family: 'fumeurs',
    engravable: true,
    occasions: ['Sous 120 €', 'Mariage'],
  },
  {
    id: 'stylo-montparnasse',
    name: 'Montparnasse',
    bagLabel: 'Stylo Montparnasse',
    kicker: 'Écriture · 42 Réf.',
    price: 129,
    priceDisplay: '129 €',
    subtitle: 'Stylo-plume laqué noir & attributs or',
    description:
      'Stylo-plume laqué noir profond et attributs champagne, doté d’une plume acier gravée façon années 1920.',
    specs: [
      'Laque noire 12 couches',
      'Plume moyenne gravée',
      'Convertisseur & cartouches',
      'Écrin feutrine inclus',
    ],
    image: IMAGES.fountainPen,
    alt: 'Stylo Plume Montparnasse',
    lenses: ['flamme'],
    family: 'ecriture',
    engravable: true,
    occasions: ['50 ans', 'Collection'],
  },
  {
    id: 'flasque-saint-germain',
    name: 'Flasque Saint-Germain',
    bagLabel: 'Flasque Saint-Germain',
    kicker: 'Voyage · 38 Réf.',
    price: 95,
    priceDisplay: '95 € · Cuir sellier',
    subtitle: 'Acier brossé gainé de cuir pleine fleur',
    description:
      'Flasque de poche 170 ml gainée de cuir pleine fleur façon sellier avec cartouche laiton réservé à votre monogramme.',
    specs: [
      'Acier inoxydable 304 & cuir sellier',
      'Contenance 170 ml',
      'Bouchon captif usiné',
      'Sous 120 € · Gravure offerte',
    ],
    image: IMAGES.flask,
    alt: 'Flasque Saint-Germain',
    lenses: ['gravure'],
    family: 'flasques',
    engravable: true,
    occasions: ['Sous 120 €', 'Mariage'],
  },
  {
    id: 'accessoires-1920',
    name: 'Accessoires 1920',
    bagLabel: 'Duo Albert & Onyx',
    kicker: 'Détails · 60 Réf.',
    price: 55,
    priceDisplay: '35 € – 69 €',
    subtitle: 'Chaînes de gilet & boutons de manchette',
    description:
      'Chaînes Albert, boutons de manchette en onyx noir et médaillons porte-bonheur travaillés dans l’esprit Art Déco.',
    specs: [
      'Laiton brossé & onyx véritable',
      'Fermoir mousqueton d’époque',
      'Présenté sous pochette velours',
      'Sous 120 €',
    ],
    image: IMAGES.accessories,
    alt: 'Accessoires 1920',
    lenses: ['horlogerie'],
    family: 'coffrets',
    engravable: false,
    occasions: ['Sous 120 €', 'Mariage'],
  },
];

export const EXHIBIT_PIECES: AtelierPiece[] = [
  {
    id: 'coffret-opera-albert',
    name: 'Coffret Opéra & Chaîne Albert',
    bagLabel: 'Coffret Opéra & Chaîne Albert',
    kicker: 'Écrin Prêt à Offrir',
    price: 214,
    priceDisplay: '214 €',
    subtitle: 'Acajou, velours et sceau de cire.',
    description:
      'Notre présentation signature réunissant la montre Opéra Squelette, sa chaîne Albert coordonnée et un écrin en bois verni scellé à la cire bordeaux.',
    specs: [
      'Montre Opéra Squelette 47 mm',
      'Chaîne Albert laiton doré',
      'Écrin bois & velours',
      'Sceau de cire & ruban satin',
    ],
    image: IMAGES.coffretPrestige,
    alt: 'Coffret Opéra et Chaîne Albert',
    lenses: ['horlogerie', 'cadeaux', 'gravure'],
    family: 'coffrets',
    engravable: true,
    occasions: ['50 ans', 'Mariage', 'Collection'],
  },
  {
    id: 'palais-royal-lepine',
    name: 'Palais Royal Lépine',
    bagLabel: 'Palais Royal Lépine',
    kicker: 'Horlogerie · Lépine',
    price: 149,
    priceDisplay: '149 €',
    subtitle: 'Bronze satiné 44 mm',
    description:
      'Garde-temps à cadran ouvert style Lépine, chiffres romains fins et aiguilles Breguet bleuies, animé par un mouvement suisse de précision.',
    specs: [
      'Quartz suisse haute précision',
      'Boîtier 44 mm bronze satiné',
      'Dos lisse idéal pour gravure longue',
      'Chaînette gilet incluse',
    ],
    image: IMAGES.pocketWatch,
    alt: 'Palais Royal Lépine',
    lenses: ['horlogerie', 'gravure'],
    family: 'montres',
    engravable: true,
    occasions: ['50 ans', 'Mariage'],
  },
  {
    id: 'sceau-coffret-sur-mesure',
    name: 'Sceau & Coffret Sur-Mesure',
    bagLabel: 'Sceau & Coffret Sur-Mesure',
    kicker: 'Atelier Paris',
    price: 0,
    priceDisplay: 'Offert',
    subtitle: 'Ruban de satin & cire',
    description:
      'Chaque attention quittant la rue Saint-Honoré est enveloppée d’un papier vergé ivoire, nouée d’un ruban de satin et cachetée de notre sceau à la cire.',
    specs: [
      'Papier vergé ivoire',
      'Ruban satin champagne',
      'Sceau de cire pressé à la main',
      'Carte manuscrite incluse',
    ],
    image: IMAGES.bentoGifts,
    alt: 'Cadeaux scellés',
    lenses: ['cadeaux'],
    family: 'coffrets',
    engravable: false,
    occasions: ['50 ans', 'Mariage', 'Collection', 'Sous 120 €'],
  },
];

export const CATALOGUE_TILES: AtelierPiece[] = [
  BENTO_PIECES[0], // Opéra Squelette (189 €)
  {
    id: 'concorde-savonnette',
    name: 'Concorde Savonnette',
    bagLabel: 'Concorde Savonnette',
    kicker: 'Horlogerie · 17 Rubis',
    price: 219,
    priceDisplay: '219 €',
    subtitle: 'Clapet gravé guilloché · 49 mm',
    description:
      'Montre à gousset savonnette à couvercle articulé en laiton vieilli, mouvement mécanique 17 rubis et chiffres romains émaillés.',
    specs: [
      'Calibre mécanique 17 rubis',
      'Boîtier savonnette 49 mm',
      'Réserve de marche 46 h',
      'Gravure offerte sur le clapet',
    ],
    image: IMAGES.atelierEngraving,
    alt: 'Montre à gousset Concorde Savonnette',
    lenses: ['horlogerie', 'gravure'],
    family: 'montres',
    engravable: true,
    occasions: ['50 ans', 'Collection'],
  },
  EXHIBIT_PIECES[1], // Palais Royal Lépine (149 €)
  BENTO_PIECES[1], // Briquet Héritage (89 €)
  {
    id: 'etui-vendome',
    name: 'Étui Vendôme 20 Tiges',
    bagLabel: 'Étui Vendôme',
    kicker: 'Fumeurs · Laiton Brossé',
    price: 65,
    priceDisplay: '65 €',
    subtitle: 'Double ressort & fermoir Art Déco',
    description:
      'Porte-cigarettes rigide en laiton brossé et intérieur doré à ressorts élastiques, inspiré des salons parisiens de 1925.',
    specs: [
      'Capacité 18 à 20 cigarettes',
      'Laiton massif brossé',
      'Cartouche central gravable',
      'Sous 120 € · Gravure offerte',
    ],
    image: IMAGES.bentoGifts,
    alt: 'Étui cigarettes Vendôme en laiton brossé',
    lenses: ['flamme', 'gravure'],
    family: 'fumeurs',
    engravable: true,
    occasions: ['Sous 120 €', 'Collection'],
  },
  {
    id: 'briquet-elysee',
    name: 'Briquet Tempête Élysée',
    bagLabel: 'Briquet Élysée',
    kicker: 'Flamme · Bronze Vieilli',
    price: 79,
    priceDisplay: '79 €',
    subtitle: 'Allumage à molette & capot cranté',
    description:
      'Briquet de poche vintage à essence et pare-vent perforé, patine bronze vieilli réalisée à la main.',
    specs: [
      'Allumage mécanique à pierre',
      'Pare-vent 16 orifices',
      'Patine bronze vieilli',
      'Sous 120 € · Gravure offerte',
    ],
    image: IMAGES.lighter,
    alt: 'Briquet Tempête Élysée bronze vieilli',
    lenses: ['flamme', 'gravure'],
    family: 'fumeurs',
    engravable: true,
    occasions: ['Sous 120 €', 'Mariage'],
  },
  BENTO_PIECES[3], // Flasque Saint-Germain (95 €)
  {
    id: 'fiole-prohibition-1924',
    name: 'Fiole Prohibition 1924',
    bagLabel: 'Fiole Prohibition 1924',
    kicker: 'Voyage · Acier & Laiton',
    price: 69,
    priceDisplay: '69 €',
    subtitle: 'Gravure frontale pleine page · 150 ml',
    description:
      'Flasque plate de veste en acier brossé satiné, courbe ergonomique et bouchon à vis en laiton massif.',
    specs: [
      'Acier alimentaire brossé',
      'Contenance 150 ml',
      'Entonnoir laiton inclus',
      'Sous 120 € · Gravure offerte',
    ],
    image: IMAGES.flask,
    alt: 'Fiole Prohibition 1924',
    lenses: ['gravure', 'cadeaux'],
    family: 'flasques',
    engravable: true,
    occasions: ['Sous 120 €', 'Mariage'],
  },
  BENTO_PIECES[2], // Stylo Montparnasse (129 €)
  {
    id: 'roller-saint-sulpice',
    name: 'Roller Saint-Sulpice',
    bagLabel: 'Roller Saint-Sulpice',
    kicker: 'Écriture · Guilloché Or',
    price: 98,
    priceDisplay: '98 €',
    subtitle: 'Corps laiton guilloché & agrafe articulée',
    description:
      'Instrument d’écriture équilibré à encre liquide fluide, corps finement guilloché en chevrons et capuchon vissé.',
    specs: [
      'Laiton guilloché motif chevron',
      'Recharge pointe fine 0,5 mm',
      'Gravure sur le capuchon offerte',
      'Sous 120 €',
    ],
    image: IMAGES.fountainPen,
    alt: 'Roller Saint-Sulpice guilloché',
    lenses: ['flamme', 'gravure'],
    family: 'ecriture',
    engravable: true,
    occasions: ['Sous 120 €', '50 ans'],
  },
  EXHIBIT_PIECES[0], // Coffret Opéra & Chaîne Albert (214 €)
  BENTO_PIECES[4], // Duo Albert & Onyx (55 €)
];

const ALL_MAP = new Map<string, AtelierPiece>();
[...BENTO_PIECES, ...EXHIBIT_PIECES, ...CATALOGUE_TILES].forEach((piece) => {
  ALL_MAP.set(piece.id, piece);
});
export const ALL_PIECES: AtelierPiece[] = Array.from(ALL_MAP.values());

export const OCCASIONS: OccasionOption[] = [
  {
    id: '50-ans',
    label: '50 ans',
    badgeText: 'Cadeau 50 ans · 18 réf.',
    promptSummary: 'Célébrer 50 ans avec une pièce de transmission autour de 180 € – 220 €',
    recommendedPieceIds: ['opera-squelette', 'coffret-opera-albert', 'stylo-montparnasse'],
  },
  {
    id: 'mariage',
    label: 'Témoin & Mariage',
    badgeText: 'Mariage · 24 réf.',
    promptSummary: 'Sélection Témoin & Mariage avec gravure des initiales et date sous 48h',
    recommendedPieceIds: ['coffret-opera-albert', 'flasque-saint-germain', 'palais-royal-lepine'],
  },
  {
    id: 'collection',
    label: 'Collectionneur',
    badgeText: 'Collection · 14 réf.',
    promptSummary: 'Calibres mécaniques apparents et éditions guillochées pour collectionneur',
    recommendedPieceIds: ['concorde-savonnette', 'opera-squelette', 'etui-vendome'],
  },
  {
    id: 'sous-120',
    label: 'Moins de 120 €',
    badgeText: 'Sous 120 € · 48 réf.',
    promptSummary: 'Créations choisies à moins de 120 € avec gravure pointe diamant offerte',
    recommendedPieceIds: ['briquet-heritage', 'flasque-saint-germain', 'roller-saint-sulpice'],
  },
];

export const CALIBRES: CalibreSpec[] = [
  {
    id: 'opera',
    name: 'Opéra',
    pieceName: 'Opéra Squelette',
    movement: 'Squelette manuel',
    diameter: '47 mm',
    price: 189,
    priceDisplay: '189 €',
    reserve: '42 h de marche',
  },
  {
    id: 'concorde',
    name: 'Concorde',
    pieceName: 'Concorde Savonnette',
    movement: '17 rubis savonnette',
    diameter: '49 mm',
    price: 219,
    priceDisplay: '219 €',
    reserve: '46 h de marche',
  },
  {
    id: 'palais-royal',
    name: 'Palais Royal',
    pieceName: 'Palais Royal Lépine',
    movement: 'Quartz suisse',
    diameter: '44 mm',
    price: 149,
    priceDisplay: '149 €',
    reserve: 'Autonomie 36 mois',
  },
];

export const MONOGRAM_PRESETS = [
  { label: 'R.M. · 1976', styleClass: 'font-display text-title-md italic' },
  { label: '14.02.27', styleClass: 'font-mono text-mono-sm' },
  { label: 'Paris · 27', styleClass: 'font-body text-body-md' },
];

export const COFFRET_COMPOSER_OPTIONS: CoffretItemOption[] = [
  { id: 'watch', label: 'Montre Opéra Squelette', price: 189, defaultChecked: true },
  { id: 'chain', label: 'Chaîne Albert laiton doré', price: 35, defaultChecked: true },
  { id: 'case', label: 'Écrin velours & cire scellée', price: 45, defaultChecked: false },
];

export const STARTER_PROMPTS = [
  {
    label: 'Trouver un cadeau',
    prompt: 'Je cherche un cadeau pour les 50 ans de mon père autour de 180 €',
  },
  {
    label: 'Personnaliser un objet',
    prompt: 'Je souhaite personnaliser un objet avec une gravure',
  },
  {
    label: 'Selon mon budget',
    prompt: 'Quelles pièces proposez-vous autour de 120 € ?',
  },
  {
    label: 'Comparer calibres',
    prompt: 'Comparer vos montres à gousset',
  },
];

export interface ShopperReply {
  text: string;
  suggestedPieceIds: string[];
  suggestedLens?: LensCategory;
}

export function buildShopperReply(query: string): ShopperReply {
  const q = query.toLowerCase();

  if (q.includes('grav') || q.includes('initial') || q.includes('personnal') || q.includes('monogram')) {
    return {
      text: "Chaque montre à gousset, briquet ou flasque reçoit une gravure à la pointe diamant réalisée dans notre atelier sous 48h. Sélectionnez votre pièce favorite ci-dessous et inscrivez vos initiales directement dans l'Atelier Sur-Mesure.",
      suggestedPieceIds: ['opera-squelette', 'briquet-heritage', 'flasque-saint-germain'],
      suggestedLens: 'gravure',
    };
  }

  if (q.includes('120') || q.includes('100') || q.includes('budget') || q.includes('moins')) {
    return {
      text: 'Autour de 120 €, le Briquet Héritage en laiton guilloché (89 €), la Flasque Saint-Germain (95 €) et le Roller Saint-Sulpice (98 €) offrent une belle présence en main avec gravure pointe diamant offerte.',
      suggestedPieceIds: ['briquet-heritage', 'flasque-saint-germain', 'roller-saint-sulpice'],
      suggestedLens: 'all',
    };
  }

  if (q.includes('compar') || q.includes('calibre') || q.includes('montre') || q.includes('gousset')) {
    return {
      text: "L'Opéra Squelette (189 €, 47 mm) dévoile son calibre mécanique à remontage manuel ; la Concorde (219 €, 49 mm) offre un clapet savonnette 17 rubis ; la Palais Royal Lépine (149 €, 44 mm) privilégie la finesse d'un quartz suisse.",
      suggestedPieceIds: ['opera-squelette', 'concorde-savonnette', 'palais-royal-lepine'],
      suggestedLens: 'horlogerie',
    };
  }

  if (q.includes('mariage') || q.includes('témoin') || q.includes('temoin')) {
    return {
      text: 'Pour un témoin ou un mariage, je vous conseille le Coffret Opéra & Chaîne Albert (214 €) scellé à la cire, ou la Flasque Saint-Germain (95 €) gravée aux initiales et à la date de la cérémonie.',
      suggestedPieceIds: ['coffret-opera-albert', 'flasque-saint-germain', 'palais-royal-lepine'],
      suggestedLens: 'cadeaux',
    };
  }

  if (q.includes('50') || q.includes('père') || q.includes('pere') || q.includes('180') || q.includes('cadeau')) {
    return {
      text: "Pour les 50 ans de votre père autour de 180 €, l'Opéra Squelette (189 €) est notre création de transmission par excellence : calibre apparent, chaîne Albert en laiton et gravure au diamant offerte sous 48h.",
      suggestedPieceIds: ['opera-squelette', 'coffret-opera-albert', 'stylo-montparnasse'],
      suggestedLens: 'horlogerie',
    };
  }

  return {
    text: "Très bien. J'ai mis en lumière nos pièces correspondantes sur la galerie et préparé une suggestion de gravure à l'atelier. Cliquez sur l'une de ces créations pour l'examiner ou l'ajouter à votre coffret.",
    suggestedPieceIds: ['opera-squelette', 'briquet-heritage', 'coffret-opera-albert'],
    suggestedLens: 'all',
  };
}
