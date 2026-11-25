/// Material Design Toolbars
/// Overview: https://m3.material.io/components/toolbars/overview
/// Specs: https://m3.material.io/components/toolbars/specs
/// Guidelines: https://m3.material.io/components/toolbars/guidelines
/// Accessibility: https://m3.material.io/components/toolbars/accessibility

import { useMemo } from 'react';
import { View, type ViewProps } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { type ShapeSpec, Surface } from '@/components/custom/surface';
import type { ElevationLevel } from '@/theme/elevation';
import { createComponentContext } from '@/utilities/create-component-context';
import { type ComponentDefaults, Defaults } from '@/utilities/defaults';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** Toolbar variant. `'docked'` replaces the discouraged bottom app bar, `'floating'` is the pill over the content (**M3 Expressive**). */
type ToolbarVariant = 'docked' | 'floating';

/** Container color. `'vibrant'` is the emphasized set (**M3 Expressive**). */
type ToolbarColorStyle = 'standard' | 'vibrant';

/** Direction of a floating toolbar. A docked toolbar is always horizontal. */
type ToolbarLayout = 'horizontal' | 'vertical';

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

/** State passed from `Toolbar` to its sub-components via context. */
type ToolbarCtx = {
  variant: ToolbarVariant;
  colorStyle: ToolbarColorStyle;
  /** The layout in effect: always `'horizontal'` for a docked toolbar. */
  layout: ToolbarLayout;
  elevated: boolean;
};

const [ToolbarProvider, useToolbar] = createComponentContext<ToolbarCtx>('Toolbar');

// ---------------------------------------------------------------------------
// Constants and helpers
// ---------------------------------------------------------------------------

/** md.comp.toolbar.docked.container.height = 64dp */
const DOCKED_HEIGHT = 64;

/** md.comp.toolbar.docked.container.leading-space and trailing-space = md.sys.measurement.space200 = 16dp */
const DOCKED_EDGE_SPACE = 16;

/** md.comp.toolbar.docked.container.min-spacing = 4dp */
const DOCKED_MIN_SPACING = 4;

/** md.comp.toolbar.floating.horizontal.container.height = 64dp */
const FLOATING_HORIZONTAL_HEIGHT = 64;

/** md.comp.toolbar.floating.vertical.container.width = 64dp */
const FLOATING_VERTICAL_WIDTH = 64;

/** md.comp.toolbar.floating.container.leading-space and trailing-space = md.sys.measurement.space100 = 8dp */
const FLOATING_EDGE_SPACE = 8;

/** md.comp.toolbar.floating.container.between-space = md.sys.measurement.space50 = 4dp */
const FLOATING_BETWEEN_SPACE = 4;

/** Space between a floating toolbar and its FAB. The spec draws 8dp (floating.fab.between-space is not a published token). */
const FLOATING_FAB_SPACE = 8;

/** md.comp.toolbar.floating.container.elevation = md.sys.elevation.level3 */
const FLOATING_ELEVATION: ElevationLevel = 3;

/**
 * Corner of a vertical floating toolbar: half the 64dp width. `Surface` caps `'full'` at half the container
 * height, which for a pill taller than it is wide leaves the corner to the platform's own clamping.
 */
const FLOATING_VERTICAL_RADIUS = FLOATING_VERTICAL_WIDTH / 2;
const FLOATING_VERTICAL_SHAPE: ShapeSpec = {
  topStart: FLOATING_VERTICAL_RADIUS,
  topEnd: FLOATING_VERTICAL_RADIUS,
  bottomStart: FLOATING_VERTICAL_RADIUS,
  bottomEnd: FLOATING_VERTICAL_RADIUS,
};

/**
 * The icon buttons a toolbar places are standard: M3 draws them as bare icons on the container, and a filled or
 * tonal one marks the single emphasized action. `ToolbarContainer` sets it, not the root, so a button the
 * consumer puts elsewhere keeps its look. A prop on the button still wins.
 */
const ICON_BUTTON_DEFAULTS: Partial<ComponentDefaults> = { iconButton: { variant: 'standard' } };

/** md.comp.toolbar.floating.fab.container.height and width = 56dp, which is the `'regular'` FAB (`'small'` is 40dp). */
const FAB_DEFAULTS: Partial<ComponentDefaults> = { fab: { size: 'regular' } };

/** md.comp.toolbar.docked.container.shape = corner.none, floating.container.shape = corner.full. */
function getContainerShape(variant: ToolbarVariant, layout: ToolbarLayout): ShapeSpec {
  if (variant === 'docked') return 'none';
  return layout === 'vertical' ? FLOATING_VERTICAL_SHAPE : 'full';
}

