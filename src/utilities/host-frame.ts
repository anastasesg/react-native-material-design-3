import { createContext, createElement, type ReactNode, useContext } from 'react';
import type { Insets, StyleProp, ViewStyle } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';

import type { Content } from '@/utilities/content';
import { type AmbientProps, shallowMerge, useStableValue } from '@/utilities/create-ambient';
import type { Edges } from '@/utilities/edges';
import type { LayoutMotion } from '@/utilities/layout-motion';
import type { SeamValue } from '@/utilities/seam-scope';
import type { Selection } from '@/utilities/selection';

/**
 * What one host gives the components directly inside it. Every field is optional: a host sets the ones its
 * content reads, and a field left out is not set for that content.
 */
type HostFrame = {
  /** How a bare `Icon` or `Text` looks. */
  content?: Partial<Content>;
  /** What a group tells the toggle below it. */
  selection?: Partial<Selection>;
  /** The corners a group wants for the component below it. */
  edges?: Partial<Edges>;
  /** How the parts of a host move when the host's own size changes. */
  layoutMotion?: Partial<LayoutMotion>;
  /**
   * The width a `Button` must hold while a standard group moves its buttons, `0` at rest. A standard group's
   * slot gives it to the one button inside it.
   */
  holdWidth?: SharedValue<number>;
  /** What a slot says about the box of the one button inside it: a split button sets it per half. */
  slot?: SlotBox;
  /**
   * The group a `Button` or `IconButton` registers with, set by the group's scope. A host's own frame
   * replaces it, so a button inside a button stands alone; `extend` keeps it.
   */
  seam?: SeamValue;
};

/** The box of a button as a slot sets it. A `hitSlop` prop on the button still wins over it. */
type SlotBox = {
  /** Style for the button's inner container, applied before the button's own `containerStyle`. */
  containerStyle?: StyleProp<ViewStyle>;
  /** Touch target outside the layout box. */
  hitSlop?: Insets | number;
};

type HostFrameProps = {
  /** The fields this host sets. */
  value: HostFrame;
  /** Keep the parent's fields and override the ones in `value`. By default the frame replaces the parent's. */
  extend?: boolean;
  children?: ReactNode;
};

/** The frame outside any host. Module-level so its identity is stable. */
const EMPTY_FRAME: HostFrame = Object.freeze({});

const FrameContext = createContext<HostFrame>(EMPTY_FRAME);
FrameContext.displayName = 'HostFrame';

/**
 * Publishes the frame for the components below. It replaces the parent's frame, so nothing the parent set
 * leaks into this host's content; with `extend` it keeps the parent's fields and overrides the ones in
 * `value`. The frame keeps its identity while its fields stay the same.
 */
function HostFrame({ value, extend = false, children }: HostFrameProps) {
  const parent = useContext(FrameContext);
  const next = useStableValue(extend ? { ...parent, ...value } : value);
  return createElement(FrameContext.Provider, { value: next }, children);
}
HostFrame.displayName = 'HostFrame';

/** The frame of the nearest host above, or {@link EMPTY_FRAME} outside any. */
function useHostFrame(): HostFrame {
  return useContext(FrameContext);
}

/**
 * Builds the provider and hook of one frame field, with the behavior of an ambient: the provider merges
 * its `value` over the parent's field (or over nothing with `reset`), keeps the result stable while its
 * entries stay equal, and publishes it into the frame, leaving the frame's other fields as they are.
 *
 * Internal to the ambients that still exist as shims over the frame.
 */
function createFrameAmbient<T extends object>(
  name: string,
  read: (frame: HostFrame) => Partial<T> | undefined,
  write: (field: Partial<T>) => HostFrame,
) {
  const empty: Partial<T> = {};

  function Ambient({ value, reset = false, children }: AmbientProps<T>) {
    const parent = read(useHostFrame());
    const merged = useStableValue(shallowMerge(reset || parent === undefined ? empty : parent, value));
    return createElement(HostFrame, { value: write(merged), extend: true }, children);
  }
  Ambient.displayName = `${name}Ambient`;

  function useField(): Partial<T> {
    return read(useHostFrame()) ?? empty;
  }

  return [Ambient, useField] as const;
}

export type { HostFrameProps, SlotBox };
export { createFrameAmbient, EMPTY_FRAME, HostFrame, useHostFrame };
