import test from 'node:test';
import assert from 'node:assert/strict';
import { isElementInRevealRange, resolveActiveMaterial } from './reveal';

test('isElementInRevealRange marks elements within viewport plus margin as visible', () => {
  assert.equal(isElementInRevealRange(0, 900), true);
  assert.equal(isElementInRevealRange(1040, 900, 140), true);
  assert.equal(isElementInRevealRange(1041, 900, 140), false);
  assert.equal(isElementInRevealRange(500, 0), true);
});

test('resolveActiveMaterial selects requested system or falls back cleanly to first', () => {
  assert.equal(resolveActiveMaterial('metal').key, 'metal');
  assert.equal(resolveActiveMaterial('slate').key, 'slate');
  assert.equal(resolveActiveMaterial('unknown' as never).key, 'shingles');
});
