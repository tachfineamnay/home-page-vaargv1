import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_PIECES } from '../data/atelierCatalog';
import {
  buildAgenticTurn,
  computeGuidedRecommendations,
  DEFAULT_GUIDED_ANSWERS,
  getCompatibleAccessoriesForPiece,
  searchAtelierCatalog,
  validateNewsletterSubmission,
} from './shopperEngine';

test('searchAtelierCatalog parses French budget, family, and engraving intents accurately', () => {
  const res = searchAtelierCatalog('briquet gravé sous 120 €', ALL_PIECES);
  assert.equal(res.detectedFamily, 'fumeurs');
  assert.equal(res.maxPrice, 120);
  assert.equal(res.engravableRequested, true);
  assert.ok(res.matches.length >= 2);
  assert.ok(res.matches.every((p) => p.price <= 120));
});

test('computeGuidedRecommendations prioritizes watches and 120-220 range for 50 ans horlogerie', () => {
  const rec = computeGuidedRecommendations(DEFAULT_GUIDED_ANSWERS, ALL_PIECES);
  assert.equal(rec.recommendedLens, 'horlogerie');
  assert.equal(rec.recommendedPieces.length, 3);
  assert.ok(rec.recommendedPieces.some((p) => p.id === 'opera-squelette'));
});

test('getCompatibleAccessoriesForPiece returns family-appropriate accessories', () => {
  const watch = ALL_PIECES.find((p) => p.id === 'opera-squelette')!;
  const lighter = ALL_PIECES.find((p) => p.id === 'briquet-heritage')!;
  const watchAcc = getCompatibleAccessoriesForPiece(watch);
  const lighterAcc = getCompatibleAccessoriesForPiece(lighter);

  assert.ok(watchAcc.some((a) => a.id === 'chain'));
  assert.ok(lighterAcc.some((a) => a.id === 'etui-cuir-sellier'));
});

test('buildAgenticTurn produces structured A2UI cart_proposal or comparison_matrix surfaces', () => {
  const compareTurn = buildAgenticTurn('Comparer vos calibres', 'R.M.');
  assert.equal(compareTurn.surfaces[0]?.type, 'comparison_matrix');

  const proposalTurn = buildAgenticTurn('Cadeau 50 ans pour mon père', 'R.M.');
  assert.equal(proposalTurn.surfaces[0]?.type, 'cart_proposal');
  if (proposalTurn.surfaces[0]?.type === 'cart_proposal') {
    assert.equal(proposalTurn.surfaces[0].proposal.status, 'pending');
    assert.ok(proposalTurn.surfaces[0].proposal.items.length >= 1);
  }
});

test('validateNewsletterSubmission enforces valid email and explicit consent choice', () => {
  assert.equal(
    validateNewsletterSubmission('', {
      archivesAndEditions: true,
      parisInvitations: false,
      privateAdvisory: false,
    }).valid,
    false
  );
  assert.equal(
    validateNewsletterSubmission('client@atelier.paris', {
      archivesAndEditions: false,
      parisInvitations: false,
      privateAdvisory: false,
    }).valid,
    false
  );
  assert.equal(
    validateNewsletterSubmission('client@atelier.paris', {
      archivesAndEditions: true,
      parisInvitations: false,
      privateAdvisory: true,
    }).valid,
    true
  );
});
