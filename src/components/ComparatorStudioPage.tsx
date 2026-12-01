'use client';

import { useMemo, useState } from 'react';
import {
  ALL_PIECES,
  AtelierPiece,
  CALIBRES,
  COFFRET_COMPOSER_OPTIONS,
  IMAGES,
  MONOGRAM_PRESETS,
} from '../data/atelierCatalog';
import {
  AtelierBadge,
  AtelierBreadcrumb,
  Button,
  CalibreComparator,
  CoffretComposerCard,
  ComparatorColumn,
  ComposerOptionItem,
  CuratedRecommendationCard,
  EngravingStudio,
} from '../design-system';
import {
  ENGRAVING_PLACEMENTS,
  ENGRAVING_STYLES,
  EngravingPlacementId,
  EngravingStyleId,
  getCompatibleAccessoriesForPiece,
} from '../utils/shopperEngine';

interface ComparatorStudioPageProps {
  crossUniverseColumns: ComparatorColumn[];
  selectedCalibreId: string;
  onSelectCalibre: (id: string) => void;
  targetPieceName: string;
  onSelectTargetPiece: (pieceName: string) => void;
  monogram: string;
  onChangeMonogram: (m: string) => void;
  engravingStyle: EngravingStyleId;
  onChangeEngravingStyle: (id: EngravingStyleId) => void;
  engravingPlacement: EngravingPlacementId;
  onChangeEngravingPlacement: (id: EngravingPlacementId) => void;
  engravingSaved: boolean;
  onApplyEngraving: () => void;
  coffretChecked: Record<string, boolean>;
  onToggleCoffretOption: (id: string, checked: boolean) => void;
  onValidateCoffret: () => void;
  onInspectPiece: (piece: AtelierPiece) => void;
  onRetainPiece: (piece: AtelierPiece) => void;
  onOpenSalonPrive: () => void;
  onBackToAtelier: () => void;
  onNotify?: (msg: string) => void;
}

