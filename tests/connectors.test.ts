// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { computeConnectorPaths, PROJECT_KEY, type Box } from '@/lib/connectors';

function box(left: number, top: number, width: number, height: number): Box {
  return { left, top, right: left + width, bottom: top + height };
}

const origin = box(0, 0, 1200, 600);
// Nó de 200×40 centrado em x = 600; centro vertical em y = 220.
const node = box(500, 200, 200, 40);

describe('computeConnectorPaths', () => {
  it('liga a borda esquerda do nó à borda direita do cabeçalho à esquerda', () => {
    const [path] = computeConnectorPaths(
      origin,
      node,
      [{ id: 'a', side: 'left', rect: box(100, 80, 300, 40) }],
      null,
    );
    // xNo = 500, yNo = 220, xTopico = 400, yTopico = 100, xMeio = 450.
    expect(path).toEqual({
      key: 'a',
      d: 'M 500 220 C 450 220 450 100 400 100',
    });
  });

  it('espelha a curva para o tópico à direita', () => {
    const [path] = computeConnectorPaths(
      origin,
      node,
      [{ id: 'b', side: 'right', rect: box(800, 300, 300, 46) }],
      null,
    );
    // xNo = 700, xTopico = 800, xMeio = 750, yTopico = 323.
    expect(path).toEqual({
      key: 'b',
      d: 'M 700 220 C 750 220 750 323 800 323',
    });
  });

  it('vira reta quando o cabeçalho está na mesma altura do nó', () => {
    const [left, right] = computeConnectorPaths(
      origin,
      node,
      [
        { id: 'l', side: 'left', rect: box(100, 197, 300, 46) },
        { id: 'r', side: 'right', rect: box(800, 197, 300, 46) },
      ],
      null,
    );
    expect(left!.d).toBe('M 500 220 C 450 220 450 220 400 220');
    expect(right!.d).toBe('M 700 220 C 750 220 750 220 800 220');
  });

  it('usa coordenadas relativas ao container, com 1 casa decimal', () => {
    // Mesmo desenho do primeiro teste, deslocado na página.
    const offsetX = 37.37;
    const offsetY = 1234.56;
    const shift = (b: Box): Box => ({
      left: b.left + offsetX,
      top: b.top + offsetY,
      right: b.right + offsetX,
      bottom: b.bottom + offsetY,
    });
    const [path] = computeConnectorPaths(
      shift(origin),
      shift(node),
      [{ id: 'a', side: 'left', rect: shift(box(100, 80.33, 300, 40)) }],
      null,
    );
    // yTopico = 80.33 + 20 = 100.33 → 100.3
    expect(path!.d).toBe('M 500 220 C 450 220 450 100.3 400 100.3');
  });

  it('liga a borda inferior do nó à borda superior do projeto', () => {
    const paths = computeConnectorPaths(
      origin,
      node,
      [{ id: 'a', side: 'left', rect: box(100, 80, 300, 40) }],
      box(320, 400, 560, 60),
    );
    expect(paths.map((p) => p.key)).toEqual(['a', PROJECT_KEY]);
    // De (600, 240) a (600, 400); yMeio = 320.
    expect(paths[1]!.d).toBe('M 600 240 C 600 320 600 320 600 400');
  });

  it('omite o caminho do projeto quando ele não foi medido', () => {
    const paths = computeConnectorPaths(origin, node, [], null);
    expect(paths).toEqual([]);
  });
});
