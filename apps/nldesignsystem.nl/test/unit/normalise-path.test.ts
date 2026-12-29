import { normalisePath } from '@nl-design-system-community/documentation-index/src/normalise-path.ts';
import { describe, expect, test } from 'vitest';

describe('normalisePath', () => {
  test('adds leading and trailing slash', () => {
    expect(normalisePath('footer/coc')).toBe('/footer/coc/');
  });

  test('strips existing leading and trailing slashes first', () => {
    expect(normalisePath('/footer/coc/')).toBe('/footer/coc/');
    expect(normalisePath('//private/content-test//')).toBe('/private/content-test/');
  });

  test('strips mid string double slashes', () => {
    expect(normalisePath('/private//content-test/')).toBe('/private/content-test/');
  });

  test('keeps the root as `/`', () => {
    expect(normalisePath('/')).toBe('/');
    expect(normalisePath('')).toBe('/');
  });
});
