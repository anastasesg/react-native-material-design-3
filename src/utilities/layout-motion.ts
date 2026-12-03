import type { LinearTransition } from 'react-native-reanimated';

import { createFrameAmbient } from '@/utilities/host-frame';

/** How the parts of a host move when the host's own size changes. */
type LayoutMotion = {
  /**
   * The transition a part passes as `layout` to an `Animated.View`, so that it moves with its siblings instead of
   * jumping. A host with no motion, or with reduced motion, publishes none.
   */
  transition: LinearTransition;
};

/**
 * Publish it with `reset`, so that a host without a transition does not inherit an outer one:
 * `<LayoutMotionAmbient reset value={{ transition }}>`. A part reads it with `useLayoutMotion().transition`.
 */
const [LayoutMotionAmbient, useLayoutMotion] = createFrameAmbient<LayoutMotion>(
  'LayoutMotion',
  (frame) => frame.layoutMotion,
  (layoutMotion) => ({ layoutMotion }),
);

export type { LayoutMotion };
export { LayoutMotionAmbient, useLayoutMotion };
