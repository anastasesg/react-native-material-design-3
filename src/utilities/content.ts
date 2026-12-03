import type { StyleProp, TextStyle } from 'react-native';

import type { Scheme } from '@/theme/scheme';
import type { TextSize, TextVariant } from '@/utilities/component-options';
import { useHostFrame } from '@/utilities/host-frame';

/** How an `Icon` looks when it says nothing itself. */
type IconContent = {
  /** A theme color role, which the `Icon` resolves in its own stylesheet, so a theme change reaches it. */
  color?: keyof Scheme;
  /**
   * A theme color role the icon takes in place of `color` while the nearest `Pressable` is hovered, focused or
   * pressed, as an inactive navigation item does. It fades with the state layer and causes no re-render. A
   * `color` on the `Icon` or in its `style` wins.
   */
  interactionColor?: keyof Scheme;
  /** Size in dp. */
  size?: number;
};

/** How a `Text` looks when it says nothing itself. */
type TextContent = {
  /** A theme color role, which the `Text` resolves in its own stylesheet, so a theme change reaches it. */
  color?: keyof Scheme;
  /**
   * A theme color role the text takes in place of `color` while the nearest `Pressable` is hovered, focused or
   * pressed, as an inactive navigation item does. It fades with the state layer and causes no re-render. A
   * `color` in the `style` of the `Text` wins.
   */
  interactionColor?: keyof Scheme;
  /** Type scale role. */
  variant?: TextVariant;
  /** Type scale size. */
  size?: TextSize;
  /** Line limit. */
  numberOfLines?: number;
  /** Layout the host needs from its text, such as `flexShrink`. A `style` on the `Text` applies after it. */
  style?: StyleProp<TextStyle>;
};

/**
 * The appearance a host gives the `Icon` and `Text` placed in it. It carries appearance only: state such as
 * selection travels through the `selection` field of the frame.
 */
type Content = {
  /** Set by a host that places icons. An `Icon` that finds it also hides its glyph from screen readers. */
  icon?: IconContent;
  /** Set by a host with one text style. */
  text?: TextContent;
  /** Draws icons and text at the disabled content opacity. */
  dimmed?: boolean;
};

const EMPTY_CONTENT: Partial<Content> = Object.freeze({});

/**
 * What a host such as `Button` publishes in its `HostFrame` so a bare `Icon` or `Text` inside it takes its
 * color, size and typography. A prop on the `Icon` or `Text` wins over it, and it wins over the component's own
 * default.
 *
 * A host's frame replaces the one above it, so the nearest host wins outright. A component whose own icon or
 * text must not take a surrounding host's look, as an overlay, publishes `EMPTY_FRAME`.
 *
 * @example
 * ```tsx
 * <HostFrame value={{ content: { icon: { color: 'primary', size: 20 }, text: { color: 'primary', variant: 'label' } } }}>
 *   <Icon name="add" />
 *   <Text>Add</Text>
 * </HostFrame>
 * ```
 */
function useContent(): Partial<Content> {
  return useHostFrame().content ?? EMPTY_CONTENT;
}

export type { Content, IconContent, TextContent };
export { useContent };
