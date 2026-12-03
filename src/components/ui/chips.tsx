/// Material Design Chips
/// Overview: https://m3.material.io/components/chips/overview
/// Specs: https://m3.material.io/components/chips/specs
/// Guidelines: https://m3.material.io/components/chips/guidelines
/// Accessibility: https://m3.material.io/components/chips/accessibility

import React, { useMemo } from 'react';
import {
  Image,
  type ImageProps,
  type ImageStyle,
  Platform,
  type StyleProp,
  type TextStyle,
  View,
  type ViewStyle,
} from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Pressable, type PressableProps, type TapEvent } from '@/components/custom/pressable';
import { StateLayer } from '@/components/custom/state-layer';
import { Surface, type SurfaceInteractions } from '@/components/custom/surface';
import type { Scheme } from '@/theme/scheme';
import { childGuard } from '@/utilities/children';
import type { Content } from '@/utilities/content';
import { firstDefined } from '@/utilities/create-ambient';
import { createComponentContext, createOptionalComponentContext } from '@/utilities/create-component-context';
import { Defaults, useDefaults } from '@/utilities/defaults';
import { EMPTY_FRAME, HostFrame } from '@/utilities/host-frame';
import {
  type SelectionGroup,
  type SelectionGroupInput,
  type SelectionMode,
  useSelectionGroup,
  useSelectionItem,
  useToggleState,
} from '@/utilities/selection';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/**
 * Chip type, as the M3 spec names them.
 * - `'assist'`: a smart or automated action, like a button.
 * - `'filter'`: refines content, selectable, shows a checkmark when selected.
 * - `'input'`: a piece of user input, selectable.
 * - `'suggestion'`: a dynamically generated suggestion, like a button.
 */
type ChipType = 'assist' | 'filter' | 'input' | 'suggestion';

/** Chip container style: `'flat'` has an outline, `'elevated'` a raised container for busy backgrounds. */
type ChipElevation = 'flat' | 'elevated';

// ---------------------------------------------------------------------------
// Internal context — shared between Chip and its parts
// ---------------------------------------------------------------------------

/** State passed from Chip to its sub-components via context. */
type ChipCtx = {
  type: ChipType;
  elevation: ChipElevation;
  selected: boolean;
  disabled: boolean;
};

const [ChipProvider, useChip] = createComponentContext<ChipCtx>('Chip');

/** What a ChipGroup tells the chips inside it. */
type ChipGroupCtx = {
  selection: SelectionGroup | null;
  selectionMode: SelectionMode | undefined;
};

// Optional: a Chip also works on its own.
const [ChipGroupProvider, useChipGroup] = createOptionalComponentContext<ChipGroupCtx>('ChipGroup');

// ---------------------------------------------------------------------------
// Constants and helpers
// ---------------------------------------------------------------------------

/** md.comp.*-chip.container.height */
const CHIP_HEIGHT = 32;
/** md.comp.*-chip.with-icon.icon.size and the trailing icon size. */
const CHIP_ICON_SIZE = 18;
/** md.comp.input-chip.with-avatar.avatar.size */
const CHIP_AVATAR_SIZE = 24;
/** The spec's "padding between elements" and the label's share of the 16dp edge padding. */
const CHIP_ELEMENT_GAP = 8;
/** The label's margins, which every `Text` inside a chip takes. */
const CHIP_LABEL_LAYOUT: TextStyle = { marginHorizontal: CHIP_ELEMENT_GAP };
/** md.comp.*-chip.flat.unselected.outline.width. The border is always drawn, transparent when there is no outline, so selecting never moves the content. */
const CHIP_OUTLINE_WIDTH = 1;
/**
 * The container's own horizontal padding. The spec's 8dp icon padding and 16dp label padding are measured
 * from the container edge, so the outline comes off: 7 + 1 outline = 8, and the label's 8dp margin makes 16.
 * The icon and the label carry their own margins, so no part needs to know its siblings.
 */
const CHIP_PADDING_HORIZONTAL = 8 - CHIP_OUTLINE_WIDTH;
/** 32dp container + 8dp each side = the 48dp minimum touch target. */
const CHIP_HIT_SLOP = { top: 8, bottom: 8 } as const;

/** M3 elevated: hover lifts 1 → 2, press returns to 1, drag lifts to 4. Flat chips have no elevation changes. */
const ELEVATED_INTERACTIONS: SurfaceInteractions = { elevations: { hover: 2, press: 1, drag: 4 } };

