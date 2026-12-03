/// Material Design Lists
/// Overview: https://m3.material.io/components/lists/overview
/// Specs: https://m3.material.io/components/lists/specs
/// Guidelines: https://m3.material.io/components/lists/guidelines
/// Accessibility: https://m3.material.io/components/lists/accessibility

import React, { useCallback, useMemo } from 'react';
import {
  Image,
  type ImageProps,
  type ImageStyle,
  Platform,
  type StyleProp,
  View,
  type ViewProps,
  type ViewStyle,
} from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { createScope } from '@/components/custom/create-scope';
import { Pressable, type PressableProps, type TapEvent } from '@/components/custom/pressable';
import { StateLayer } from '@/components/custom/state-layer';
import { type FocusRing, type ShapeToken, Surface } from '@/components/custom/surface';
import { Text, type TextProps } from '@/components/ui/text';
import type { Scheme } from '@/theme/scheme';
import { createComponentContext, createOptionalComponentContext } from '@/utilities/create-component-context';
import { applySeam, type Edges, seamInteractions, type SeamState } from '@/utilities/edges';
import { EMPTY_FRAME, HostFrame } from '@/utilities/host-frame';
import type { ScopePosition } from '@/utilities/scope';
import { type SelectionGroup, type SelectionGroupInput, useSelectionGroup } from '@/utilities/selection';

// =============================================================================
// Types
// =============================================================================

/** `'standard'` items touch and keep square corners at rest. `'segmented'` items are 2dp apart, with 4dp corners where they face a neighbour. */
type ListVariant = 'standard' | 'segmented';

/** How many lines of text the item holds: its minimum height is 56, 72 or 88dp. */
type ListLines = 1 | 2 | 3;

type ListProps = SelectionGroupInput & {
  /**
   * Look of the list: touching items, or separate items with rounded corners.
   * @default 'standard'
   */
  variant?: ListVariant;

  /** Style applied to the list's root view. */
  style?: StyleProp<ViewStyle>;

  /** Names the list for screen readers. A list with a `selectionMode` should say what the selection is for. */
  accessibilityLabel?: string;

  /** Test identifier of the root view. */
  testID?: string;

  children?: React.ReactNode;
};

type ListItemProps = Omit<PressableProps, 'disabled' | 'style' | 'children'> & {
  /**
   * Disables the item: no presses, content dimmed. A selected, disabled item keeps its selected shape.
   * @default false
   */
  disabled?: boolean;

  /**
   * Identifies the item in the selection of the `List` it sits in. Unique within the list.
   * Needed only when the list manages selection (`selectionMode`); it does nothing elsewhere.
   */
  value?: string;

  /**
   * Draws the item selected. In a list that manages selection the list says it, and this prop overrides it
   * for this item. Outside one, it is controlled: the consumer owns it.
   */
  selected?: boolean;

  /**
   * How many lines of text the item holds. Sets its minimum height (56, 72 or 88dp), and a three-line item
   * aligns its leading and trailing content to the top.
   * @default 1
   */
  lines?: ListLines;

  /**
   * Called when the item is pressed. An item with no press, hover or gesture handler that is not in a selection
   * is not interactive: it takes no focus, has no role and shows no hover or press feedback, and it reports
   * `selected` and `disabled` to screen readers. Only `testID` of the other props reaches it.
   */
  onPress?: (e: TapEvent) => void;

  /** Style applied to the root, outside the container. */
  style?: StyleProp<ViewStyle>;

  /** Additional style for the container that holds the content (the Surface), for padding and layout. */
  containerStyle?: StyleProp<ViewStyle>;

  children?: React.ReactNode;
};

type ListItemLeadingProps = Omit<ViewProps, 'style'> & {
  /** Style applied to the slot. */
  style?: StyleProp<ViewStyle>;
};

type ListItemContentProps = Omit<ViewProps, 'style'> & {
  /** Style applied to the slot. */
  style?: StyleProp<ViewStyle>;
};

type ListItemTrailingProps = Omit<ViewProps, 'style'> & {
  /** Style applied to the slot. */
  style?: StyleProp<ViewStyle>;
};

type ListItemLabelProps = Omit<TextProps, 'variant' | 'size'> & {
  children: React.ReactNode;
};

type ListItemSupportingTextProps = Omit<TextProps, 'variant' | 'size'> & {
  children: React.ReactNode;
};

type ListItemOverlineProps = Omit<TextProps, 'variant' | 'size'> & {
  children: React.ReactNode;
};

