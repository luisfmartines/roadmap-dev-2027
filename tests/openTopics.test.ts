import { describe, expect, it } from 'vitest';
import {
  closeTopic,
  currentTopic,
  openTopic,
  openTopicOfPart,
} from '@/lib/openTopics';

describe('openTopics', () => {
  it('mantém um tópico aberto por parte, o último é o atual', () => {
    let open = openTopic([], '01-http');
    open = openTopic(open, '02-nestjs');
    open = openTopic(open, '01-rest');
    expect(open).toEqual(['02-nestjs', '01-rest']);
    expect(currentTopic(open)).toBe('01-rest');
    expect(openTopicOfPart(open, '01')).toBe('01-rest');
    expect(openTopicOfPart(open, '03')).toBeUndefined();
  });

  it('reabrir o mesmo tópico só o move para o fim', () => {
    const open = openTopic(['01-http', '02-nestjs'], '01-http');
    expect(open).toEqual(['02-nestjs', '01-http']);
  });

  it('fechar o atual faz o anterior virar o atual', () => {
    const open = closeTopic(['01-http', '02-nestjs'], '02-nestjs');
    expect(currentTopic(open)).toBe('01-http');
    expect(currentTopic(closeTopic(open, '01-http'))).toBeNull();
  });
});