/** A content color per selection. Only filter and input chips can be selected. */
type ChipContentColor = { unselected: keyof Scheme; selected: keyof Scheme };

/** md.comp.*-chip.label-text.color */
const CHIP_LABEL_COLOR: Record<ChipType, ChipContentColor> = {
  assist: { unselected: 'onSurface', selected: 'onSurface' },
  filter: { unselected: 'onSurfaceVariant', selected: 'onSecondaryContainer' },
  input: { unselected: 'onSurfaceVariant', selected: 'onSecondaryContainer' },
  suggestion: { unselected: 'onSurfaceVariant', selected: 'onSurfaceVariant' },
};

/**
 * md.comp.*-chip.with-leading-icon.leading-icon.color. A selected input chip draws it in `primary`
 * (md.comp.input-chip.with-leading-icon.selected.leading-icon.color).
 */
const CHIP_LEADING_ICON_COLOR: Record<ChipType, ChipContentColor> = {
  assist: { unselected: 'primary', selected: 'primary' },
  filter: { unselected: 'primary', selected: 'onSecondaryContainer' },
  input: { unselected: 'onSurfaceVariant', selected: 'primary' },
  suggestion: { unselected: 'primary', selected: 'primary' },
};

/** md.comp.*-chip.with-trailing-icon.trailing-icon.color: the same for every type, changed only by selection. */
const CHIP_TRAILING_ICON_COLOR: ChipContentColor = {
  unselected: 'onSurfaceVariant',
  selected: 'onSecondaryContainer',
};

/** Disabled content is `onSurface`, which the `Content` ambient also dims. */
function getChipContentColor(color: ChipContentColor, selected: boolean, disabled: boolean): keyof Scheme {
  if (disabled) return 'onSurface';
  return selected ? color.selected : color.unselected;
}

/**
 * Returns the M3 state layer color for a chip type and selection.
 *
 *   Type       | unselected            | selected
 *   -----------|-----------------------|-----------------------
 *   assist     | onSurface             | N/A
 *   filter     | onSecondaryContainer  | onSurfaceVariant
 *   input      | onSurfaceVariant      | onSecondaryContainer
 *   suggestion | onSurfaceVariant      | N/A
 *
 * Filter is not a typo: the spec's pressed state layer tokens swap the two roles for filter chips.
 */
function getChipStateLayerColor(type: ChipType, selected: boolean): keyof Scheme {
  if (type === 'assist') return 'onSurface';
  if (type === 'filter') return selected ? 'onSurfaceVariant' : 'onSecondaryContainer';
  if (type === 'input') return selected ? 'onSecondaryContainer' : 'onSurfaceVariant';
  return 'onSurfaceVariant';
}

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

type ChipProps = Omit<PressableProps, 'disabled' | 'style'> & {
  /**
   * Chip type. Filter and input chips are selectable; assist and suggestion chips are not.
   * When omitted, a `Defaults` ambient above the chip (a `ChipGroup` sets one) supplies it first.
   * @default 'assist'
   */
  type?: ChipType;

  /**
   * `'flat'` draws an outline, `'elevated'` raises the container (level 1, hover 2). Use `'elevated'`
   * only over busy backgrounds or images. The spec has no elevated input chip. When omitted, a
   * `Defaults` ambient supplies it first.
   * @default 'flat'
   */
  elevation?: ChipElevation;

  /**
   * Disables the chip: it stops responding to presses and its content dims.
   * When omitted, a `Defaults` ambient supplies it first.
   * @default false
   */
  disabled?: boolean;

  /**
   * Identifies the chip in the selection of the `ChipGroup` it sits in. Unique within the group.
   * Needed only when the group manages selection (`selectionMode`); it does nothing outside a group.
   */
  value?: string;

  /**
   * Controlled selected state (filter and input chips). Wins over the `ChipGroup`'s selection.
   * When provided, the consumer owns the state and must update it via `onSelectedChange`.
   */
  selected?: boolean;

  /**
   * Initial selected state for an uncontrolled filter or input chip outside a group.
   * @default false
   */
  defaultSelected?: boolean;

  /** Called when a press changes the selected state (filter and input chips). A group's handler runs after this one. */
  onSelectedChange?: (selected: boolean) => void;

  /** Style applied to the root Pressable. */
  style?: StyleProp<ViewStyle>;

  /** Additional style for the inner container (the Surface). */
  containerStyle?: StyleProp<ViewStyle>;
};

