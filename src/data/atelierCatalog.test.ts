import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_PIECES,
  buildShopperReply,
  CALIBRES,
  CATALOGUE_TILES,
  COFFRET_COMPOSER_OPTIONS,
  PRODUCT_FAMILIES,
} from './atelierCatalog';

test('CATALOGUE_TILES includes all 12 products across all 5 Roaring 20s families', () => {
  assert.equal(CATALOGUE_TILES.length, 12);
  const familiesInTiles = new Set<string>(
    CATALOGUE_TILES.map((p) => p.family).filter((f): f is NonNullable<typeof f> => Boolean(f))
  );
  const expectedFamilies = PRODUCT_FAMILIES.filter((f) => f.id !== 'toutes').map((f) => f.id);
  for (const fam of expectedFamilies) {
    assert.equal(familiesInTiles.has(fam), true, `Missing family ${fam}`);
  }
});

test('ALL_PIECES deduplicates pieces cleanly and every piece has valid price and image', () => {
  const ids = ALL_PIECES.map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const piece of ALL_PIECES) {
    assert.ok(piece.name.length > 0);
    assert.ok(piece.price >= 0);
    assert.ok(piece.image.startsWith('https://'));
  }
});

test('buildShopperReply returns relevant French curation and valid piece IDs', () => {
  const budgetReply = buildShopperReply('Quelles pièces autour de 120 € ?');
  assert.ok(budgetReply.suggestedPieceIds.length > 0);
  for (const id of budgetReply.suggestedPieceIds) {
    assert.ok(
      ALL_PIECES.some((p) => p.id === id),
      `Suggested piece ${id} missing from ALL_PIECES`
    );
  }

  const calibreReply = buildShopperReply('Comparer vos montres à gousset');
  assert.equal(calibreReply.suggestedLens, 'horlogerie');
  assert.ok(calibreReply.suggestedPieceIds.includes('concorde-savonnette'));
});

test('COFFRET_COMPOSER_OPTIONS default total equals 224 euros and CALIBRES has 3 watches', () => {
  const defaultTotal = COFFRET_COMPOSER_OPTIONS.filter((o) => o.defaultChecked).reduce(
    (sum, o) => sum + o.price,
    0
  );
  assert.equal(defaultTotal, 224);
  assert.equal(CALIBRES.length, 3);
});