type ListItemTrailingTextProps = Omit<TextProps, 'variant' | 'size'> & {
  children: React.ReactNode;
};

type ListItemLeadingAvatarProps = Omit<ViewProps, 'children' | 'style'> & {
  /** The text in the avatar, such as initials. */
  children: string;

  /** Style applied to the avatar's circle. */
  style?: StyleProp<ViewStyle>;
};

type ListItemLeadingImageProps = Omit<ImageProps, 'style' | 'alt' | 'accessibilityLabel'> & {
  /** Text alternative of the image. An image with neither `alt` nor `accessibilityLabel` is decorative and hidden from screen readers. */
  alt?: string;

  /** Names the image for screen readers. An image with neither this nor `alt` is decorative and hidden from them. */
  accessibilityLabel?: string;

  /** Style applied to the image. */
  style?: StyleProp<ImageStyle>;
};

// =============================================================================
// Context
// =============================================================================

/** What `List` shares with its items. */
type ListContextValue = {
  variant: ListVariant;
  selection: SelectionGroup | null;
  multiple: boolean;
};

const [ListProvider, useList] = createOptionalComponentContext<ListContextValue>('List');

/** What `ListItem` shares with its parts. */
type ListItemContextValue = {
  selected: boolean;
  disabled: boolean;
};

const [ListItemProvider, useListItem] = createComponentContext<ListItemContextValue>('ListItem');

/** The scope only tells an item where it sits, so it shares nothing. */
type ListScopeShared = Record<string, never>;

const [ListItemScope, useListItemSlot, useInListScope] = createScope<ListScopeShared>('ListItem');

const SCOPE_SHARED: ListScopeShared = {};

// =============================================================================
// Constants
// =============================================================================

/** md.comp.list.list-item.one-line, .two-line and .three-line.container.height. A minimum, so long text can grow the item. */
const ITEM_HEIGHT: Record<ListLines, number> = { 1: 56, 2: 72, 3: 88 };
/** md.comp.list.list-item.leading-space and .trailing-space: md.sys.measurement.space200. */
const ITEM_SIDE_SPACE = 16;
/** md.comp.list.list-item.top-space and .bottom-space: md.sys.measurement.space125. */
const ITEM_BLOCK_SPACE = 10;
/** md.comp.list.list-item.between-space: md.sys.measurement.space150. */
const ITEM_BETWEEN_SPACE = 12;
/** The spec shows several trailing parts side by side and gives no space between them, so this is not a token. */
const TRAILING_GAP = 8;
/** md.comp.list.segmented.gap: md.sys.measurement.space25. */
const SEGMENT_GAP = 2;
/** md.comp.list.list-item.leading-icon.expressive.size and .trailing-icon.expressive.size: 20dp. Baseline is 24dp. */
const ICON_SIZE = 20;
/** md.comp.list.list-item.leading-avatar.size. */
const AVATAR_SIZE = 40;
/** md.comp.list.list-item.leading-image.width and .height. */
const IMAGE_SIZE = 56;

/**
 * md.comp.list.list-item.disabled.state-layer.opacity and .selected.disabled.state-layer.opacity: 0.1.
 * Differs from the system default `theme.state.disabledContainer` (0.12).
 */
const DISABLED_STATE_LAYER_OPACITY = 0.1;

/**
 * md.comp.list.list-item.selected.disabled.container.opacity: 0.38, as an `onSurface` fill of its own. Dimming
 * the container would dim the content a second time.
 */
const SELECTED_DISABLED_FILL_OPACITY = 0.38;

/**
 * md.comp.list.focus.indicator: `secondary`, with md.sys.state.focus-indicator.inner-offset. Inward, because the
 * item's container clips an outward ring.
 */
const ITEM_FOCUS: FocusRing = { color: 'secondary', width: 3, offset: -3 };

/**
 * Corner of an item in every state, by where it sits. md.comp.list.list-item.container.expressive.shape is
 * extra-small (4dp) where the item faces a neighbour, the outer corners and the selected, focused and pressed
 * states are large (16dp), and hover is medium (12dp). The list item's own shape at rest is `none`.
 */
const INNER_CORNERS: Edges['inner'] = {
  rest: 'xsmall',
  selected: 'large',
  hover: 'medium',
  focus: 'large',
  press: 'large',
};
const OUTER_CORNERS: Edges['outer'] = {
  rest: 'large',
  selected: 'large',
  hover: 'medium',
  focus: 'large',
  press: 'large',
};

