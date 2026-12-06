import test from 'node:test';
import assert from 'node:assert/strict';
import { INDEX_NAV_ITEMS } from '../data/roofing';
import {
  extractSamePageHash,
  isCompactViewport,
  MOBILE_INDEX_MAX_WIDTH,
  resolveIndexNavTarget,
} from './navigation';

test('isCompactViewport shows Index only at or below 1120px desktop threshold', () => {
  assert.equal(isCompactViewport(390), true);
  assert.equal(isCompactViewport(768), true);
  assert.equal(isCompactViewport(MOBILE_INDEX_MAX_WIDTH), true);
  assert.equal(isCompactViewport(MOBILE_INDEX_MAX_WIDTH + 1), false);
  assert.equal(isCompactViewport(1440), false);
  assert.equal(isCompactViewport(0), false);
});

test('resolveIndexNavTarget maps home anchors vs dedicated sheets accurately', () => {
  const anatomyItem = INDEX_NAV_ITEMS.find((item) => item.id === 'anatomy');
  const stormItem = INDEX_NAV_ITEMS.find((item) => item.id === 'storm');
  assert.ok(anatomyItem);
  assert.ok(stormItem);

  const onHomeAnatomy = resolveIndexNavTarget(anatomyItem, '/', 'anatomy');
  assert.deepEqual(onHomeAnatomy, {
    href: '#anatomy',
    isSectionOnCurrentPage: true,
    tagLabel: 'Section',
    isActive: true,
  });

  const onHomeStorm = resolveIndexNavTarget(stormItem, '/', 'top');
  assert.deepEqual(onHomeStorm, {
    href: '/storm-claims',
    isSectionOnCurrentPage: false,
    tagLabel: 'Sheet',
    isActive: false,
  });

  const onAboutAnatomy = resolveIndexNavTarget(anatomyItem, '/about', 'top');
  assert.deepEqual(onAboutAnatomy, {
    href: '/process#anatomy',
    isSectionOnCurrentPage: false,
    tagLabel: 'Sheet',
    isActive: false,
  });

  const onProcessAnatomy = resolveIndexNavTarget(anatomyItem, '/process', 'top');
  assert.equal(onProcessAnatomy.isActive, true);
});

test('extractSamePageHash detects hash targets on the active route only', () => {
  assert.equal(extractSamePageHash('#anatomy', '/'), 'anatomy');
  assert.equal(extractSamePageHash('/#work', '/'), 'work');
  assert.equal(extractSamePageHash('/about#proof', '/about'), 'proof');
  assert.equal(extractSamePageHash('/process#anatomy', '/about'), null);
  assert.equal(extractSamePageHash('/storm-claims', '/'), null);
  assert.equal(extractSamePageHash('#', '/'), null);
});
