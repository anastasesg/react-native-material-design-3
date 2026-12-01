import { useEffect, useState } from 'react';
import { type SharedValue, useSharedValue, withSpring } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { type MotionSpeed, useMotionConfig } from '@/hooks/use-motion-config';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type OverlayPresence = {
  /** Whether the content should be rendered. It stays `true` until the exit animation ends. */
  mounted: boolean;
  /** 0 while closed, 1 while open. It moves on the spatial spring, so it can overshoot 1 briefly. Drive scale and position from it. */
  progress: SharedValue<number>;
  /** 0 while closed, 1 while open. It moves on the effects spring, which never overshoots. Drive opacity from it. */
  fade: SharedValue<number>;
};

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

/**
 * The presence of something that floats above the app: when to mount it, and the two values that animate it
 * in and out.
 *
 * On open `mounted` turns `true`, and once the content has mounted, `progress` springs to 1 on the spatial
 * spring and `fade` on the effects spring. On close both spring to 0, and `mounted` turns `false` when `fade`
 * finishes, because opacity is what the eye follows out. The springs come from `useMotionConfig`, so reduced
 * motion applies: `progress` snaps and `fade` stays a quick fade. Content that is open on its first render
 * still animates in.
 *
 * `speed` picks the pair of springs, `'fast'` unless the content is large enough to need longer.
 *
 * `usePresence` is not used here, because it ignores reduced motion.
 */
function useOverlayPresence(open: boolean, speed: MotionSpeed = 'fast'): OverlayPresence {
  const motion = useMotionConfig(speed);
  const progress = useSharedValue(0);
  const fade = useSharedValue(0);
  const [mounted, setMounted] = useState(open);

  useEffect(() => {
    if (open) setMounted(true);
  }, [open]);

  // A second pass, after the content has mounted. A spring started along with the mount runs while the content
  // is still being drawn, and a fast one is over before the first frame, so the content just appears.
  useEffect(() => {
    // Content that is closed and not mounted has nothing to animate.
    if (!mounted) return;
    if (open) {
      progress.value = withSpring(1, motion.spatial.value);
      fade.value = withSpring(1, motion.effects.value);
    } else {
      progress.value = withSpring(0, motion.spatial.value);
      fade.value = withSpring(0, motion.effects.value, (finished) => {
        'worklet';
        if (finished) scheduleOnRN(setMounted, false);
      });
    }
  }, [open, mounted, progress, fade, motion.spatial, motion.effects]);

  return { mounted, progress, fade };
}

export type { OverlayPresence };
export { useOverlayPresence };