/** A standard list does not round its items at rest: only the selected and interaction states morph. */
const STANDARD_EDGES: Edges = {
  axis: 'vertical',
  outer: { selected: 'large', hover: 'medium', focus: 'large', press: 'large' },
};

const SEGMENTED_EDGES: Record<ScopePosition, Edges> = {
  only: { axis: 'vertical', outer: OUTER_CORNERS },
  first: { axis: 'vertical', seam: { end: true }, inner: INNER_CORNERS, outer: OUTER_CORNERS },
  middle: { axis: 'vertical', seam: { start: true, end: true }, inner: INNER_CORNERS },
  last: { axis: 'vertical', seam: { start: true }, inner: INNER_CORNERS, outer: OUTER_CORNERS },
};

// =============================================================================
// List
// =============================================================================

/**
 * A column of {@link ListItem}s.
 *
 * Items register with it as they mount, so a segmented list knows which item is first and last without
 * scanning its children. With a `selectionMode` the list holds which items are selected, by their `value`,
 * and each item reads its own state from it. A `Divider` between items is a plain child.
 *
 * @example
 * ```tsx
 * <List variant="segmented" selectionMode="single" value={id} onValueChange={setId}>
 *   <ListItem value="a">
 *     <ListItemContent><ListItemLabel>Alice</ListItemLabel></ListItemContent>
 *   </ListItem>
 * </List>
 * ```
 */
function List({ variant = 'standard', style, accessibilityLabel, testID, children, ...selectionProps }: ListProps) {
  const selection = useSelectionGroup(selectionProps);
  const multiple = selectionProps.selectionMode === 'multi';

  const ctx = useMemo<ListContextValue>(() => ({ variant, selection, multiple }), [variant, selection, multiple]);

  return (
    <ListItemScope axis="vertical" shared={SCOPE_SHARED}>
      <ListProvider value={ctx}>
        <View
          testID={testID}
          accessibilityRole="list"
          accessibilityLabel={accessibilityLabel}
          // Web: a list that manages selection is a listbox, and its items are options. React Native's `Role`
          // has no `listbox` and its view props no `aria-multiselectable`, but React Native Web reads both.
          {...(Platform.OS === 'web' &&
            selection !== null &&
            ({ role: 'listbox', 'aria-multiselectable': multiple } as object))}
          style={[variant === 'segmented' && styles.segmented, style]}
        >
          {children}
        </View>
      </ListProvider>
    </ListItemScope>
  );
}

// =============================================================================
// ListItem
// =============================================================================

type ListItemBodyProps = ListItemProps & { position: ScopePosition };

/**
 * One row of a {@link List}. Its content is its children, in three slots: {@link ListItemLeading},
 * {@link ListItemContent} and {@link ListItemTrailing}.
 *
 * A bare `Icon` inside it takes the item's color and size (20dp) from the item's `HostFrame`, and reads the
 * item's selected state for `selectedName`. The item has several text styles, so its text is in
 * {@link ListItemLabel}, {@link ListItemSupportingText}, {@link ListItemOverline} and
 * {@link ListItemTrailingText}.
 *
 * ## Layer stack
 *
 * ```
 * Pressable                ← gestures, interaction progress
 *   └─ Surface             ← corners per state, focus ring
 *        ├─ StateLayer
 *        └─ HostFrame      ← icon color and size, dimmed, selected
 *             └─ slots
 * ```
 *
 * An item with no `onPress` that is not part of a selection is static: a `Surface` with no `Pressable`.
 *
 * ## Frame
 *
 * Inside a `List` the item reads its place from the list's scope and takes the corners for it as `Edges`, and
 * its selection from the list's group. Outside a `List`, in a `FlatList` for instance, it stands alone with
 * square corners at rest. The item publishes one `HostFrame` with its own `Content` and `Selection`, which
 * replaces the frame above it, so its `Edges` and any seam never reach its children.
 *
 * @example
 * ```tsx
 * <ListItem lines={2} onPress={open}>
 *   <ListItemLeading><Icon name="person" /></ListItemLeading>
 *   <ListItemContent>
 *     <ListItemLabel>Alice</ListItemLabel>
 *     <ListItemSupportingText>Designer</ListItemSupportingText>
 *   </ListItemContent>
 *   <ListItemTrailing><ListItemTrailingText>Mar 8</ListItemTrailingText></ListItemTrailing>
 * </ListItem>
 * ```
 */
