import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildCustomerDataExport,
  COLLECTION_SHOWCASES,
  createOrderRecordFromCheckout,
  DEMO_MEMBER_PROFILE,
  INITIAL_ADDRESSES,
  INITIAL_AI_MEMORIES,
  INITIAL_CUSTOMER_PREFERENCES,
  INITIAL_ORDERS,
  INITIAL_SUPPORT_CASES,
  removeMemoryItem,
  toggleMemoryActive,
  UNIVERSE_SHOWCASES,
  updateMemoryStatement,
  upsertMemoryItem,
  validateAddressInput,
  validateSignInEmail,
  validateSupportCaseInput,
  validateVerificationCode,
} from './conciergeEngine';

describe('conciergeEngine', () => {
  it('validates sign-in email and verification code', () => {
    assert.equal(validateSignInEmail('').valid, false);
    assert.equal(validateSignInEmail('invalid').valid, false);
    assert.equal(validateSignInEmail('h.montfort@atelier-paris.fr').valid, true);

    assert.equal(validateVerificationCode('').valid, false);
    assert.equal(validateVerificationCode('12').valid, false);
    assert.equal(validateVerificationCode('1925').valid, true);
  });

  it('validates address and support ticket inputs', () => {
    assert.equal(
      validateAddressInput({
        label: '',
        recipient: 'Henri',
        line1: '14 Rue de l’Université',
        postalCode: '75007',
        city: 'Paris',
      }).valid,
      false
    );
    assert.equal(
      validateAddressInput({
        label: 'Résidence',
        recipient: 'Henri de Montfort',
        line1: '14 Rue de l’Université',
        postalCode: '75007',
        city: 'Paris',
      }).valid,
      true
    );

    assert.equal(validateSupportCaseInput('ab', 'trop court').valid, false);
    assert.equal(
      validateSupportCaseInput('Gravure Opéra', 'Souhaite confirmer le style italique sur le dos.').valid,
      true
    );
  });

  it('creates an order record from checkout and manages AI memory items', () => {
    const order = createOrderRecordFromCheckout({
      orderNumber: 'R20-9001',
      total: 189,
      deliveryMode: 'courier',
      items: [{ id: 'opera-squelette', name: 'Opéra Squelette', quantity: 1, price: 189 }],
      activeMonogram: 'R.M. · 1976',
    });
    assert.equal(order.orderNumber, 'R20-9001');
    assert.equal(order.timeline.length, 4);
    assert.equal(order.items[0].monogram, 'R.M. · 1976');

    const added = upsertMemoryItem(INITIAL_AI_MEMORIES, 'Gravure', 'Préférence chiffres romains');
    assert.equal(added.length, INITIAL_AI_MEMORIES.length + 1);

    const edited = updateMemoryStatement(added, added[0].id, 'Chiffres romains gravés main');
    assert.equal(edited[0].statement, 'Chiffres romains gravés main');

    const toggled = toggleMemoryActive(edited, edited[0].id);
    assert.equal(toggled[0].active, false);

    const removed = removeMemoryItem(toggled, edited[0].id);
    assert.equal(removed.length, INITIAL_AI_MEMORIES.length);
  });

  it('builds a JSON data export dossier and exposes universe/collection showcases', () => {
    const exported = buildCustomerDataExport({
      profile: DEMO_MEMBER_PROFILE,
      orders: INITIAL_ORDERS,
      addresses: INITIAL_ADDRESSES,
      preferences: INITIAL_CUSTOMER_PREFERENCES,
      memories: INITIAL_AI_MEMORIES,
      supportCases: INITIAL_SUPPORT_CASES,
    });
    assert.ok(exported.itemCount >= 8);
    assert.ok(exported.json.includes('Henri de Montfort'));
    assert.ok(UNIVERSE_SHOWCASES.length === 5);
    assert.ok(COLLECTION_SHOWCASES.length >= 5);
  });
});