// ---------------------------------------------------------------------------
// Toolbar (root)
// ---------------------------------------------------------------------------

type ToolbarProps = ViewProps & {
  /**
   * Toolbar variant. Docked fills the width and sits along the bottom of the window, floating hovers over the
   * content and can sit beside a FAB.
   * @default 'docked'
   */
  variant?: ToolbarVariant;

  /**
   * Container color: `'standard'` is `surface-container`, `'vibrant'` is `primary-container`. The spec publishes
   * no docked vibrant token, so a docked toolbar takes the floating one.
   * @default 'standard'
   */
  colorStyle?: ToolbarColorStyle;

  /**
   * Direction of a floating toolbar. A docked toolbar is always horizontal and warns in `__DEV__` when this is
   * set to `'vertical'`.
   * @default 'horizontal'
   */
  layout?: ToolbarLayout;

  /**
   * Whether a floating toolbar casts its level 3 shadow. The spec allows taking it away when the content behind
   * is visually distinct. A docked toolbar has no elevation, so this does nothing there.
   * @default true
   */
  elevated?: boolean;
};

/**
 * The layout root of a toolbar. Build it from `ToolbarContainer` (the bar that holds the actions) and, for a
 * floating toolbar, `ToolbarFab` (the slot for a FAB beside it). The root lays them out: a docked toolbar fills
 * the width, a floating one is centered and puts the FAB 8dp after the container, below it when vertical.
 *
 * ```
 * Toolbar                  ← layout and context (variant, colorStyle, layout, elevated)
 *   ├─ ToolbarContainer    ← Surface (shape, elevation, color) → View (toolbar role, row or column)
 *   │    └─ actions        ← IconButton, Button, TextField, … with `Defaults` set for them
 *   └─ ToolbarFab          ← optional, floating only
 * ```
 *
 * The toolbar has no interactions of its own. Position (the margin from the window edge, the bottom of the
 * window for a docked toolbar) and scroll behavior belong to the consumer.
 *
 * @example
 * ```tsx
 * <Toolbar variant="floating" colorStyle="vibrant">
 *   <ToolbarContainer>
 *     <IconButton accessibilityLabel="Bold"><IconButtonIcon name="format_bold" /></IconButton>
 *   </ToolbarContainer>
 *   <ToolbarFab>
 *     <FAB accessibilityLabel="Add"><FABIcon name="add" /></FAB>
 *   </ToolbarFab>
 * </Toolbar>
 * ```
 */
function Toolbar({
  variant = 'docked',
  colorStyle = 'standard',
  layout: layoutProp = 'horizontal',
  elevated = true,
  style,
  ...props
}: ToolbarProps) {
  if (__DEV__ && variant === 'docked' && layoutProp === 'vertical') {
    console.warn('Toolbar: a docked toolbar is always horizontal, so layout="vertical" is ignored.');
  }
  const layout: ToolbarLayout = variant === 'floating' ? layoutProp : 'horizontal';

  styles.useVariants({ variant, layout });

  const ctx = useMemo<ToolbarCtx>(
    () => ({ variant, colorStyle, layout, elevated }),
    [variant, colorStyle, layout, elevated],
  );

  return (
    <ToolbarProvider value={ctx}>
      <View style={[styles.root, style]} {...props} />
    </ToolbarProvider>
  );
}

// ---------------------------------------------------------------------------
// ToolbarContainer
// ---------------------------------------------------------------------------

type ToolbarContainerProps = ViewProps;

/**
 * The bar that holds the actions. A static `Surface`: it draws the shape, color and shadow and has no `Pressable`
 * above it, because every interaction happens in the elements inside. The `View` inside has the `toolbar`
 * accessibility role and lays the actions out, so a `style` on it changes alignment or spacing (a docked toolbar
 * distributes its actions evenly by default, and a `justifyContent` here aligns them to a side instead).
 *
 * It sets `Defaults.iconButton` to the standard variant for the icon buttons it holds. A button's own prop wins.
 */
function ToolbarContainer({ style, ...props }: ToolbarContainerProps) {
  const { variant, colorStyle, layout, elevated } = useToolbar();
  styles.useVariants({ variant, colorStyle, layout });

  return (
    <Surface
      shape={getContainerShape(variant, layout)}
      elevation={variant === 'floating' && elevated ? FLOATING_ELEVATION : 0}
      // A static container: nothing here is focusable, the actions inside draw their own rings.
      focus={false}
      style={styles.container}
    >
      <Defaults value={ICON_BUTTON_DEFAULTS}>
        <View accessibilityRole="toolbar" style={[styles.row, style]} {...props} />
      </Defaults>
    </Surface>
  );
}