function ListItem(props: ListItemProps) {
  const inScope = useInListScope();
  if (!inScope) return <ListItemBody {...props} position="only" />;
  return <ScopedListItem {...props} />;
}

/** The item inside a list: registers, and mounts once registered so its corners never spring from the wrong position. */
function ScopedListItem(props: ListItemProps) {
  const { position, registered, onLayout } = useListItemSlot();
  return <View onLayout={onLayout}>{registered ? <ListItemBody {...props} position={position} /> : null}</View>;
}

function ListItemBody({
  position,
  value,
  selected: selectedProp,
  lines = 1,
  disabled = false,
  onPress,
  style,
  containerStyle,
  children,
  ...props
}: ListItemBodyProps) {
  const list = useList();
  const variant = list?.variant ?? 'standard';
  const group = list?.selection ?? null;
  const multiple = list?.multiple ?? false;

  const inSelection = group !== null && value !== undefined;
  const selectedInGroup = group !== null && value !== undefined && group.selected.includes(value);
  const selected = selectedProp ?? selectedInGroup;
  // Any handler makes the item interactive: a long press or a hover is as much an action as a press.
  const interactive =
    onPress !== undefined ||
    inSelection ||
    props.onLongPress !== undefined ||
    props.onPressIn !== undefined ||
    props.onPressOut !== undefined ||
    props.onHoverIn !== undefined ||
    props.onHoverOut !== undefined ||
    props.gesture !== undefined;

  if (__DEV__ && group !== null && value === undefined) {
    console.warn('ListItem: an item in a list that manages selection needs a "value" to take part in it.');
  }
  if (__DEV__ && group === null && value !== undefined) {
    console.warn('ListItem: "value" has no effect in a list without a "selectionMode".');
  }
  if (__DEV__ && inSelection && selectedProp !== undefined) {
    console.warn('ListItem: "selected" overrides what the list\'s selection says about this item.');
  }

  // A selected, disabled item draws its container color on a fill of its own: dimming the container would
  // dim the content a second time.
  const dimmedFill = selected && disabled;
  styles.useVariants({ lines, selected, disabled });

  const edges = variant === 'segmented' ? SEGMENTED_EDGES[position] : STANDARD_EDGES;
  const restState: SeamState = selected ? 'selected' : 'rest';
  const baseShape: ShapeToken = selected ? 'large' : 'none';
  // Memoized: Surface keys its effects on the identity of `shape` and each `interactions.shapes.*`.
  const shape = useMemo(() => applySeam(baseShape, edges, restState), [baseShape, edges, restState]);
  const shapes = useMemo(() => seamInteractions(baseShape, 'large', edges, restState), [baseShape, edges, restState]);

  const handlePress = useCallback(
    (e: TapEvent) => {
      if (disabled) return;
      // It asks to flip what the list holds, whatever a `selected` prop shows.
      if (group !== null && value !== undefined) group.select(value, !selectedInGroup);
      onPress?.(e);
    },
    [disabled, group, value, selectedInGroup, onPress],
  );

  const ctx = useMemo<ListItemContextValue>(() => ({ selected, disabled }), [selected, disabled]);

  // M3: a selected item's icons are on-secondary-container, a disabled item's are on-surface (dimmed).
  const iconColor: keyof Scheme = disabled ? 'onSurface' : selected ? 'onSecondaryContainer' : 'onSurfaceVariant';
  // The item's own frame: an item's seam is not its content's, so the content of a button or a nested part
  // stands alone.
  const frame = useMemo<HostFrame>(
    () => ({
      content: { icon: { color: iconColor, size: ICON_SIZE }, dimmed: disabled },
      selection: { selected: selected ? true : undefined },
    }),
    [iconColor, disabled, selected],
  );

  // On native a selection item is a radio or a checkbox with `checked`, as a toggle is elsewhere; any other
  // selected item reports `selected`. RN Web does not read `accessibilityState`, so the web attributes follow.
  const a11yState = useMemo(
    () => ({ disabled, ...(inSelection ? { checked: selected } : selected && { selected }) }),
    [disabled, inSelection, selected],
  );

  const inner = (
    <>
      {dimmedFill && <View pointerEvents="none" style={styles.dimmedFill} />}
      {interactive && (
        <StateLayer color="onSurface" disabled={disabled} disabledOpacity={DISABLED_STATE_LAYER_OPACITY} />
      )}
      <HostFrame value={frame}>
        <ListItemProvider value={ctx}>{children}</ListItemProvider>
      </HostFrame>
    </>
  );

  if (!interactive) {
    return (
      <View
        testID={props.testID}
        style={style}
        accessibilityState={a11yState}
        {...(Platform.OS === 'web' && selected && ({ 'aria-current': true } as object))}
      >
        <Surface shape={shape} focus={false} style={[styles.item, containerStyle]}>
          {inner}
        </Surface>
      </View>
    );
  }

  return (
    <Pressable
      style={style}
      onPress={handlePress}
      disabled={disabled}
      speed="fast"
      accessibilityRole={inSelection ? (multiple ? 'checkbox' : 'radio') : 'button'}
      accessibilityState={a11yState}
      {...(Platform.OS === 'web' && inSelection && { role: 'option' as const, 'aria-selected': selected })}
      {...(Platform.OS === 'web' && !inSelection && selected && ({ 'aria-current': true } as object))}
      {...(Platform.OS === 'web' && disabled && { 'aria-disabled': true })}
      {...props}
    >
      <Surface shape={shape} interactions={{ shapes }} focus={ITEM_FOCUS} style={[styles.item, containerStyle]}>
        {inner}
      </Surface>
    </Pressable>
  );
}

