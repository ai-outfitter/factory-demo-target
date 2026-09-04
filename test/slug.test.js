import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slugify } from '../src/slug.js';

test('slugify lowercases and joins words', () => {
  assert.equal(slugify('Hello World'), 'hello-world');
});

test('slugify trims leading and trailing separators', () => {
  assert.equal(slugify('  --Hi there!  '), 'hi-there');
});

test('slugify preserves case when lowercase is false', () => {
  assert.equal(slugify('Hello World', { lowercase: false }), 'Hello-World');
});

test('slugify keeps lowercasing with lowercase explicitly true', () => {
  assert.equal(slugify('Hello World', { lowercase: true }), 'hello-world');
});

test('slugify collapses non-alphanumeric runs and trims both ends in preserved-case mode', () => {
  assert.equal(slugify('  --Hello, World!  ', { lowercase: false }), 'Hello-World');
});
