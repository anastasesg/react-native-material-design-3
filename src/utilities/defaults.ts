import type { Insets, StyleProp, ViewStyle } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';

import type { ButtonShape, ButtonSize, ButtonVariant } from '@/components/ui/button';
import type { ChipElevation, ChipType } from '@/components/ui/chips';
import type { FABColorStyle, FABSize } from '@/components/ui/fab';
import type { IconButtonShape, IconButtonSize, IconButtonVariant } from '@/components/ui/icon-button';
import type { TooltipPlacement } from '@/components/ui/tooltips';
import type { Scheme } from '@/theme/scheme';
import { createAmbient, mergePerKey } from '@/utilities/create-ambient';

/**
 * What a subtree can default, keyed by component. A component adds its key when its first consumer is
 * migrated. Type-only imports, so this file never creates a runtime cycle with a component.
 */
type ComponentDefaults = {
  button: {
    size?: ButtonSize;
    variant?: ButtonVariant;
    shape?: ButtonShape;
    disabled?: boolean;
    /**
     * The button's width at rest while a group is moving its buttons, `0` otherwise. With it set, the
     * icon and label row cannot be narrower than that width less the padding, so a button narrowed by a
     * pressed neighbour loses width from its padding and the content never truncates. Yoga measures a
     * label against the container's inner width, so `flexShrink` cannot do this. A standard
     * `ButtonGroup` provides it. Unset, a long label in a narrow parent still ellipsizes.
     */
    holdWidth?: SharedValue<number>;
    /**
     * Style for the inner container, applied before the button's own `containerStyle`, so a prop adds to it.
     * A split button uses it for the paddings of each half.
     */
    containerStyle?: StyleProp<ViewStyle>;
    /** Touch target outside the layout box. A `hitSlop` prop on the button replaces it. */
    hitSlop?: Insets | number;
  };
  iconButton: {
    size?: IconButtonSize;
    variant?: IconButtonVariant;
    shape?: IconButtonShape;
    disabled?: boolean;
    /**
     * Icon and state layer color of a `standard` button that is not selected. The other variants and a
     * selected toggle keep their own, which contrasts with their container or marks the selection. A
     * disabled icon is unchanged. There is no prop for it on the button. An app bar's leading slot sets
     * `'onSurface'`.
     */
    standardColor?: keyof Scheme;
    /**
     * Style for the root, applied before the button's own `style`, so a prop adds to it instead of replacing it.
     * A group uses it to drop the root's 48dp minimum, which would otherwise keep neighbouring containers apart.
     */
    style?: StyleProp<ViewStyle>;
    /** Touch target outside the layout box. A `hitSlop` prop on the button replaces it. */
    hitSlop?: Insets | number;
  };
  chip: {
    type?: ChipType;
    elevation?: ChipElevation;
    disabled?: boolean;
  };
  tooltip: {
    /** The side of its trigger a `TooltipView` prefers. An app bar sets `'bottom'` for the tooltips of its slots. */
    placement?: TooltipPlacement;
  };
  /** Read by `FAB` only: `ExtendedFAB` is a different component. */
  fab: {
    size?: FABSize;
    colorStyle?: FABColorStyle;
    disabled?: boolean;
    /**
     * Size in dp of an `Icon` in the FAB, instead of the one that follows from the FAB's size. A `size` on the
     * `Icon` wins over it. There is no prop for it on the FAB. A FAB menu's close button sets 20.
     */
    iconSize?: number;
  };
};

/**
 * Subtree defaults per component. A prop at the call site wins over a default, and a default wins
 * over the component's own.
 *
 * Merging is per component key, then per field, so two nested providers can set different fields of
 * the same component. Components never reset `Defaults`: subtree-wide is the point, so a default set
 * by a dialog also reaches a button inside a card inside it.
 *
 * Name this ambient `Defaults`, not `Theme`: it carries props, not tokens.
 *
 * @example
 * ```tsx
 * <Defaults value={{ button: { size: 'large' } }}>
 *   <Button>…</Button>                     // large
 *   <Button size="small">…</Button>        // small: the prop wins
 * </Defaults>
 * ```
 */
const [Defaults, useDefaults] = createAmbient<ComponentDefaults>('Defaults', mergePerKey);

export type { ComponentDefaults };
export { Defaults, useDefaults };