// ---------------------------------------------------------------------------
// Chip
// ---------------------------------------------------------------------------

/**
 * M3 Chip — a compact element for an action, a filter, a piece of input or a suggestion.
 *
 * Composable: place an `Icon` or a `ChipAvatar`, a `Text` and a `ChipTrailing` as children rather than
 * passing content via props. A bare `Icon` and `Text` take the chip's color, size and typography.
 *
 * ## Layer stack
 *
 * ```
 * Pressable                       ← gestures, interaction progress context
 *   └─ Surface                    ← 8dp shape, elevation, focus ring
 *       ├─ StateLayer             ← press/hover/focus tint, disabled container fill
 *       └─ HostFrame              ← icon size, icon color, label style, dimmed, selection
 *           └─ ChipProvider       ← context (type, elevation, selected, disabled)
 *               ├─ ChipAvatar / Icon
 *               ├─ Text
 *               └─ ChipTrailing   ← trailing icon color
 * ```
 *
 * The container carries 7dp of padding and each part its own margin, so a chip with an icon, an avatar
 * or a trailing icon takes the spec's padding with no part reading its siblings.
 *
 * ## Selection
 *
 * Filter and input chips toggle on press. `selected` resolves as the prop, then the `ChipGroup` above
 * (through `value`), then a `Selection` ambient, then the uncontrolled state.
 *
 * ## Ambients
 *
 * `type`, `elevation` and `disabled` resolve as prop, then `Defaults`, then the built-in default. Its own
 * frame replaces its parent's, so nothing a group or host set reaches its children. The frame carries the
 * chip's content look and its own selected state, which an `Icon` reads for `selectedName`.
 *
 * @example
 * ```tsx
 * <Chip type="filter" defaultSelected>
 *   <Icon selectedName="check" />
 *   <Text>Walking</Text>
 * </Chip>
 *
 * <Chip type="input">
 *   <ChipAvatar source={photo} />
 *   <Text>Ada</Text>
 *   <ChipTrailing>
 *     <Icon name="close" />
 *   </ChipTrailing>
 * </Chip>
 * ```
 */