export function ComparatorStudioPage({
  crossUniverseColumns,
  selectedCalibreId,
  onSelectCalibre,
  targetPieceName,
  onSelectTargetPiece,
  monogram,
  onChangeMonogram,
  engravingStyle,
  onChangeEngravingStyle,
  engravingPlacement,
  onChangeEngravingPlacement,
  engravingSaved,
  onApplyEngraving,
  coffretChecked,
  onToggleCoffretOption,
  onValidateCoffret,
  onInspectPiece,
  onRetainPiece,
  onOpenSalonPrive,
  onBackToAtelier,
}: ComparatorStudioPageProps) {
  const [mode, setMode] = useState<'calibres' | 'pieces'>('calibres');
  const [selectedPieceColId, setSelectedPieceColId] = useState('opera-squelette');
  const [showExtendedSpecs, setShowExtendedSpecs] = useState(true);

  const engravablePieceNames = useMemo(
    () => ALL_PIECES.filter((p) => p.engravable).map((p) => p.bagLabel),
    []
  );

  const activePiece = useMemo(
    () =>
      ALL_PIECES.find((p) => p.bagLabel === targetPieceName || p.name === targetPieceName) ||
      ALL_PIECES[0],
    [targetPieceName]
  );

  const dynamicOptions: ComposerOptionItem[] = useMemo(() => {
    if (activePiece.id === 'opera-squelette') {
      return COFFRET_COMPOSER_OPTIONS.map((opt) => ({
        id: opt.id,
        label: opt.label,
        price: opt.price,
        detail:
          opt.id === 'watch'
            ? 'Calibre apparent · 47 mm'
            : opt.id === 'chain'
            ? 'Fermoir T d’époque · compatible gousset'
            : 'Acajou verni & ruban champagne',
      }));
    }
    const compat = getCompatibleAccessoriesForPiece(activePiece).slice(0, 2);
    return [
      {
        id: 'main',
        label: activePiece.bagLabel,
        price: activePiece.price,
        detail: activePiece.subtitle || activePiece.kicker,
      },
      ...compat.map((acc) => ({
        id: acc.id,
        label: acc.label,
        price: acc.price,
        detail: acc.detail,
      })),
    ];
  }, [activePiece]);

  const coffretTotal = dynamicOptions.reduce(
    (sum, opt) => (coffretChecked[opt.id] ? sum + opt.price : sum),
    0
  );

  const enrichedCalibres: ComparatorColumn[] = useMemo(
    () =>
      CALIBRES.map((c) => ({
        ...c,
        engraving:
          c.id === 'concorde'
            ? 'Clapet extérieur ou dos'
            : c.id === 'palais-royal'
            ? 'Dos lisse grande capacité'
            : 'Dos plein autour du verre',
        idealFor:
          c.id === 'opera'
            ? '50 ans & geste mécanique'
            : c.id === 'concorde'
            ? 'Collectionneur & tradition'
            : 'Finesse quotidienne & gravure longue',
      })),
    []
  );

  const items = mode === 'calibres' ? enrichedCalibres : crossUniverseColumns;
  const activeColId = mode === 'calibres' ? selectedCalibreId : selectedPieceColId;

  const selectedColumn = useMemo(
    () => items.find((i) => i.id === activeColId) || items[0],
    [items, activeColId]
  );

  return (
    <main
      id="comparatif-studio-top"
      className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-gutter-xl pt-6 lg:pt-gutter-xl pb-28 lg:pb-40 flex flex-col gap-10 lg:gap-section"
    >
      <section className="flex flex-col gap-5 border-b border-light-outline-variant pb-6">
        <AtelierBreadcrumb
          items={[
            { label: "Tout l'atelier", onClick: onBackToAtelier },
            { label: 'Studio Comparatif & Sur-Mesure' },
          ]}
        />

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-mono text-mono-sm text-light-secondary uppercase tracking-wider">
              Aide au choix · Rue Saint-Honoré
            </span>
            <h1 className="font-display text-[32px] leading-[38px] sm:text-display-lg font-bold text-espresso text-balance">
              Comparer calibres, gravure et <em className="italic text-burgundy font-semibold">écrin.</em>
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Mettez en regard nos mouvements mécaniques, nos pièces transverses et composez
              directement votre coffret gravé avec accessoires compatibles.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowExtendedSpecs((prev) => !prev)}
              aria-pressed={showExtendedSpecs}
              className="px-4 py-2 rounded-full border border-light-outline-variant bg-light-surface-container-low font-label text-label-md text-espresso hover:border-espresso transition-colors cursor-pointer"
            >
              {showExtendedSpecs ? 'Vue compacte (différences clés)' : 'Spécifications complètes'}
            </button>
            <Button variant="primary" size="md" onClick={onOpenSalonPrive}>
              Consulter le Shopper
            </Button>
          </div>
        </div>
      </section>

      {/* Full Calibre / Universe Comparison Matrix + Verdict Banner */}
      <section aria-label="Matrice comparative complète" className="flex flex-col gap-5">
        <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg sm:p-gutter-xl flex flex-col gap-5">
          <CalibreComparator
            eyebrow={mode === 'calibres' ? 'Expertise Horlogère' : 'Comparaison Transverses'}
            heading={
              mode === 'calibres'
                ? 'Trois calibres à la loupe'
                : 'Trois signatures de la Maison'
            }
            items={items}
            selectedId={activeColId}
            showExtendedSpecs={showExtendedSpecs}
            modes={[
              { id: 'calibres', label: 'Calibres horlogers' },
              { id: 'pieces', label: 'Comparaison univers' },
            ]}
            activeMode={mode}
            onSelectMode={(next) => setMode(next as 'calibres' | 'pieces')}
            onSelect={(col) => {
              if (mode === 'calibres') onSelectCalibre(col.id);
              else setSelectedPieceColId(col.id);
              onSelectTargetPiece(col.pieceName);
            }}
            onRetainColumn={(col) => {
              const found = ALL_PIECES.find((p) => p.name === col.pieceName);
              if (found) onRetainPiece(found);
            }}
            onInspectColumn={(col) => {
              const found = ALL_PIECES.find((p) => p.name === col.pieceName);
              if (found) onInspectPiece(found);
            }}
          />

          <div className="rounded-xl bg-ivory border border-champagne/45 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-2">
                <AtelierBadge variant="espresso">Sélection active</AtelierBadge>
                <span className="font-headline text-title-md font-semibold text-espresso">
                  {selectedColumn.pieceName}
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {selectedColumn.idealFor || selectedColumn.movement} · {selectedColumn.reserve || selectedColumn.diameter}
              </p>
            </div>
            <span className="font-mono text-mono-sm text-espresso tabular-nums">
              {selectedColumn.priceDisplay} · Gravure offerte
            </span>
          </div>
        </div>
      </section>

      {/* Paired Engraving Studio + Compatible Bundle Composer */}
      <section aria-label="Atelier gravure et coffret coordonné" className="grid grid-cols-12 gap-gutter-xl items-start">
        <div className="col-span-12 lg:col-span-7">
          <EngravingStudio
            image={IMAGES.atelierEngraving}
            targetPiece={targetPieceName}
            pieceChoices={engravablePieceNames}
            onChangeTargetPiece={onSelectTargetPiece}
            monogram={monogram}
            onChangeMonogram={onChangeMonogram}
            presets={MONOGRAM_PRESETS}
            styles={ENGRAVING_STYLES}
            activeStyleId={engravingStyle}
            onChangeStyle={(id) => onChangeEngravingStyle(id as EngravingStyleId)}
            placements={ENGRAVING_PLACEMENTS}
            activePlacementId={engravingPlacement}
            onChangePlacement={(id) => onChangeEngravingPlacement(id as EngravingPlacementId)}
            isSaved={engravingSaved}
            onApply={onApplyEngraving}
          />
        </div>

        <div className="col-span-12 lg:col-span-5 flex flex-col gap-gutter-lg">
          <CoffretComposerCard
            image={IMAGES.coffretPrestige}
            compatibilityNote={`Accessoires compatibles · ${activePiece.bagLabel}`}
            bundlePrivilegeText="Gravure pointe diamant & sceau de cire offerts"
            options={dynamicOptions}
            checkedMap={coffretChecked}
            onToggleOption={onToggleCoffretOption}
            total={coffretTotal}
            onValidate={onValidateCoffret}
          />

          <CuratedRecommendationCard
            image={ALL_PIECES[0].image}
            imageAlt={ALL_PIECES[0].alt}
            badgeText={`Pièce Signature · ${ALL_PIECES[0].price} €`}
            title={ALL_PIECES[0].name}
            subtitle="Accord recommandé avec chaîne Albert laiton doré et gravure pointe diamant."
            ctaLabel={`Retenir · ${ALL_PIECES[0].name}`}
            onInspect={() => onInspectPiece(ALL_PIECES[0])}
            onRetain={() => onRetainPiece(ALL_PIECES[0])}
          />
        </div>
      </section>
    </main>
  );
}
