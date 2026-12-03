import type { LinearTransition } from 'react-native-reanimated';

import { useHostFrame } from '@/utilities/host-frame';

/** How the parts of a host move when the host's own size changes. */
type LayoutMotion = {
  /**
   * The transition a part passes as `layout` to an `Animated.View`, so that it moves with its siblings instead of
   * jumping. A host with no motion, or with reduced motion, publishes none.
   */
  transition: LinearTransition;
};

const EMPTY_LAYOUT_MOTION: Partial<LayoutMotion> = Object.freeze({});

/**
 * The motion the host above gave its parts, from the `layoutMotion` field of its `HostFrame`. A host's
 * frame replaces the one above it, so a host without a transition does not inherit an outer one:
 * `<HostFrame value={{ layoutMotion: { transition } }}>`. A part reads it with `useLayoutMotion().transition`.
 */
function useLayoutMotion(): Partial<LayoutMotion> {
  return useHostFrame().layoutMotion ?? EMPTY_LAYOUT_MOTION;
}

export type { LayoutMotion };
export { useLayoutMotion };
