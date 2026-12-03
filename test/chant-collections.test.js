import test from 'node:test';
import assert from 'node:assert/strict';
import { collectionPacks, collectionForPack } from '../chant-collections.js';
import { validateChantData } from '../chant-ui.js';
import { chantPacks, KATHINA_RECIPIENT } from '../chant-content.js';
import { chantPublicContent } from '../chant-public.js';

test('collection order shares canonical packs without duplicating or mutating them', () => {
  const shared = { id: 'shared', collections: ['seven', 'twelve'], collectionOrder: { seven: 2, twelve: 1 } };
  const other = { id: 'other', collection: 'seven', collectionOrder: { seven: 1 } };
  const packs = [shared, other, ...chantPacks.filter(p => p.collection === 'kathina')];
  assert.deepEqual(collectionPacks(packs, 'seven').map(p => p.id), ['other', 'shared']);
  assert.strictEqual(collectionPacks(packs, 'seven')[1], collectionPacks(packs, 'twelve')[0]);
  assert.strictEqual(packs[0], shared);
  assert.equal(collectionForPack(shared, 'twelve'), 'twelve');
  assert.equal(collectionForPack(shared, 'kathina'), 'seven');
  assert.equal(collectionForPack(chantPacks[0], 'seven'), 'kathina');
});

test('old backups retain progress while collection preference is optional and validated', () => {
  const raw = { version: 1, ...KATHINA_RECIPIENT, lastPack: 'kale-anumodana', reported: {
    'kale-anumodana': { at: 123, text: chantPacks.find(p => p.id === 'kale-anumodana').rows.map(r => r[0]).join('\n') },
  } };
  const old = validateChantData(raw);
  assert.equal(old.reported['kale-anumodana'].at, 123);
  assert.equal(old.lastCollection, null);
  assert.equal(validateChantData({ ...raw, lastCollection: 'seven' }).lastCollection, 'seven');
  assert.equal(validateChantData({ ...raw, lastCollection: '<script>' }).lastCollection, null);
});

test('public catalog groups existing chants and keeps public reading and login actions', () => {
  const catalog = chantPublicContent();
  assert.match(catalog, /id="collection-kathina"/);
  for (const pack of chantPacks) {
    assert.ok(catalog.includes(`data-action="preview-chant:${pack.id}"`));
    assert.ok(catalog.includes(`data-action="practice-chant:${pack.id}"`));
  }
  assert.match(chantPublicContent('kale-anumodana'), /เข้าสู่ระบบเพื่อเริ่มฝึก/);
});
