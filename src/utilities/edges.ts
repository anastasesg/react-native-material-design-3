import {
  normalizeShape,
  type ShapeCorner,
  type ShapeSpec,
  type SurfaceInteractions,
} from '@/components/custom/surface';
import { createAmbient } from '@/utilities/create-ambient';

/** The interaction states an inner corner can differ in. `rest` is the shape at no interaction. */
type SeamState = 'rest' | 'press' | 'hover' | 'focus';

/**
 * Which sides of a component touch a sibling, and the corner on those sides per state.
 *
 * Sides are logical (`start`, `end`), so RTL works without any component knowing the direction. A
 * component never reads who provided this: a split button half, a connected button group item and a
 * consumer's own container all provide the same thing.
 */
type Edges = {
  /** The sides that touch a sibling. Absent or both `false` means the component stands alone. */
  seam?: { start?: boolean; end?: boolean };
  /** The corner on a seam side per state. A state left out keeps the component's own corner. */
  inner?: Partial<Record<SeamState, ShapeCorner>>;
};

/**
 * Edges of the component below. A component that reads it must also reset it for its own children
 * (`<EdgesAmbient reset value={{}}>`), because a button's seam is not its label's.
 */
const [EdgesAmbient, useEdges] = createAmbient<Edges>('Edges');

/**
 * Replaces the corners on the seam sides with the inner corner for `state`.
 *
 * Pure. Returns `shape` itself, not a copy, when there is no seam or no inner corner for the state, so
 * a standalone component keeps the same object identity. The caller memoizes the result, because
 * `Surface` keys its shape effects on object identity.
 */
function applySeam(shape: ShapeSpec, edges: Edges, state: SeamState): ShapeSpec {
  const inner = edges.inner?.[state];
  const seam = edges.seam;
  if (!seam || inner === undefined || (!seam.start && !seam.end)) return shape;
  const corners = normalizeShape(shape);
  return {
    topStart: seam.start ? inner : corners.topStart,
    bottomStart: seam.start ? inner : corners.bottomStart,
    topEnd: seam.end ? inner : corners.topEnd,
    bottomEnd: seam.end ? inner : corners.bottomEnd,
  };
}

/**
 * Builds the `Surface` interaction shapes for a component beside a seam.
 *
 * `press` is the component's own press shape with the seam applied. `hover` and `focus` exist only when
 * `edges.inner` names them, and morph from `rest`, the component's shape before the seam. With no seam
 * the result is `{ press }`, exactly what a standalone component passes. Memoize it.
 */
function seamInteractions(
  rest: ShapeSpec,
  press: ShapeSpec | undefined,
  edges: Edges,
): NonNullable<SurfaceInteractions['shapes']> {
  const shapes: NonNullable<SurfaceInteractions['shapes']> = {};
  if (press !== undefined) shapes.press = applySeam(press, edges, 'press');
  if (edges.inner?.hover !== undefined) shapes.hover = applySeam(rest, edges, 'hover');
  if (edges.inner?.focus !== undefined) shapes.focus = applySeam(rest, edges, 'focus');
  return shapes;
}

export type { Edges, SeamState };
export { applySeam, EdgesAmbient, seamInteractions, useEdges };
