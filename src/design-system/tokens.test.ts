import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COLOR_TOKENS,
  GLASS_EFFECT_TOKENS,
  MOTION_TOKENS,
  RADIUS_TOKENS,
  SPACING_TOKENS,
  TYPOGRAPHY_TOKENS,
} from './tokens';
import { cn } from './utils/cn';

test('cn joins valid class names and drops falsy values', () => {
  assert.equal(cn('px-4', false, null, undefined, 'py-2', 'rounded-full'), 'px-4 py-2 rounded-full');
  assert.equal(cn(undefined, false), '');
});

test('Design System tokens cover all required brand, typography, spacing, glass, and motion categories', () => {
  const hexes = new Set(COLOR_TOKENS.map((t) => t.hex));
  assert.ok(hexes.has('#1C1917'));
  assert.ok(hexes.has('#FAF7F2'));
  assert.ok(hexes.has('#B8965A'));
  assert.ok(hexes.has('#5A232B'));

  assert.ok(TYPOGRAPHY_TOKENS.length >= 9);
  assert.ok(SPACING_TOKENS.some((s) => s.px === 80));
  assert.ok(RADIUS_TOKENS.some((r) => r.value === '9999px'));
  assert.equal(GLASS_EFFECT_TOKENS.length, 3);
  assert.equal(MOTION_TOKENS.length, 3);
});
