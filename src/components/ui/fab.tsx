/// Material Design Floating Action Button
/// Overview: https://m3.material.io/components/floating-action-button/overview
/// Specs: https://m3.material.io/components/floating-action-button/specs
/// Guidelines: https://m3.material.io/components/floating-action-button/guidelines
/// Accessibility: https://m3.material.io/components/floating-action-button/accessibility

import React, { useCallback, useEffect, useMemo } from 'react';
import { type StyleProp, type ViewStyle } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles';

import { LabelTooltip } from '@/components/custom/label-tooltip';
import { Pressable, type PressableProps, type TapEvent } from '@/components/custom/pressable';
import { StateLayer } from '@/components/custom/state-layer';
import { type ShapeSpec, type ShapeToken, Surface, type SurfaceInteractions } from '@/components/custom/surface';
import type { IconProps } from '@/components/ui/icon';
import { useControllableState } from '@/hooks/use-controllable-state';
import type { ElevationLevel } from '@/theme/elevation';
import type { Scheme } from '@/theme/scheme';
import { childGuard, warnUnexpectedChild } from '@/utilities/children';
import { ContentAmbient } from '@/utilities/content';
import { firstDefined } from '@/utilities/create-ambient';
import { useDefaults } from '@/utilities/defaults';
import { SelectionAmbient } from '@/utilities/selection';

// =============================================================================
// Types & Constants
// =============================================================================

/**
 * M3 FAB sizes:
 * - `'small'`   — 40×40dp (**deprecated**: use a larger size per M3 Expressive guidance)
 * - `'regular'` — 56×56dp (the standard "FAB" in Expressive nomenclature)
 * - `'medium'` — 80×80dp (recommended for most situations)
 * - `'large'`  — 96×96dp
 */
type FABSize =

    /** @deprecated M3 Expressive: "Not recommended — use a larger size." */
    'small' | 'regular' | 'medium' | 'large';

/**
 * M3 FAB color styles. Each determines the container, icon, and state layer colors.
 *
 * Container variants (`*Container`) use a tonal container with its `on*` content color.
 * Non-container variants use the role color directly (higher contrast, bolder presence).
 *
 * | Color              | Container               | Icon                    | State Layer            |
 * |--------------------|-------------------------|-------------------------|------------------------|
 * | primaryContainer   | primaryContainer        | onPrimaryContainer      | onPrimaryContainer     |
 * | secondaryContainer | secondaryContainer      | onSecondaryContainer    | onSecondaryContainer   |
 * | tertiaryContainer  | tertiaryContainer       | onTertiaryContainer     | onTertiaryContainer    |
 * | primary            | primary                 | onPrimary               | onPrimary              |
 * | secondary          | secondary               | onSecondary             | onSecondary            |
 * | tertiary           | tertiary                | onTertiary              | onTertiary             |
 * | surface            | surfaceContainerHigh    | primary                 | primary                |
 */
type FABColorStyle =

    | 'primaryContainer'
    | 'secondaryContainer'
    | 'tertiaryContainer'
    | 'primary'
    | 'secondary'
    | 'tertiary'
    /** @deprecated M3 Expressive: "No longer recommended." Use a container variant instead. */
    | 'surface';

/** Icon dp size per FAB size (M3 spec: small 24dp, regular 24dp, medium 28dp, large 36dp). */
const FAB_ICON_SIZE: Record<FABSize, number> = { small: 24, regular: 24, medium: 28, large: 36 };

/**
 * State layer color per color style. An enabled FAB's icon takes the same color.
 * M3 general rule: "make sure the state layer color is the same as the icon color."
 *
 * For container styles (`primaryContainer`, etc.), published tokens confirm this:
 * `md.comp.fab.primary-container.hovered.state-layer.color = on-primary-container`.
 *
 * For non-container Expressive styles (`primary`, `secondary`, `tertiary`), no tokens
 * are published. The spec prose says "state layer = primary" for the `primary` style,
 * which contradicts the general "state layer = icon color" rule (icon = `onPrimary`).
 * We follow the general rule (state layer = icon color = `onPrimary`) until Compose
 * or published tokens clarify the intended behavior.
 *
 * TODO: verify against Compose reference implementation when accessible.
 */
