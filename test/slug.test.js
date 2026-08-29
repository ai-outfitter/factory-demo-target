import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slugify } from '../src/slug.js';

test('slugify lowercases and joins words', () => {
  assert.equal(slugify('Hello World'), 'hello-world');
});

test('slugify trims leading and trailing separators', () => {
  assert.equal(slugify('  --Hi there!  '), 'hi-there');
});

test('slugify truncates to maxLength', () => {
  assert.equal(slugify('Hello wonderful world', { maxLength: 10 }), 'hello-wond');
});

test('slugify does not leave a trailing dash after truncation', () => {
  assert.equal(slugify('Hello world', { maxLength: 6 }), 'hello');
});