function Chip({
  ref,
  type: typeProp,
  elevation: elevationProp,
  disabled: disabledProp,
  value,
  selected: selectedProp,
  defaultSelected,
  onSelectedChange,
  style,
  containerStyle,
  children,
  onPress,
  hitSlop = CHIP_HIT_SLOP,
  accessibilityLabel,
  ...props
}: ChipProps) {
  // A prop wins over a `Defaults` ambient, which wins over the built-in default.
  const defaults = useDefaults().chip;
  const type = firstDefined(typeProp, defaults?.type, 'assist');
  const elevation = firstDefined(elevationProp, defaults?.elevation, 'flat');
  const disabled = firstDefined(disabledProp, defaults?.disabled, false);
  const selectable = type === 'filter' || type === 'input';

  const group = useChipGroup();
  const item = useSelectionItem(group?.selection ?? null, value);

  if (__DEV__) {
    if (value !== undefined && (group === null || group.selection === null)) {
      console.warn('Chip: "value" has no effect outside a ChipGroup that manages selection (`selectionMode`).');
    }
    if (!selectable && selectedProp !== undefined) {
      console.warn(`Chip: "selected" has no effect on a "${type}" chip; only filter and input chips are selectable.`);
    }
    if (!selectable && defaultSelected !== undefined) {
      console.warn(
        `Chip: "defaultSelected" has no effect on a "${type}" chip; only filter and input chips are selectable.`,
      );
    }
    if (!selectable && onSelectedChange !== undefined) {
      console.warn(
        `Chip: "onSelectedChange" has no effect on a "${type}" chip; only filter and input chips are selectable.`,
      );
    }
    if (selectable && group !== null && value !== undefined && selectedProp !== undefined) {
      console.warn(
        'Chip: "selected" overrides the ChipGroup, so more than one chip can show as selected. Control the group with its "value" instead.',
      );
    }
    if (type === 'input' && elevation === 'elevated') {
      console.warn('Chip: the M3 spec has no elevated input chip.');
    }
  }

  // Selected resolves as prop, then this group, then a `Selection` ambient, then the uncontrolled state.
  const { selected, toggle, setSelected } = useToggleState({
    toggle: selectable,
    selected: selectedProp ?? item.selected,
    defaultSelected,
    onSelectedChange: (next) => {
      onSelectedChange?.(next);
      item.onSelectedChange?.(next);
    },
    supported: selectable,
  });

  styles.useVariants({ elevation, selected, disabled });

  const elevated = elevation === 'elevated' && !disabled;

  const handlePress = React.useCallback((e: TapEvent) => {
    if (disabled) return;
    if (toggle) setSelected((prev) => !prev);
    onPress?.(e);
  }, [disabled, toggle, setSelected, onPress]);

  const ctx = useMemo<ChipCtx>(() => ({ type, elevation, selected, disabled }), [type, elevation, selected, disabled]);

  // What a bare `Icon` and `Text` inside the chip look like. M3: a chip label stays on one line.
  const iconColor = getChipContentColor(CHIP_LEADING_ICON_COLOR[type], selected, disabled);
  const labelColor = getChipContentColor(CHIP_LABEL_COLOR[type], selected, disabled);
  // The one frame the chip publishes: its content look and its own selection, never a group's. Memoized: a
  // new frame re-renders everything that reads it.
  const frame = useMemo<HostFrame>(
    () => ({
      content: {
        icon: { color: iconColor, size: CHIP_ICON_SIZE },
        text: { color: labelColor, variant: 'label', size: 'large', numberOfLines: 1, style: CHIP_LABEL_LAYOUT },
        dimmed: disabled,
      },
      selection: { selected: toggle ? selected : undefined },
    }),
    [iconColor, labelColor, disabled, toggle, selected],
  );

  // A selectable chip is a checkbox, or a radio inside a single-selection group. An action chip is a button.
  const a11yRole = !selectable ? 'button' : group?.selectionMode === 'single' ? 'radio' : 'checkbox';

  // RN Web does not read `accessibilityState`, so a selectable chip also sets `aria-checked` on web, the
  // right attribute for the `checkbox` and `radio` roles.
  const a11yState = useMemo(
    () => ({ disabled, checked: selectable ? selected : undefined }),
    [disabled, selectable, selected],
  );

  // DEV-only: validate child composition. A chip's label text is its accessibility label, so a chip with
  // no label needs one. Inline (not useEffect), like the prop guards above. It reads direct children
  // only, so parts wrapped in a consumer's own component are not seen.
  if (__DEV__) {
    const childArray = React.Children.toArray(children);
    const count = (name: string) =>
      childArray.filter((child) => React.isValidElement(child) && childGuard(name)(child)).length;
    if (!accessibilityLabel && count('Text') === 0) {
      console.warn('Chip: a chip without a Text label requires an accessibilityLabel prop for screen readers.');
    }
    if (count('ChipAvatar') > 0 && count('Icon') > 0) {
      console.warn('Chip: use a ChipAvatar or a leading Icon at the start of a chip, not both.');
    }
    if (count('ChipAvatar') > 0 && type !== 'input') {
      console.warn(`Chip: the M3 spec has an avatar on input chips only, not on a "${type}" chip.`);
    }
    if (count('ChipTrailing') > 0 && !selectable) {
      console.warn(`Chip: the M3 spec has a trailing icon on filter and input chips only, not on a "${type}" chip.`);
    }
    if (group?.selection != null && value === undefined) {
      console.warn('Chip: a chip in a ChipGroup that manages selection needs a "value", or it takes no part in it.');
    }
  }

  return (
    <Pressable
      ref={ref}
      style={[styles.root, style]}
      onPress={handlePress}
      disabled={disabled}
      hitSlop={hitSlop}
      speed="fast"
      accessibilityRole={a11yRole}
      accessibilityState={a11yState}
      accessibilityLabel={accessibilityLabel}
      {...(selectable && Platform.OS === 'web' && { 'aria-checked': selected })}
      {...props}
    >
      <Surface
        shape="small"
        elevation={elevated ? 1 : 0}
        interactions={elevated ? ELEVATED_INTERACTIONS : undefined}
        style={[styles.container, containerStyle]}
      >
        {/* The disabled container fill: onSurface at 0.12 for elevated and selected chips. A flat unselected chip has only the outline. */}
        <StateLayer
          color={getChipStateLayerColor(type, selected)}
          disabled={disabled && (elevation === 'elevated' || selected)}
        />
        {/* The frame replaces the parent's, so a chip's seam and a group's selection never reach its content. */}
        <HostFrame value={frame}>
          <ChipProvider value={ctx}>{children}</ChipProvider>
        </HostFrame>
      </Surface>
    </Pressable>
  );
}

