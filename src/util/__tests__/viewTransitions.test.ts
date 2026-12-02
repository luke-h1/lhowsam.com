import { describe, expect, test } from 'vitest';
import { postTitleTransitionName } from '../viewTransitions';

describe('postTitleTransitionName', () => {
  test('prefixes a kebab-case slug', () => {
    expect(postTitleTransitionName('scaling-caching')).toBe(
      'post-scaling-caching',
    );
  });

  test('keeps a slug that starts with a digit valid', () => {
    expect(postTitleTransitionName('2023-year-in-review')).toBe(
      'post-2023-year-in-review',
    );
  });

  test('encodes characters that are not valid in a CSS identifier', () => {
    expect(postTitleTransitionName('release-v1.2')).toBe('post-release-v1_2e2');
    expect(postTitleTransitionName('a.b')).not.toBe(
      postTitleTransitionName('a-b'),
    );
  });
});