// ---------------------------------------------------------------------------
// ToolbarFab
// ---------------------------------------------------------------------------

type ToolbarFabProps = ViewProps;

/**
 * The slot for a `FAB` beside a floating toolbar. It sets `Defaults.fab` to the regular size (56dp), which a
 * `size` prop on the FAB still overrides. Use a FAB to carry the single most important action, and do not also
 * emphasize an action inside the container. It warns in `__DEV__` inside a docked toolbar, which holds its
 * primary action as a filled icon button instead.
 */
function ToolbarFab({ style, ...props }: ToolbarFabProps) {
  const { variant } = useToolbar();
  if (__DEV__ && variant !== 'floating') {
    console.warn('ToolbarFab: a FAB pairs with a floating toolbar, and this toolbar is docked.');
  }

  return (
    <Defaults value={FAB_DEFAULTS}>
      <View style={style} {...props} />
    </Defaults>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create((theme) => ({
  // The wrapper: full width when docked, otherwise a centered row or column of container and FAB.
  root: {
    variants: {
      variant: {
        docked: { width: '100%' },
        floating: { alignSelf: 'center', alignItems: 'center', gap: FLOATING_FAB_SPACE },
      },
      layout: {
        horizontal: {},
        vertical: {},
      },
    },
    compoundVariants: [
      { variant: 'floating', layout: 'horizontal', styles: { flexDirection: 'row' } },
      { variant: 'floating', layout: 'vertical', styles: { flexDirection: 'column' } },
    ],
  },

  // Applied to the Surface: size, color and the padding at the ends. The Surface owns the corners and the shadow.
  container: {
    variants: {
      variant: {
        docked: {
          height: DOCKED_HEIGHT,
          paddingStart: DOCKED_EDGE_SPACE,
          paddingEnd: DOCKED_EDGE_SPACE,
        },
        floating: {},
      },
      // md.comp.toolbar.docked.container.color, floating.standard.container.color and floating.vibrant.container.color
      colorStyle: {
        standard: { backgroundColor: theme.scheme.surfaceContainer },
        vibrant: { backgroundColor: theme.scheme.primaryContainer },
      },
      layout: {
        horizontal: {},
        vertical: {},
      },
    },
    compoundVariants: [
      {
        variant: 'floating',
        layout: 'horizontal',
        styles: {
          height: FLOATING_HORIZONTAL_HEIGHT,
          paddingStart: FLOATING_EDGE_SPACE,
          paddingEnd: FLOATING_EDGE_SPACE,
        },
      },
      {
        variant: 'floating',
        layout: 'vertical',
        styles: {
          width: FLOATING_VERTICAL_WIDTH,
          paddingTop: FLOATING_EDGE_SPACE,
          paddingBottom: FLOATING_EDGE_SPACE,
        },
      },
    ],
  },

  // The actions' row or column, inside the Surface. It grows to fill it, so a docked row centers its actions
  // across the full 64dp and a consumer's `justifyContent` has the whole width to align in.
  row: {
    flexGrow: 1,
    alignItems: 'center',

    variants: {
      variant: {
        // Even distribution with the spec's 4dp minimum as a gap. The 32dp maximum (docked.container.max-spacing)
        // is not enforced: a consumer `justifyContent` on the container aligns the actions to a side instead.
        docked: { flexDirection: 'row', justifyContent: 'space-evenly', gap: DOCKED_MIN_SPACING },
        floating: { justifyContent: 'center', gap: FLOATING_BETWEEN_SPACE },
      },
      layout: {
        horizontal: {},
        vertical: {},
      },
    },
    compoundVariants: [
      { variant: 'floating', layout: 'horizontal', styles: { flexDirection: 'row' } },
      { variant: 'floating', layout: 'vertical', styles: { flexDirection: 'column' } },
    ],
  },
}));

Toolbar.displayName = 'Toolbar';
ToolbarContainer.displayName = 'ToolbarContainer';
ToolbarFab.displayName = 'ToolbarFab';

export type { ToolbarColorStyle, ToolbarContainerProps, ToolbarFabProps, ToolbarLayout, ToolbarProps, ToolbarVariant };
export { Toolbar, ToolbarContainer, ToolbarFab, useToolbar };
