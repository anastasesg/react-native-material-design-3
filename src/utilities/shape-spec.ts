import type { ElevationLevel } from '@/theme/elevation';
import type { Shape } from '@/theme/shape';

// =============================================================================
// Shape types
// =============================================================================

/** A key from `theme.shape` (e.g. `'full'`, `'medium'`, `'none'`). */
type ShapeToken = keyof Shape;

/**
 * A single corner value — either a theme token resolved at animation time,
 * or a raw pixel number used as-is.
 */
type ShapeCorner = ShapeToken | number;

/**
 * Per-corner shape specification using logical (RTL-aware) directions.
 *
 * Logical → physical mapping is handled in the worklet:
 * - LTR: `topStart` → `topLeft`, `topEnd` → `topRight`
 * - RTL: `topStart` → `topRight`, `topEnd` → `topLeft`
 */
type PerCornerShape = {
  topStart: ShapeCorner;
  topEnd: ShapeCorner;
  bottomStart: ShapeCorner;
  bottomEnd: ShapeCorner;
};

/**
 * Shape specification — either a uniform token applied to all four corners,
 * or a per-corner object for asymmetric shapes (e.g., SplitButton segments).
 *
 * @example
 * ```tsx
 * // Uniform — all corners get the same radius
 * shape="full"        // pill (9999px, capped at height/2)
 * shape="medium"      // 12px corners
 *
 * // Asymmetric — per-corner control, each corner a token or a raw pixel number
 * shape={{ topStart: 'xlarge', topEnd: 'xlarge', bottomStart: 'small', bottomEnd: 16 }}
 * ```
 */
type ShapeSpec = ShapeToken | PerCornerShape;

// =============================================================================
// Interaction types
// =============================================================================

/**
 * Target shapes for each interaction state.
 * During interaction, corners interpolate from rest toward the target
 * proportionally to the spatial progress (overshoot-allowed springs).
 */
type InteractionShapes = {
  press?: ShapeSpec;
  hover?: ShapeSpec;
  focus?: ShapeSpec;
  drag?: ShapeSpec;
};

/**
 * Target elevation levels for each interaction state.
 * During interaction, elevation interpolates from rest toward the target
 * proportionally to the effects progress (clamped springs, no overshoot).
 */
type InteractionElevations = {
  press?: ElevationLevel;
  hover?: ElevationLevel;
  focus?: ElevationLevel;
  drag?: ElevationLevel;
};

/**
 * Grouped interaction targets for shape morphing and elevation changes.
 *
 * Both shape and elevation blending follow M3 priority order
 * (hover → focus → press → drag), with higher-priority interactions
 * layering on top additively.
 *
 * @example
 * ```tsx
 * // Shape morph on press, elevation lift on hover
 * interactions={{
 *   shapes: { press: 'small' },
 *   elevations: { hover: 4 },
 * }}
 *
 * // Shape-only (no elevation changes)
 * interactions={{ shapes: { press: 'medium', hover: 'large' } }}
 *
 * // Elevation-only (no shape changes)
 * interactions={{ elevations: { hover: 2, press: 1 } }}
 * ```
 */
type SurfaceInteractions = {
  /** Target shapes per interaction state (uses spatial / overshoot springs). */
  shapes?: InteractionShapes;
  /** Target elevations per interaction state (uses effects / clamped springs). */
  elevations?: InteractionElevations;
};

// =============================================================================
// Helpers
// =============================================================================

/**
 * Expands a `ShapeSpec` into a per-corner object.
 * Token strings become uniform on all four corners.
 *
 * Exported for components that need to pre-expand shapes before passing
 * to SharedValues (e.g., ButtonGroup's per-segment corner computation).
 */
function normalizeShape(shape: ShapeSpec): PerCornerShape {
  if (typeof shape === 'string') {
    return { topStart: shape, topEnd: shape, bottomStart: shape, bottomEnd: shape };
  }
  return shape;
}

// =============================================================================
// Exports
// =============================================================================

export type {
  InteractionElevations,
  InteractionShapes,
  PerCornerShape,
  ShapeCorner,
  ShapeSpec,
  ShapeToken,
  SurfaceInteractions,
};
export { normalizeShape };