const FAB_STATE_LAYER_COLOR: Record<FABColorStyle, keyof Scheme> = {
  primaryContainer: 'onPrimaryContainer',
  secondaryContainer: 'onSecondaryContainer',
  tertiaryContainer: 'onTertiaryContainer',
  primary: 'onPrimary',
  secondary: 'onSecondary',
  tertiary: 'onTertiary',
  surface: 'primary',
};

/** Default hover elevation for FAB (M3 spec: level 3 → level 4 on hover). */
const FAB_HOVER_ELEVATIONS: SurfaceInteractions['elevations'] = { hover: 4 };

/**
 * M3 spec: `md.comp.fab.*.disabled.container.opacity` = 0.12 = `theme.state.disabledContainer`.
 * Pinned explicitly for resilience — matches `StateLayer`'s default but protects against drift.
 */
const FAB_DISABLED_CONTAINER_OPACITY = 0.12;

/**
 * Rest shape per size (M3 spec tokens):
 * - small   → `medium` (12dp) — `md.sys.shape.corner.medium` (baseline, deprecated)
 * - regular → `large` (16dp) — **unconfirmed**: no published `md.comp.fab.regular.container.shape`
 *   token exists. Inferred from the progression (medium=12dp deprecated → large=16dp → large-increased=20dp).
 * - medium  → `largeIncreased` (20dp) — `md.comp.fab.medium.container.shape = corner.large-increased`
 * - large   → `xlarge` (28dp) — `md.comp.fab.large.container.shape = corner.extra-large`
 */
function getFABRestShapeToken(size: FABSize): ShapeToken {
  if (size === 'small') return 'medium';
  if (size === 'large') return 'xlarge';
  if (size === 'regular') return 'large';
  return 'largeIncreased';
}

/**
 * Pressed shape morph target per size. Inferred from M3 shape morph spec videos:
 * - small → `small` (theme.shape.small = 8dp) — small is deprecated, minimal morph
 * - regular/medium → `medium` (theme.shape.medium = 12dp)
 * - large → `large` (theme.shape.large = 16dp)
 * Not grounded in published spec tokens — align when M3 publishes explicit FAB pressed shape tokens.
 */
function getFABPressedShapeToken(size: FABSize): ShapeToken {
  if (size === 'small') return 'small';
  return size === 'large' ? 'large' : 'medium';
}

// =============================================================================
// Props
// =============================================================================

/**
 * Base FAB props shared across all label configurations.
 * Consumers must provide at least one of `accessibilityLabel` or `tooltip`
 * so screen readers can describe the icon-only action — enforced at the type level.
 */
