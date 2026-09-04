import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slugify } from '../src/slug.js';

test('slugify lowercases and joins words', () => {
  assert.equal(slugify('Hello World'), 'hello-world');
});

test('slugify trims leading and trailing separators', () => {
  assert.equal(slugify('  --Hi there!  '), 'hi-there');
});

test('slugify uses a custom separator when given', () => {
  assert.equal(slugify('Hello World', { separator: '_' }), 'hello_world');
});

test('slugify collapses runs of non-alphanumerics with a custom separator', () => {
  assert.equal(slugify('  --Hi there!  ', { separator: '_' }), 'hi_there');
});

test('slugify strips leading and trailing separators with a custom separator', () => {
  assert.equal(slugify('__Hello World__', { separator: '_' }), 'hello_world');
});

test('slugify defaults to - when no options are given', () => {
  assert.equal(slugify('Hello World', {}), 'hello-world');
});
