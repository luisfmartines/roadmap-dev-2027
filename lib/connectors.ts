/** Retângulo no formato de `getBoundingClientRect()` (só o que usamos). */
export type Box = {
  left: number;
  top: number;
  right: number;
  bottom: number;
};

export type TopicBox = {
  id: string;
  side: 'left' | 'right';
  /** Retângulo do CABEÇALHO do cartão, que não muda quando ele expande. */
  rect: Box;
};

export type ConnectorPath = { key: string; d: string };

/** Chave do caminho que liga o nó ao bloco de projeto. */
export const PROJECT_KEY = 'project';

/** Arredonda em 1 casa decimal, sem produzir "-0". */
function round(value: number): number {
  const rounded = Math.round(value * 10) / 10;
  return rounded === 0 ? 0 : rounded;
}

function point(x: number, y: number): string {
  return `${round(x)} ${round(y)}`;
}

/** Curva em "S" horizontal: as tangentes saem e chegam na horizontal. */
function horizontalCurve(x1: number, y1: number, x2: number, y2: number) {
  const xMid = (x1 + x2) / 2;
  return `M ${point(x1, y1)} C ${point(xMid, y1)} ${point(xMid, y2)} ${point(x2, y2)}`;
}

/** Curva em "S" vertical: as tangentes saem e chegam na vertical. */
function verticalCurve(x1: number, y1: number, x2: number, y2: number) {
  const yMid = (y1 + y2) / 2;
  return `M ${point(x1, y1)} C ${point(x1, yMid)} ${point(x2, yMid)} ${point(x2, y2)}`;
}

/**
 * Calcula os caminhos SVG que ligam o nó central aos tópicos e ao projeto.
 * Todas as coordenadas saem relativas ao canto superior esquerdo do container.
 *
 * Tópico à esquerda: da borda esquerda do nó até a borda direita do cabeçalho.
 * Tópico à direita: espelhado (borda direita do nó até a borda esquerda).
 * Projeto: da borda inferior do nó até a borda superior do bloco.
 */
export function computeConnectorPaths(
  container: Box,
  node: Box,
  topics: readonly TopicBox[],
  project: Box | null,
): ConnectorPath[] {
  const x = (value: number) => value - container.left;
  const y = (value: number) => value - container.top;

  const nodeCenterY = y((node.top + node.bottom) / 2);

  const paths: ConnectorPath[] = topics.map(({ id, side, rect }) => {
    const headerCenterY = y((rect.top + rect.bottom) / 2);
    const d =
      side === 'left'
        ? horizontalCurve(
            x(node.left),
            nodeCenterY,
            x(rect.right),
            headerCenterY,
          )
        : horizontalCurve(
            x(node.right),
            nodeCenterY,
            x(rect.left),
            headerCenterY,
          );
    return { key: id, d };
  });

  if (project) {
    paths.push({
      key: PROJECT_KEY,
      d: verticalCurve(
        x((node.left + node.right) / 2),
        y(node.bottom),
        x((project.left + project.right) / 2),
        y(project.top),
      ),
    });
  }

  return paths;
}
