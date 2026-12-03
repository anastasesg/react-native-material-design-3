import React, { useCallback, useLayoutEffect } from 'react';
import type { LayoutChangeEvent } from 'react-native';
import { View } from 'react-native';
import Animated, {
  type SharedValue,
  useAnimatedReaction,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
} from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles';

import { HoistInteraction, useInteractionProgress } from '@/components/custom/pressable';
import { type ScopePosition, type ScopeValue, useScopeItemIn, useScopeValue } from '@/utilities/create-scope';
import { type Edges, useEdges } from '@/utilities/edges';
import { HostFrame, type SlotBox, useHostFrame } from '@/utilities/host-frame';
import { type SelectionGroup, useSelectionItem } from '@/utilities/selection';

// =============================================================================
// Types
// =============================================================================

/**
 * How a slot lays out its item.
 *
 * - `connected`: the item grows to share the row.
 * - `standard`: the item hugs its content, and a press widens it while its neighbours give up the width.
 *   `grow` is the group's list of how many dp each item is widening by, by index, and `slack` is the most
 *   width a neighbour gives up.
 * - `plain`: the item only registers and gets its corners, as in a split button.
 */
type SeamLayout =
  { kind: 'connected' } | { kind: 'standard'; slack: number; grow: SharedValue<number[]> } | { kind: 'plain' };

/**
 * What a container puts in the scope for the buttons inside it. The buttons never see who provided it:
 * a button group, a split button and a consumer's own container all provide the same thing.
 */
type SeamShared = {
  layout: SeamLayout;
  /** The corners per position. A position left out has none, so the item keeps its own. */
  edges: Readonly<Partial<Record<ScopePosition, Edges>>>;
  /** The box of the button per position, for the button in that slot only (a split button's paddings differ per half). */
  slot?: Readonly<Partial<Record<ScopePosition, SlotBox>>>;
  /** `null` when the container manages no selection. */
  selection: SelectionGroup | null;
};

// =============================================================================
// Scope
// =============================================================================

/** What the seam scope puts in the host frame: its store of registered buttons, and {@link SeamShared}. */
type SeamValue = ScopeValue<SeamShared>;

type SeamScopeProps = {
  shared: SeamShared;
  children?: React.ReactNode;
};

/**
 * The one scope buttons register in. It lives in the host frame, as `seam`, and keeps the rest of the frame
 * as it is. `Button` and `IconButton` read {@link useInSeamScope} and wrap themselves in a {@link SeamSlot}
 * when it is `true`, so a container takes bare buttons as children and never scans them. A host's own frame
 * has no `seam`, so a button inside a button stands alone.
 */
function SeamScope({ shared, children }: SeamScopeProps) {
  const seam = useScopeValue(shared, 'horizontal');
  return (
    <HostFrame extend value={{ seam }}>
      {children}
    </HostFrame>
  );
}
SeamScope.displayName = 'SeamScope';

/** Whether a seam scope is above. */
function useInSeamScope(): boolean {
  return useHostFrame().seam !== undefined;
}

/** Where the button of this slot sits in its group. Throws outside a {@link SeamScope}. */
function useSeamItem() {
  const { seam } = useHostFrame();
  if (seam === undefined) {
    throw new Error('Seam item used outside of its <SeamScope>.');
  }
  return useScopeItemIn(seam);
}

/** Frame fields that take the seam away and leave the rest. Module-level so its identity is stable. */
const NO_SEAM: HostFrame = { seam: undefined };

/**
 * Clears the seam scope for its children, keeping the rest of the frame, so a button in a container that
 * is not a host of its own never registers with a group outside it.
 */
function SeamScopeReset({ children }: { children?: React.ReactNode }) {
  return (
    <HostFrame extend value={NO_SEAM}>
      {children}
    </HostFrame>
  );
}
SeamScopeReset.displayName = 'SeamScopeReset';

/** Edges that leave a component's own corners alone. Module-level so its identity is stable. */
const NO_EDGES: Edges = {};

/**
 * Standard variant: how much a pressed item widens, as a share of its own width, at full press.
 * `md.comp.button-group.standard.<size>.pressed.item.width.multiplier`, 15% at every size. The spring is
 * the fast spatial one the spec names, which the pressed button's `Pressable` already drives.
 */
const PRESSED_WIDTH_MULTIPLIER = 0.15;

// =============================================================================
// SeamSlot
// =============================================================================

