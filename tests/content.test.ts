// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { alura, parts, quarters } from '@/lib/content';

const numbers = parts.map((part) => part.number);
const topics = parts.flatMap((part) => part.topics);

describe('conteúdo do roadmap', () => {
  it('tem exatamente 12 partes, de "00" a "11", em ordem', () => {
    expect(numbers).toEqual(
      Array.from({ length: 12 }, (_, i) => String(i).padStart(2, '0')),
    );
  });

  it('tem projeto em toda parte', () => {
    expect(parts.filter((part) => !part.project)).toEqual([]);
  });

  it('não repete id de tópico', () => {
    const ids = topics.map((topic) => topic.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(parts)(
    'parte $number tem de 4 a 8 tópicos, equilibrados entre os lados',
    (part) => {
      const left = part.topics.filter((topic) => topic.side === 'left').length;
      const right = part.topics.length - left;
      expect(part.topics.length).toBeGreaterThanOrEqual(4);
      expect(part.topics.length).toBeLessThanOrEqual(8);
      expect(Math.abs(left - right)).toBeLessThanOrEqual(1);
    },
  );

  it('só referencia partes que existem em alura e quarters', () => {
    const referenced = [
      ...alura.map((course) => course.partNumber),
      ...quarters.flatMap((quarter) => quarter.partNumbers),
    ];
    expect(referenced.filter((number) => !numbers.includes(number))).toEqual(
      [],
    );
  });

  it('usa https:// em toda URL', () => {
    const urls = [
      ...topics.flatMap((topic) => topic.resources.map((r) => r.url)),
      ...alura.map((course) => course.url),
    ];
    expect(urls.filter((url) => !url.startsWith('https://'))).toEqual([]);
  });
});