// ---------------------------------------------------------------------------
// ChipAvatar
// ---------------------------------------------------------------------------

type ChipAvatarProps = Omit<ImageProps, 'style'> & {
  /** Style for the image inside the 24dp circle. */
  style?: StyleProp<ImageStyle>;
};

/**
 * Leading circular image for an input chip: 24dp, with 4dp before it and 8dp after it. Must be used
 * inside a Chip. Use it instead of a leading `Icon`, not with it. Hidden from the accessibility tree.
 *
 * @example
 * ```tsx
 * <Chip type="input">
 *   <ChipAvatar source={{ uri }} />
 *   <Text>Ada</Text>
 * </Chip>
 * ```
 */
const ChipAvatar = React.memo(function ({ style, ...props }: ChipAvatarProps) {
  const { disabled } = useChip();
  styles.useVariants({ disabled });

  return (
    <View aria-hidden style={styles.avatarContainer}>
      <Image style={[styles.avatar, style]} {...props} />
    </View>
  );
});

// ---------------------------------------------------------------------------
// ChipTrailing
// ---------------------------------------------------------------------------

type ChipTrailingProps = {
  /** A bare `Icon`. */
  children: React.ReactNode;
};

/**
 * The trailing slot of a filter or input chip: the `Icon` in it takes the trailing icon color, which differs
 * from the leading one. Must be used inside a Chip. It is part of the chip's one press target, not an
 * action of its own.
 *
 * @example
 * ```tsx
 * <Chip type="input">
 *   <Text>Ada</Text>
 *   <ChipTrailing>
 *     <Icon name="close" />
 *   </ChipTrailing>
 * </Chip>
 * ```
 */
function ChipTrailing({ children }: ChipTrailingProps) {
  const { selected, disabled } = useChip();
  const trailingColor = getChipContentColor(CHIP_TRAILING_ICON_COLOR, selected, disabled);
  const content = useMemo<Content>(
    () => ({ icon: { color: trailingColor, size: CHIP_ICON_SIZE }, dimmed: disabled }),
    [trailingColor, disabled],
  );

  // `extend` keeps the chip's selection, which the trailing `Icon` reads; only `content` is replaced.
  return (
    <HostFrame extend value={{ content }}>
      {children}
    </HostFrame>
  );
}

// ---------------------------------------------------------------------------
// ChipGroup
// ---------------------------------------------------------------------------

type ChipGroupProps = SelectionGroupInput & {
  /**
   * Chip type for every chip in the group, as a `Defaults` entry: a chip's own `type` wins.
   * @default undefined (each chip resolves its own: `'assist'`)
   */
  type?: ChipType;
  /**
   * Chip elevation for every chip in the group, as a `Defaults` entry: a chip's own `elevation` wins.
   * @default undefined (each chip resolves its own: `'flat'`)
   */
  elevation?: ChipElevation;
  /**
   * Disables every chip in the group.
   * @default false
   */
  disabled?: boolean;
  /** Names the group for screen readers. A single-selection group is a `radiogroup`, which should have one. */
  accessibilityLabel?: string;
  /** Test identifier for the row. */
  testID?: string;
  /** Style for the row. */
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
};

/**
 * A set of chips in a wrapping row, 8dp apart. With a `selectionMode` the group owns which chips are
 * selected, by their `value`: `'single'` for one at a time (a radio group to a screen reader) and
 * `'multi'` for any number. Without one, each chip keeps its own state.
 *
 * `type`, `elevation` and `disabled` become `Defaults` for the chips inside, so a set of filter chips
 * does not repeat `type="filter"`. Put the group in a horizontal `ScrollView` to scroll instead of wrap.
 *
 * @example
 * ```tsx
 * <ChipGroup type="filter" selectionMode="multi" value={amenities} onValueChange={setAmenities}>
 *   <Chip value="wifi"><Icon selectedName="check" /><Text>Wi-Fi</Text></Chip>
 *   <Chip value="pool"><Icon selectedName="check" /><Text>Pool</Text></Chip>
 * </ChipGroup>
 * ```
 */