// =============================================================================
// Slots
// =============================================================================

/** The item's start: an icon, an avatar, an image or any view. */
function ListItemLeading({ style, ...props }: ListItemLeadingProps) {
  return <View style={[styles.leading, style]} {...props} />;
}

/** The column for the item's overline, label and supporting text. It takes the room the other slots leave. */
function ListItemContent({ style, ...props }: ListItemContentProps) {
  return <View style={[styles.contentColumn, style]} {...props} />;
}

/** The item's end: trailing text, an icon, or a few of them side by side. */
function ListItemTrailing({ style, ...props }: ListItemTrailingProps) {
  return <View style={[styles.trailing, style]} {...props} />;
}

// =============================================================================
// Text parts
// =============================================================================

/** The item's label, `body-large`. */
function ListItemLabel({ style, ...props }: ListItemLabelProps) {
  const { disabled, selected } = useListItem();
  styles.useVariants({ disabled, selected });
  return <Text variant="body" size="large" style={[styles.labelText, style]} {...props} />;
}

/** A line under the label, `body-medium`. Put both in a `ListItemContent`. */
function ListItemSupportingText({ style, ...props }: ListItemSupportingTextProps) {
  const { disabled, selected } = useListItem();
  styles.useVariants({ disabled, selected });
  return <Text variant="body" size="medium" style={[styles.secondaryText, style]} {...props} />;
}

/** A line over the label, `label-small`. Put both in a `ListItemContent`. */
function ListItemOverline({ style, ...props }: ListItemOverlineProps) {
  const { disabled, selected } = useListItem();
  styles.useVariants({ disabled, selected });
  return <Text variant="label" size="small" style={[styles.secondaryText, style]} {...props} />;
}

/** Text at the item's end, such as a date or a count, `label-small`. Put it in a `ListItemTrailing`. */
function ListItemTrailingText({ style, ...props }: ListItemTrailingTextProps) {
  const { disabled, selected } = useListItem();
  styles.useVariants({ disabled, selected });
  return <Text variant="label" size="small" style={[styles.secondaryText, style]} {...props} />;
}

// =============================================================================
// Leading parts
// =============================================================================

/** A 40dp circle with text in it, such as initials. Put it in a `ListItemLeading`. */
function ListItemLeadingAvatar({ children, style, ...props }: ListItemLeadingAvatarProps) {
  return (
    <View style={[styles.avatar, style]} {...props}>
      {/* The avatar's own colors, not the item's: it does not dim with a disabled item. */}
      <HostFrame value={EMPTY_FRAME}>
        <Text variant="title" size="medium" style={styles.avatarLabel}>
          {children}
        </Text>
      </HostFrame>
    </View>
  );
}

/** A 56dp image with small corners. Put it in a `ListItemLeading`. */
function ListItemLeadingImage({ style, alt, accessibilityLabel, ...props }: ListItemLeadingImageProps) {
  const decorative = alt === undefined && accessibilityLabel === undefined;
  return (
    <Image
      aria-hidden={decorative}
      alt={alt}
      accessibilityLabel={accessibilityLabel}
      style={[styles.image, style]}
      {...props}
    />
  );
}

// =============================================================================
// Styles
// =============================================================================