type SeamSlotProps = {
  /** The component the slot holds, for warnings. */
  name: 'Button' | 'IconButton';
  /** Identifies the item in the container's selection. Unique within the container. */
  value?: string;
  /** The item has a width of its own, so it neither widens nor gives up width in a standard group. */
  fixedWidth?: boolean;
  children?: React.ReactNode;
};

/**
 * The slot of one button in a container. `Button` and `IconButton` render themselves inside it when a
 * {@link SeamScope} is above, and the button inside knows nothing of it.
 *
 * It registers with the scope, so it knows whether it is first, middle, last or alone, and publishes one
 * host frame with the corners that follow (`edges`), the item's state when the container manages
 * selection (`selection`) and the box the container sets for the position (`slot`). An explicit `edges`
 * in the frame above wins over the scope's, so a consumer can set the corners of one item. The frame
 * replaces the one above, so a button nested in a button never inherits its parent's.
 *
 * The button mounts only once the slot has registered. Until then the position is `only`, and a button
 * that started with all-pill corners would spring to the real ones as the group appears.
 */
function SeamSlot({ name, value, fixedWidth = false, children }: SeamSlotProps) {
  const { position, registered, index, count, onLayout, shared } = useSeamItem();
  const { layout, edges: edgesByPosition, slot: slotByPosition, selection } = shared;
  const explicit = useEdges();
  const hasExplicitEdges = explicit.seam !== undefined || explicit.inner !== undefined || explicit.outer !== undefined;
  const scopeEdges = edgesByPosition[position] ?? NO_EDGES;

  if (__DEV__ && selection !== null && value === undefined) {
    console.warn(`${name}: a button in a group that manages selection needs a \`value\` to take part in it.`);
  }
  if (__DEV__ && selection === null && value !== undefined) {
    console.warn(`${name}: "value" has no effect in a group that does not manage selection (set \`selectionMode\`).`);
  }

  const selectionValue = useSelectionItem(selection, value);

  // One frame, with the explicit edges when there are any. It is always published, with or without them: a
  // wrapper that came and went with an `Edges` above (an open split half) would change the tree's shape and
  // remount the button. A group that manages no selection publishes none, so the button reads none from above.
  const frame: HostFrame = {
    edges: hasExplicitEdges ? explicit : scopeEdges,
    selection: selection === null ? undefined : selectionValue,
    slot: slotByPosition?.[position],
  };

  if (layout.kind === 'standard') {
    return (
      <StandardSlot
        index={index}
        count={count}
        onLayout={onLayout}
        grow={layout.grow}
        slack={layout.slack}
        fixedWidth={fixedWidth}
        frame={frame}
      >
        {registered ? children : null}
      </StandardSlot>
    );
  }

  return (
    <View onLayout={onLayout} style={layout.kind === 'connected' ? slotStyles.connected : undefined}>
      <HostFrame value={frame}>{registered ? children : null}</HostFrame>
    </View>
  );
}

// =============================================================================
// StandardSlot (neighbour geometry)
// =============================================================================

/**
 * Whether any of the first `items` slots of `grow` is non-zero. Slots at or beyond `items` belong to items
 * that are gone, so a stale entry there cannot hold the group in motion.
 */
function isGrowing(list: readonly number[], items: number): boolean {
  'worklet';
  for (let slot = 0; slot < items && slot < list.length; slot++) {
    if (list[slot] !== 0) return true;
  }
  return false;
}

type StandardSlotProps = {
  index: SharedValue<number>;
  count: SharedValue<number>;
  onLayout: (event: LayoutChangeEvent) => void;
  grow: SharedValue<number[]>;
  /** The most width this item gives up when a neighbour is pressed. */
  slack: number;
  fixedWidth: boolean;
  /** What the slot gives the button inside; this slot adds `holdWidth`. */
  frame: HostFrame;
  children?: React.ReactNode;
};

/**
 * The slot of one item in a standard group. It animates its own width from one list the group owns, so
 * neighbours always agree, and the button inside knows nothing of it.
 *
 * It hoists the interaction progress of the button inside (`HoistInteraction`), so it can read the press
 * without reaching into the button, and publishes the slot's frame with the `holdWidth` the button holds.
 * It publishes how many dp its own press widens it by ({@link PRESSED_WIDTH_MULTIPLIER} of its width at full
 * press) into its slot of the group's `grow` list.
 * Its width is then its natural width, plus its own growth, minus what its neighbours take: a pressed
 * item in the middle takes half its growth from each side, and a pressed first or last item takes all of
 * it from its one neighbour, so the row keeps its width. A neighbour never gives up more than `slack`, so
 * the loss comes out of its padding and the content keeps its width.
 *
 * Every press adds to the same list, so a second press blends in with a release still running, with no
 * owner to hand over and no jump.
 */