function ChipGroup({
  type,
  elevation,
  disabled,
  accessibilityLabel,
  testID,
  style,
  children,
  ...selectionProps
}: ChipGroupProps) {
  const selection = useSelectionGroup(selectionProps);
  const selectionMode = selectionProps.selectionMode;

  const ctx = useMemo<ChipGroupCtx>(() => ({ selection, selectionMode }), [selection, selectionMode]);

  return (
    <ChipGroupProvider value={ctx}>
      {/* A frame above the group is not about its chips. */}
      <HostFrame value={EMPTY_FRAME}>
        {/* `undefined` leaves a parent `Defaults` alone; `false` would override its `disabled`. */}
        <Defaults value={{ chip: { type, elevation, disabled: disabled ? true : undefined } }}>
          <View
            accessibilityRole={selectionMode === 'single' ? 'radiogroup' : undefined}
            accessibilityLabel={accessibilityLabel}
            testID={testID}
            style={[styles.group, style]}
          >
            {children}
          </View>
        </Defaults>
      </HostFrame>
    </ChipGroupProvider>
  );
}

/**
 * A scheme color at an opacity, as `#rrggbbaa`. RN cannot style a border's opacity apart from its
 * view, so the disabled outline carries its 0.12 in the color. Scheme colors are `#rrggbb`; any other
 * format is returned unchanged, at full opacity.
 */
function withOpacity(color: string, opacity: number): string {
  if (!/^#[0-9a-f]{6}$/i.test(color)) return color;
  const alpha = Math.round(opacity * 255)
    .toString(16)
    .padStart(2, '0');
  return `${color}${alpha}`;
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------
// A selected chip (filter, input) fills with secondaryContainer and has no outline. A flat unselected
// chip has a 1dp outlineVariant outline. An elevated unselected chip fills with surfaceContainerLow.
// Content colors come from the tables above, through the `Content` ambient.

const styles = StyleSheet.create((theme) => ({
  // Empty root style — the anchor for a consumer `style` on the Pressable.
  root: {},

  container: {
    height: CHIP_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: CHIP_PADDING_HORIZONTAL,
    borderWidth: CHIP_OUTLINE_WIDTH,
    borderColor: 'transparent',

    variants: {
      elevation: {
        flat: {},
        elevated: { backgroundColor: theme.scheme.surfaceContainerLow },
      },
      selected: {
        true: { backgroundColor: theme.scheme.secondaryContainer },
        false: {},
      },
      disabled: {
        true: { backgroundColor: undefined },
        false: {},
      },
    },
    compoundVariants: [
      // Flat unselected: the outline.
      { elevation: 'flat', selected: false, styles: { borderColor: theme.scheme.outlineVariant } },
      // Elevated selected: secondary container, not the elevated fill.
      { elevation: 'elevated', selected: true, styles: { backgroundColor: theme.scheme.secondaryContainer } },
      // Disabled: the fill comes from the StateLayer overlay. The outline stays where it was and fades to
      // md.comp.*-chip.flat.disabled.outline: onSurface at 0.12, folded into the border color so its geometry is the enabled one.
      {
        elevation: 'flat',
        selected: false,
        disabled: true,
        styles: { borderColor: withOpacity(theme.scheme.onSurface, theme.state.disabledContainer) },
      },
      { selected: true, disabled: true, styles: { backgroundColor: undefined } },
      { elevation: 'elevated', disabled: true, styles: { backgroundColor: undefined } },
    ],
  },

  // Half the size is a circle (md.comp.input-chip.with-avatar.avatar.shape is full). A static radius, so the
  // 9999 animation pitfall does not apply. The −4dp margin makes the avatar's 4dp start padding out of the container's 8dp.
  avatarContainer: {
    width: CHIP_AVATAR_SIZE,
    height: CHIP_AVATAR_SIZE,
    borderRadius: CHIP_AVATAR_SIZE / 2,
    overflow: 'hidden',
    marginStart: -4,
    marginEnd: 0,

    variants: {
      disabled: {
        // md.comp.input-chip.with-avatar.disabled.avatar.opacity
        true: { opacity: theme.state.disabledContent },
        false: {},
      },
    },
  },
  avatar: {
    width: CHIP_AVATAR_SIZE,
    height: CHIP_AVATAR_SIZE,
  },

  // md: "maintain at least 8dp of separation among chips".
  group: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: CHIP_ELEMENT_GAP,
  },
}));

Chip.displayName = 'Chip';
ChipAvatar.displayName = 'ChipAvatar';
ChipTrailing.displayName = 'ChipTrailing';
ChipGroup.displayName = 'ChipGroup';

export type { ChipAvatarProps, ChipElevation, ChipGroupProps, ChipProps, ChipTrailingProps, ChipType };
export { Chip, ChipAvatar, ChipGroup, ChipTrailing, useChip };