const styles = StyleSheet.create((theme) => ({
  // The list's root when its items are apart.
  segmented: {
    gap: SEGMENT_GAP,
  },

  // The item's container, inside Surface. Surface clips it to the animated corners.
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ITEM_BETWEEN_SPACE,
    paddingHorizontal: ITEM_SIDE_SPACE,
    paddingVertical: ITEM_BLOCK_SPACE,
    backgroundColor: theme.scheme.surface, // md.comp.list.list-item.container.color

    variants: {
      lines: {
        1: { minHeight: ITEM_HEIGHT[1] },
        2: { minHeight: ITEM_HEIGHT[2] },
        3: { minHeight: ITEM_HEIGHT[3], alignItems: 'flex-start' },
      },
      selected: {
        true: { backgroundColor: theme.scheme.secondaryContainer },
        false: {},
      },
      disabled: {
        true: {},
        false: {},
      },
    },
    compoundVariants: [
      // Disabled + selected: the surface color, with the dimmed fill over it.
      { selected: true, disabled: true, styles: { backgroundColor: theme.scheme.surface } },
    ],
  },

  dimmedFill: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: theme.scheme.onSurface, // md.comp.list.list-item.selected.disabled.container.color
    opacity: SELECTED_DISABLED_FILL_OPACITY,
  },

  leading: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  contentColumn: {
    flexGrow: 1,
    flexShrink: 1,
    justifyContent: 'center',
  },

  trailing: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: TRAILING_GAP,
  },

  // --- Text styles ---
  // A selected item's text is on-secondary-container and a disabled one's is on-surface, dimmed by `Content`.

  labelText: {
    color: theme.scheme.onSurface, // md.comp.list.list-item.label-text.color

    variants: {
      selected: {
        true: { color: theme.scheme.onSecondaryContainer },
        false: {},
      },
      disabled: {
        true: { color: theme.scheme.onSurface },
        false: {},
      },
    },
  },

  // Supporting text, overline and trailing text share on-surface-variant:
  // md.comp.list.list-item.supporting-text.color, .overline.color and .trailing-supporting-text.color.
  secondaryText: {
    color: theme.scheme.onSurfaceVariant,

    variants: {
      selected: {
        true: { color: theme.scheme.onSecondaryContainer },
        false: {},
      },
      disabled: {
        true: { color: theme.scheme.onSurface },
        false: {},
      },
    },
  },

  // --- Avatar ---

  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: theme.shape.full, // md.comp.list.list-item.leading-avatar.shape
    backgroundColor: theme.scheme.primaryContainer, // md.comp.list.list-item.leading-avatar.color
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  avatarLabel: {
    color: theme.scheme.onPrimaryContainer, // md.comp.list.list-item.leading-avatar-label.color
  },

  // --- Image ---

  image: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    borderRadius: theme.shape.small, // md.comp.list.list-item.leading-image.expressive.shape
  },
}));

// =============================================================================
// Exports
// =============================================================================

List.displayName = 'List';
ListItem.displayName = 'ListItem';
ScopedListItem.displayName = 'ScopedListItem';
ListItemBody.displayName = 'ListItemBody';
ListItemLeading.displayName = 'ListItemLeading';
ListItemContent.displayName = 'ListItemContent';
ListItemTrailing.displayName = 'ListItemTrailing';
ListItemLabel.displayName = 'ListItemLabel';
ListItemSupportingText.displayName = 'ListItemSupportingText';
ListItemOverline.displayName = 'ListItemOverline';
ListItemTrailingText.displayName = 'ListItemTrailingText';
ListItemLeadingAvatar.displayName = 'ListItemLeadingAvatar';
ListItemLeadingImage.displayName = 'ListItemLeadingImage';

export type {
  ListItemContentProps,
  ListItemLabelProps,
  ListItemLeadingAvatarProps,
  ListItemLeadingImageProps,
  ListItemLeadingProps,
  ListItemOverlineProps,
  ListItemProps,
  ListItemSupportingTextProps,
  ListItemTrailingProps,
  ListItemTrailingTextProps,
  ListLines,
  ListProps,
  ListVariant,
};
export {
  List,
  ListItem,
  ListItemContent,
  ListItemLabel,
  ListItemLeading,
  ListItemLeadingAvatar,
  ListItemLeadingImage,
  ListItemOverline,
  ListItemSupportingText,
  ListItemTrailing,
  ListItemTrailingText,
  useListItem,
};
