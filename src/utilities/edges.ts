import {
  normalizeShape,
  type ShapeCorner,
  type ShapeSpec,
  type SurfaceInteractions,
} from '@/components/custom/surface';
import { useHostFrame } from '@/utilities/host-frame';

/**
 * The states a corner can differ in. `rest` is the shape at no interaction and no selection, `selected`
 * is the rest shape of a toggle in its selected state, and the other three are interaction targets.
 */
type SeamState = 'rest' | 'selected' | 'press' | 'hover' | 'focus';

/**
 * Which sides of a component touch a sibling, and the corners the group wants per state.
 *
 * Sides are logical (`start`, `end`), so RTL works without any component knowing the direction. A
 * component never reads who provided this: a split button half, a connected button group item and a
 * consumer's own container all provide the same thing.
 */
type Edges = {
  /**
   * The direction the siblings are laid out in. On `'vertical'`, `seam.start` is the top side and `seam.end`
   * the bottom side. Left out, it is `'horizontal'`, and the sides are the logical start and end.
   */
  axis?: 'horizontal' | 'vertical';
  /** The sides that touch a sibling. Absent or both `false` means the component stands alone. */
  seam?: { start?: boolean; end?: boolean };
  /** The corner on a seam side per state. A state left out keeps the component's own corner. */
  inner?: Partial<Record<SeamState, ShapeCorner>>;
  /**
   * The corner on a side that does not touch a sibling, per state. A state left out keeps the component's
   * own corner. It applies even when there is no seam, so a group of one can still set its outside.
   */
  outer?: Partial<Record<SeamState, ShapeCorner>>;
};

const EMPTY_EDGES: Partial<Edges> = Object.freeze({});

/**
 * The edges the group gave the component below, from the `edges` field of its `HostFrame`. A component
 * that reads it publishes a frame of its own for its children without `edges`, because a button's seam is not
 * its label's.
 */
function useEdges(): Partial<Edges> {
  return useHostFrame().edges ?? EMPTY_EDGES;
}

/**
 * Replaces the corners the group sets for `state`: seam sides take `inner`, the other sides take `outer`.
 *
 * Pure. Returns `shape` itself, not a copy, when the group sets no corner for the state, so a standalone
 * component keeps the same object identity. The caller memoizes the result, because `Surface` keys its
 * shape effects on object identity.
 */
function applySeam(shape: ShapeSpec, edges: Edges, state: SeamState): ShapeSpec {
  const inner = edges.inner?.[state];
  const outer = edges.outer?.[state];
  const start = edges.seam?.start ? inner : outer;
  const end = edges.seam?.end ? inner : outer;
  if (start === undefined && end === undefined) return shape;
  const corners = normalizeShape(shape);
  if (edges.axis === 'vertical') {
    return {
      topStart: start ?? corners.topStart,
      topEnd: start ?? corners.topEnd,
      bottomStart: end ?? corners.bottomStart,
      bottomEnd: end ?? corners.bottomEnd,
    };
  }
  return {
    topStart: start ?? corners.topStart,
    bottomStart: start ?? corners.bottomStart,
    topEnd: end ?? corners.topEnd,
    bottomEnd: end ?? corners.bottomEnd,
  };
}

/**
 * Builds the `Surface` interaction shapes for a component beside a seam.
 *
 * `press` is the component's own press shape with the group's corners applied. `hover` and `focus` exist
 * only when `edges.inner` or `edges.outer` names them. They start from the rest shape the component shows
 * (`rest` with the group's corners for `state` applied), so a corner the group set at rest and left out of
 * `hover` stays where it is instead of morphing back to the component's own. `state` is `'selected'` for a
 * selected toggle and `'rest'` otherwise. With no corners set the result is `{ press }`, exactly what a
 * standalone component passes. Memoize it.
 */
function seamInteractions(
  rest: ShapeSpec,
  press: ShapeSpec | undefined,
  edges: Edges,
  state: SeamState = 'rest',
): NonNullable<SurfaceInteractions['shapes']> {
  const shapes: NonNullable<SurfaceInteractions['shapes']> = {};
  if (press !== undefined) shapes.press = applySeam(press, edges, 'press');
  const resting = applySeam(rest, edges, state);
  if (edges.inner?.hover !== undefined || edges.outer?.hover !== undefined) {
    shapes.hover = applySeam(resting, edges, 'hover');
  }
  if (edges.inner?.focus !== undefined || edges.outer?.focus !== undefined) {
    shapes.focus = applySeam(resting, edges, 'focus');
  }
  return shapes;
}

export type { Edges, SeamState };
export { applySeam, seamInteractions, useEdges };
