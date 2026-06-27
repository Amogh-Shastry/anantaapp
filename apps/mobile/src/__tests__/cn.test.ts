import { cn } from '../lib/cn';

describe('cn', () => {
  it('joins truthy class names', () => {
    expect(cn('a', 'b')).toBe('a b');
  });

  it('filters out falsy values', () => {
    expect(cn('a', false, null, undefined, 'b')).toBe('a b');
  });

  it('supports conditional classes', () => {
    const active = true;
    expect(cn('base', active && 'active')).toBe('base active');
  });
});