function StandardSlot({ index, count, onLayout, grow, slack, fixedWidth, frame, children }: StandardSlotProps) {
  const interaction = useInteractionProgress();
  const press = interaction.spatial.press;
  // The width this item has at rest, from layout. Zero until measured, so the width stays `auto`.
  const natural = useSharedValue(0);

  // While any item is widening, widths are the animated ones, so a layout event would read back as natural.
  const handleLayout = useCallback(
    (event: LayoutChangeEvent) => {
      if (isGrowing(grow.value, count.value)) return;
      onLayout(event);
      if (!fixedWidth) natural.value = event.nativeEvent.layout.width;
    },
    [onLayout, grow, count, natural, fixedWidth],
  );

  // The width a `Button` inside must hold: the natural one while any item is widening, `0` at rest.
  // A button reads it as a minimum for its content row, and at rest the minimum must be off, or the width
  // recorded above would grow with it.
  const holdWidth = useDerivedValue(() => (isGrowing(grow.value, count.value) ? natural.value : 0));

  // False once the item is unmounting, so a reaction still queued cannot write into the list again.
  const mounted = useSharedValue(true);

  useAnimatedReaction(
    () => ({ amount: Math.max(0, press.value) * PRESSED_WIDTH_MULTIPLIER * natural.value, slot: index.value }),
    (current, previous) => {
      // An item that has not registered has no slot yet (`-1`), and a removed one must not write.
      if (!mounted.value || current.slot < 0) return;
      grow.modify((list) => {
        'worklet';
        // The slot moves when items are added, removed or reordered: clear the one this item left, unless
        // another item has since taken it over and written its own amount there.
        if (previous && previous.slot !== current.slot && list[previous.slot] === previous.amount) {
          list[previous.slot] = 0;
        }
        while (list.length <= current.slot) list.push(0);
        list[current.slot] = current.amount;
        return list;
      });
    },
  );

  // A removed item leaves nothing behind, or a neighbour would stay narrow for a press that is gone.
  useLayoutEffect(() => {
    mounted.value = true;
    return () => {
      mounted.value = false;
      // `modify` runs its function on the UI runtime even when called from here, so it must be a worklet.
      grow.modify((list) => {
        'worklet';
        const slot = index.value;
        if (slot >= 0 && slot < list.length) list[slot] = 0;
        return list;
      });
    };
  }, [grow, index, mounted]);

  // Animating `width` is deliberate: the neighbours must reflow as this item grows or shrinks, which no
  // transform does. At rest it is `auto`, so the item hugs its content and a changed label still fits.
  const animatedStyle = useAnimatedStyle(() => {
    const items = count.value;
    const base = natural.value;
    if (fixedWidth) return {};
    if (base <= 0 || items < 2) return { width: 'auto' };
    const list = grow.value;
    const me = index.value;
    // What an item at `slot` takes from its neighbour: all of its growth at an end, half in the middle.
    const share = (slot: number) => {
      if (slot < 0 || slot >= items) return 0;
      const amount = list[slot] ?? 0;
      return slot === 0 || slot === items - 1 ? amount : amount / 2;
    };
    // While anything is widening every item has an explicit width, a still one included: its content row
    // holds a minimum then, and an `auto` width would let that minimum make it wider than it is at rest.
    if (!isGrowing(list, items)) return { width: 'auto' };
    const delta = (list[me] ?? 0) - Math.min(share(me - 1) + share(me + 1), slack);
    return { width: base + delta };
  });

  return (
    <Animated.View onLayout={handleLayout} style={animatedStyle}>
      <HoistInteraction value={interaction}>
        <HostFrame value={{ ...frame, holdWidth }}>{children}</HostFrame>
      </HoistInteraction>
    </Animated.View>
  );
}

// =============================================================================
// Styles
// =============================================================================

const slotStyles = StyleSheet.create({
  // A connected group spans its container, and every item grows to share the width.
  connected: {
    flex: 1,
  },
});

SeamSlot.displayName = 'SeamSlot';
StandardSlot.displayName = 'StandardSlot';

export type { SeamLayout, SeamScopeProps, SeamShared, SeamSlotProps, SeamValue };
export { NO_EDGES, PRESSED_WIDTH_MULTIPLIER, SeamScope, SeamScopeReset, SeamSlot, useInSeamScope };