type FABBaseProps = Omit<PressableProps, 'disabled' | 'style' | 'children' | 'accessibilityLabel'> & {
  /** FAB content — should be a single `Icon`. Validated in DEV mode. */
  children: React.ReactNode;
  /**
   * Disables the FAB — prevents press events, dims content, removes elevation.
   *
   * **M3 guidance**: "If the action represented in the FAB is unavailable,
   * the FAB shouldn't appear." Prefer conditional rendering over `disabled`.
   * When omitted, a `Defaults` ambient above the FAB supplies it first.
   * @default false
   */
  disabled?: boolean;
  /**
   * FAB size. When omitted, a `Defaults` ambient above the FAB supplies it first.
   * It sets the size of an `Icon` inside too, unless that ambient names an `iconSize`.
   * @default 'medium'
   */
  size?: FABSize;
  /**
   * Container, icon and state layer colors. When omitted, a `Defaults` ambient above the FAB supplies it first.
   * @default 'primaryContainer'
   */
  colorStyle?: FABColorStyle;
  /**
   * Override the rest (unpressed) shape.
   * Accepts a shape token ('full', 'medium', etc.) or a per-corner object
   * (each corner a token or a raw number). When omitted, computed from size.
   */
  restShape?: ShapeSpec;
  /**
   * Per-interaction target shapes. Overrides the default press shape morph.
   * Pass `{}` to disable all interaction shape morphing.
   *
   * @example
   * ```tsx
   * // Disable shape morphing (e.g. inside a FAB menu)
   * <FAB interactionShapes={{}} />
   * ```
   */
  interactionShapes?: SurfaceInteractions['shapes'];
  /**
   * Elevation level (0–5). Accepts a static number or a `SharedValue<number>`
   * from `useSharedValue()` for animated transitions.
   * @default 3
   */
  elevation?: ElevationLevel | SharedValue<number>;
  /**
   * Enables toggle mode (M3 Expressive). When true, the FAB alternates
   * between 'selected' and 'unselected' states on each press.
   *
   * When disabled (default), `selected`, `defaultSelected`, and `onSelectedChange`
   * props are ignored.
   * @default false
   */
  toggle?: boolean;
  /**
   * Controlled selected state. Ignored unless `toggle={true}`.
   * When provided, the consumer owns the toggle state and must update it
   * via `onSelectedChange`. Omit to use uncontrolled mode with `defaultSelected`.
   */
  selected?: boolean;
  /**
   * Initial selected state for uncontrolled toggle FABs.
   * Ignored unless `toggle={true}` and `selected` is not provided.
   * @default false
   */
  defaultSelected?: boolean;
  /**
   * Called when the toggle state changes (on each press in toggle mode).
   * Ignored unless `toggle={true}`.
   */
  onSelectedChange?: (selected: boolean) => void;
  /**
   * Accessibility label used when the toggle FAB is in the 'selected' state.
   * Ignored unless `toggle={true}`. When omitted, `accessibilityLabel` is used for both states.
   */
  selectedAccessibilityLabel?: string;
  /**
   * Tooltip text used when the toggle FAB is in the 'selected' state.
   * Also used as fallback `selectedAccessibilityLabel` when none is provided.
   * Ignored unless `toggle={true}`. When omitted, `tooltip` is used for both states.
   */
  selectedTooltip?: string;
  /** Style applied to the root `Pressable` wrapper (controls outer positioning/margins). */
  style?: StyleProp<ViewStyle>;
  /** Style applied to the inner `Surface` (the visible FAB container). */
  containerStyle?: StyleProp<ViewStyle>;
};

/**
 * FAB props — at least one of `accessibilityLabel` or `tooltip` is required.
 * Icon-only FABs have no visible text label, so an explicit accessibility
 * label is mandatory for screen readers.
 */
type FABProps = FABBaseProps &
  (
    | {
        /** Describes the FAB action for screen readers (e.g. "Compose a new message"). */
        accessibilityLabel: string;
        /**
         * Shortcut for a plain tooltip: its text, shown on a long press, or on hover and keyboard focus on web.
         * Also used as fallback `accessibilityLabel` when none is explicitly provided.
         */
        tooltip?: string;
      }
    | {
        /** Describes the FAB action for screen readers (e.g. "Compose a new message"). */
        accessibilityLabel?: string;
        /**
         * Shortcut for a plain tooltip: its text, shown on a long press, or on hover and keyboard focus on web.
         * Also used as fallback `accessibilityLabel` when none is explicitly provided.
         *
         * **Required** when `accessibilityLabel` is not provided — ensures screen readers
         * can describe the icon-only action.
         */
        tooltip: string;
      }
  );

// =============================================================================
// FAB
// =============================================================================

