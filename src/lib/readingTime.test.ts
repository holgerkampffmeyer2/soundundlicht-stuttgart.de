// @vitest-environment node
import { describe, it, expect } from 'vitest';
import { readingTime } from './readingTime';

describe('[RAT-02] Lesezeit', () => {
  it('gibt mindestens eine Minute zurück', () => {
    expect(readingTime('')).toBe(1);
    expect(readingTime('Ein kurzer Satz.')).toBe(1);
  });

  it('rundet auf volle Minuten auf', () => {
    const words = Array.from({ length: 450 }, (_, i) => `wort${i}`).join(' ');
    expect(readingTime(words)).toBe(3);
  });

  it('ignoriert Markdown-Syntax und Links', () => {
    const markdown = '# Überschrift\n\n**fett** [Link](https://example.com) `code`';
    expect(readingTime(markdown)).toBe(1);
  });
});
