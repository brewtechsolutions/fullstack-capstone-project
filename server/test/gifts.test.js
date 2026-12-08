import assert from 'node:assert/strict';
import test from 'node:test';
import { gifts } from '../seed/gifts.js';

test('the seed catalogue holds exactly 16 gift documents', () => {
  assert.equal(gifts.length, 16);
});

test('every gift document has the expected shape', () => {
  for (const gift of gifts) {
    assert.equal(typeof gift.id, 'number');
    assert.equal(typeof gift.name, 'string');
    assert.equal(typeof gift.category, 'string');
    assert.equal(typeof gift.price, 'number');
    assert.equal(typeof gift.description, 'string');
    assert.ok(Array.isArray(gift.reviews));
  }
});

test('gift ids are unique and sequential from 1 to 16', () => {
  const ids = gifts.map((gift) => gift.id);
  assert.deepEqual(ids, Array.from({ length: 16 }, (_, index) => index + 1));
  assert.equal(new Set(ids).size, 16);
});

test('the catalogue covers the "Hands" category used by the search demo', () => {
  const hands = gifts.filter((gift) => gift.category === 'Hands');
  assert.ok(hands.length > 0);
});