/**
 * M3 Floating Action Button — icon-only primary screen action.
 *
 * Composable: place a bare `Icon` inside as the child. It takes its size and color from
 * the `Content` ambient the FAB publishes — no prop injection or `cloneElement`. For
 * labeled FABs, use `ExtendedFAB` instead.
 *
 * ## Layer stack
 *
 * ```
 * Pressable                    ← RNGH gesture tracking, interaction progress context
 *   └─ Surface           ← animated borderRadius + elevation shadow + focus ring
 *           ├─ StateLayer      ← press/hover/focus tint overlay + disabled container overlay
 *           └─ ContentAmbient  ← icon size, icon color, dimmed
 *               └─ Icon        ← Material Symbol icon
 * ```
 *
 * All interaction animations (shape morph, state layer opacity, elevation lift)
 * run entirely on the UI thread via Reanimated SharedValues. Zero React
 * re-renders occur during press/hover/focus interactions.
 *
 * ## Toggle mode
 *
 * Set `toggle` to enable selection toggling on press. Supports both controlled
 * (`selected` + `onSelectedChange`) and uncontrolled (`defaultSelected`) modes
 * via {@link useControllableState}. Toggle state currently drives icon glyph
 * swapping only — visual differentiation (container color/shape) is pending
 * M3 Expressive toggle FAB spec publication.
 *
 * The FAB resets the `Selection` ambient to its own state for its children, `{ selected }`
 * on a toggle and empty otherwise, which is how `<Icon selectedName="…">` swaps its glyph.
 *
 * ## Shape override
 *
 * The rest shape and interaction shapes are computed from `size` by default.
 * Override with `restShape` and `interactionShapes` for custom layouts
 * (e.g. FAB menu suppressing corner animation via `interactionShapes={{}}`).
 *
 * @example
 * ```tsx
 * // Basic FAB
 * <FAB accessibilityLabel="Compose" onPress={handleCompose}>
 *   <Icon name="edit" />
 * </FAB>
 *
 * // Toggle FAB (uncontrolled)
 * <FAB toggle tooltip="Bookmark">
 *   <Icon name="bookmark_add" selectedName="bookmark_added" />
 * </FAB>
 *
 * // Custom shape override (no press morph)
 * <FAB accessibilityLabel="Add" restShape="full" interactionShapes={{}}>
 *   <Icon name="add" />
 * </FAB>
 * ```
 */
