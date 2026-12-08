import assert from 'node:assert/strict';
import test from 'node:test';
import { analyzeSentiment, tokenize } from '../sentiment/index.js';

test('tokenize lowercases and stems the input', () => {
  const tokens = tokenize('Wonderful Gifts and Great Quality');
  assert.ok(tokens.includes('wonder'));
  assert.ok(tokens.includes('great'));
});

test('analyzeSentiment flags a clearly positive review', async () => {
  const result = await analyzeSentiment('Absolutely beautiful gift, the recipient loved it');
  assert.equal(result.sentiment, 'positive');
  assert.ok(result.score > 0.55);
});

test('analyzeSentiment flags a clearly negative review', async () => {
  const result = await analyzeSentiment('Terrible quality, it broke after a single use');
  assert.equal(result.sentiment, 'negative');
  assert.ok(result.score > 0.55);
});

test('analyzeSentiment treats an empty review as neutral', async () => {
  const result = await analyzeSentiment('   ');
  assert.equal(result.sentiment, 'neutral');
  assert.equal(result.score, 0);
});
