import { describe, expect, it } from 'vitest';
import { endOf, talks } from '../src/data/talks.js';

describe('endOf', () => {
  it('adds the duration to the start', () => {
    const t1 = talks.find((t) => t.id === 't1')!;
    expect(new Date(endOf(t1)).toISOString()).toBe('2026-10-23T08:30:00.000Z');
  });

  it('is declared once and importable from data', () => {
    expect(typeof endOf).toBe('function');
  });
});