const FAB = React.memo(function ({
  ref,
  size: sizeProp,
  colorStyle: colorStyleProp,
  restShape: restShapeProp,
  interactionShapes,
  elevation: elevationProp,
  toggle = false,
  selected: selectedProp,
  defaultSelected,
  onSelectedChange,
  tooltip,
  selectedAccessibilityLabel,
  selectedTooltip,
  style,
  containerStyle,
  children,
  disabled: disabledProp,
  accessibilityLabel,
  onPress,
  ...props
}: FABProps) {
  const defaults = useDefaults().fab;
  const size = firstDefined(sizeProp, defaults?.size, 'medium');
  const colorStyle = firstDefined(colorStyleProp, defaults?.colorStyle, 'primaryContainer');
  const disabled = firstDefined(disabledProp, defaults?.disabled, false);

  // Label enforcement — runs in all builds. The type union prevents most cases,
  // but casts or runtime refactors can bypass it. A missing label makes the FAB
  // invisible to screen readers, so we warn unconditionally.
  useEffect(() => {
    if (!accessibilityLabel && !tooltip) {
      console.warn(
        'FAB: Icon-only FABs must have an accessibilityLabel (or tooltip). ' +
          'Provide an accessibilityLabel prop describing the action (e.g. "Compose a new message").',
      );
    }
  }, [accessibilityLabel, tooltip]);

  // DEV warnings — fire once per relevant prop change, not every render.
  useEffect(() => {
    if (!__DEV__) return;
    if (disabled) {
      console.warn(
        'FAB: M3 spec recommends hiding the FAB instead of disabling it. ' +
          '"If the action represented in the FAB is unavailable, the FAB shouldn\'t appear." ' +
          'Use conditional rendering or `display: "none"` to hide the FAB when its action is unavailable.',
      );
    }
    if (!toggle && selectedProp !== undefined) {
      console.warn('FAB: "selected" prop has no effect without toggle={true}.');
    }
    if (!toggle && defaultSelected !== undefined) {
      console.warn('FAB: "defaultSelected" prop has no effect without toggle={true}.');
    }
    if (!toggle && onSelectedChange !== undefined) {
      console.warn('FAB: "onSelectedChange" prop has no effect without toggle={true}.');
    }
  }, [disabled, toggle, selectedProp, defaultSelected, onSelectedChange]);

  // Toggle state
  const [selected, setSelected] = useControllableState({
    value: toggle ? selectedProp : undefined,
    defaultValue: toggle ? (defaultSelected ?? false) : false,
    onChange: toggle ? onSelectedChange : undefined,
  });
  // TODO: add selection variant axis to container/icon styles when M3 publishes toggle FAB visual specs.

  styles.useVariants({ size, colorStyle, disabled });

  // DEV-only: validate child composition — FAB only accepts Icon children.
  if (__DEV__) {
    const childArray = React.Children.toArray(children);
    const isIcon = childGuard<IconProps>('Icon');
    for (const child of childArray) {
      if (React.isValidElement(child) && !isIcon(child)) {
        warnUnexpectedChild('FAB', child, ['Icon']);
      }
    }
  }

  const restShape: ShapeSpec = useMemo(() => restShapeProp ?? getFABRestShapeToken(size), [restShapeProp, size]);
  const shapes: SurfaceInteractions['shapes'] = useMemo(
    () => interactionShapes ?? { press: getFABPressedShapeToken(size) },
    [interactionShapes, size],
  );

  // Elevation: FAB rests at level 3, disabled drops to level 0 (no shadow).
  const elevationLevel = elevationProp ?? (disabled ? 0 : 3);
  // Hover lifts from level 3 → 4. Disabled FABs have no elevation interactions.
  const elevationInteractions = disabled ? undefined : FAB_HOVER_ELEVATIONS;

  const handlePress = useCallback(
    (e: TapEvent) => {
      if (toggle) setSelected((prev) => !prev);
      onPress?.(e);
    },
    [toggle, setSelected, onPress],
  );

  // What a bare `Icon` inside the FAB looks like. A disabled icon is dimmed `onSurface`.
  const content = {
    icon: {
      color: disabled ? ('onSurface' as const) : FAB_STATE_LAYER_COLOR[colorStyle],
      size: firstDefined(defaults?.iconSize, FAB_ICON_SIZE[size]),
    },
    dimmed: disabled,
  };

  // Accessibility: 'button' role + toggle state.
  // Web: aria-pressed is set via the spread below.
  // Native: accessibilityState.selected triggers idiomatic "selected/not selected"
  // announcements in VoiceOver/TalkBack. accessibilityValue.text is kept as a
  // supplementary hint for screen readers that announce it.
  const a11yState = useMemo(() => ({ disabled, selected: toggle ? selected : false }), [disabled, toggle, selected]);
  const a11yValue = useMemo(
    () => (toggle ? { text: selected ? 'selected' : 'not selected' } : undefined),
    [toggle, selected],
  );

  // Resolve accessibilityLabel: fall back to tooltip text.
  // In toggle mode, use selected-specific labels when available.
  const baseLabel = accessibilityLabel ?? tooltip;
  const selectedLabel = selectedAccessibilityLabel ?? selectedTooltip ?? baseLabel;
  const resolvedA11yLabel = toggle && selected ? selectedLabel : baseLabel;
  const resolvedTooltip = toggle && selected ? (selectedTooltip ?? tooltip) : tooltip;

  const button = (
    <Pressable
      ref={ref}
      style={[styles.root, style]}
      onPress={handlePress}
      disabled={disabled}
      speed="fast"
      accessibilityRole="button"
      accessibilityState={a11yState}
      accessibilityLabel={resolvedA11yLabel}
      accessibilityValue={a11yValue}
      {...(toggle && { 'aria-pressed': selected })}
      {...props}
    >
      <Surface
        shape={restShape}
        elevation={elevationLevel}
        interactions={{ shapes, elevations: elevationInteractions }}
        style={[styles.container, containerStyle]}
      >
        <StateLayer
          color={FAB_STATE_LAYER_COLOR[colorStyle]}
          disabled={disabled}
          disabledOpacity={FAB_DISABLED_CONTAINER_OPACITY}
        />
        <SelectionAmbient reset value={{ selected: toggle ? selected : undefined }}>
          <ContentAmbient reset value={content}>
            {children}
          </ContentAmbient>
        </SelectionAmbient>
      </Surface>
    </Pressable>
  );

  return <LabelTooltip tooltip={resolvedTooltip}>{button}</LabelTooltip>;
});

