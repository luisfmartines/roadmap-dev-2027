/** Fração da altura do painel a partir da qual soltar fecha. */
const DISMISS_RATIO = 0.25;
/** Gesto rápido para baixo (px/ms) também fecha, depois de `MIN_FLICK_PX`. */
const FLICK_VELOCITY = 0.5;
const MIN_FLICK_PX = 16;

/** Quanto o painel desce: acompanha o dedo só para baixo. */
export function dragOffset(startY: number, currentY: number): number {
  return Math.max(0, currentY - startY);
}

/** Ao soltar: fecha (true) ou volta à posição aberta (false). */
export function shouldDismiss({
  offset,
  height,
  velocity,
}: {
  offset: number;
  height: number;
  velocity: number;
}): boolean {
  return (
    offset > height * DISMISS_RATIO ||
    (offset >= MIN_FLICK_PX && velocity > FLICK_VELOCITY)
  );
}