// =============================================================================
// Styles
// =============================================================================
// FAB uses a `colorStyle` variant axis because each color choice fully determines
// the container, content, and state-layer colors via scheme color roles.
//
// Color mapping (from M3 spec):
//   Color              | Container               | Icon                     | State layer
//   -------------------|--------------------------|--------------------------|-----------------------------
//   primaryContainer   | primaryContainer         | onPrimaryContainer       | onPrimaryContainer
//   secondaryContainer | secondaryContainer       | onSecondaryContainer     | onSecondaryContainer
//   tertiaryContainer  | tertiaryContainer        | onTertiaryContainer      | onTertiaryContainer
//   primary            | primary                  | onPrimary                | onPrimary
//   secondary          | secondary                | onSecondary              | onSecondary
//   tertiary           | tertiary                 | onTertiary               | onTertiary
//   surface (deprecated)| surfaceContainerHigh    | primary                  | primary
//
// Size mapping:
//   Size          | Dimensions | Icon  | Shape (token → dp)
//   --------------|------------|-------|---------------------------------
//   small (depr.) | 40×40      | 24dp  | theme.shape.medium (12dp)
//   regular       | 56×56      | 24dp  | theme.shape.large (16dp)
//   medium        | 80×80      | 28dp  | theme.shape.largeIncreased (20dp)
//   large         | 96×96      | 36dp  | theme.shape.xlarge (28dp)

const styles = StyleSheet.create((theme) => ({
  // Root style on the outer Pressable wrapper. Contains minWidth/minHeight per size
  // to guarantee the touch target matches the visual container even under clipping parents.
  // Elevation is handled by Surface — no shadow properties here.
  root: {
    variants: {
      size: {
        small: { minWidth: 40, minHeight: 40 },
        regular: { minWidth: 56, minHeight: 56 },
        medium: { minWidth: 80, minHeight: 80 },
        large: { minWidth: 96, minHeight: 96 },
      },
      colorStyle: {
        primaryContainer: {},
        secondaryContainer: {},
        tertiaryContainer: {},
        primary: {},
        secondary: {},
        tertiary: {},
        surface: {},
      },
      disabled: {
        true: {},
        false: {},
      },
    },
  },
  // The visible FAB container. Rendered inside Surface (which clips to
  // animated borderRadius). Fixed square dimensions per size — icon is centered
  // via flex alignment. Colors are colorStyle-driven via variants.
  container: {
    alignItems: 'center',
    justifyContent: 'center',

    variants: {
      size: {
        small: { width: 40, height: 40 },
        regular: { width: 56, height: 56 },
        medium: { width: 80, height: 80 },
        large: { width: 96, height: 96 },
      },
      colorStyle: {
        primaryContainer: { backgroundColor: theme.scheme.primaryContainer },
        secondaryContainer: { backgroundColor: theme.scheme.secondaryContainer },
        tertiaryContainer: { backgroundColor: theme.scheme.tertiaryContainer },
        primary: { backgroundColor: theme.scheme.primary },
        secondary: { backgroundColor: theme.scheme.secondary },
        tertiary: { backgroundColor: theme.scheme.tertiary },
        surface: { backgroundColor: theme.scheme.surfaceContainerHigh },
      },
      disabled: {
        true: {
          // Clear colorStyle-applied background so the StateLayer disabled overlay
          // (at FAB_DISABLED_CONTAINER_OPACITY) is the sole container fill.
          backgroundColor: undefined,
        },
        false: {},
      },
    },
  },
}));

// =============================================================================
// Exports
// =============================================================================

FAB.displayName = 'FAB';

export type {
  FABColorStyle,
  FABProps,
  ShapeSpec as FABShapeSpec,
  FABSize,
  SurfaceInteractions as FABSurfaceInteractions,
};
export { FAB };
