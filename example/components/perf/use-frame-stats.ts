import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useFrameCallback, useSharedValue } from 'react-native-reanimated';

// ---------------------------------------------------------------------------
// Toggle
// ---------------------------------------------------------------------------

let hudEnabled = false;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return hudEnabled;
}

/** Turns the frame HUD on or off. The state lives for the session and is not persisted. */
export function setFrameHudEnabled(next: boolean) {
  if (next === hudEnabled) return;
  hudEnabled = next;
  listeners.forEach((listener) => listener());
}

export function useFrameHudEnabled() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

// ---------------------------------------------------------------------------
// Stats
// ---------------------------------------------------------------------------

/** Frames per second on each thread, and UI frames that took longer than {@link SLOW_FRAME_MS} since the HUD opened. */
export type FrameStats = { ui: number; js: number; slow: number };

/** How often the stats are published. */
const SAMPLE_MS = 1000;

/** A UI frame this long is counted as slow: under 40 fps for that frame, whatever the display's refresh rate. */
const SLOW_FRAME_MS = 25;

const emptyStats = (): FrameStats => ({ ui: 0, js: 0, slow: 0 });

/**
 * UI-thread and JS-thread frame rates, sampled once a second. Mount it only while the HUD is shown: the frame
 * callback, the `requestAnimationFrame` loop and the timer all stop when the component that calls it unmounts.
 *
 * The UI thread counts frames in a worklet and keeps the last rate in a shared value. The JS thread counts its own
 * animation frames in a ref. A 1 s timer reads both, and sets state only when a number changed.
 */
export function useFrameStats(): FrameStats {
  const [stats, setStats] = useState<FrameStats>(emptyStats);

  const uiFps = useSharedValue(0);
  const slow = useSharedValue(0);
  const frames = useSharedValue(0);
  const windowStart = useSharedValue(0);

  // A stable callback, so that publishing a sample does not re-register the frame callback.
  const onFrame = useCallback(
    (frame: { timestamp: number; timeSincePreviousFrame: number | null }) => {
      'worklet';
      if (frame.timeSincePreviousFrame !== null && frame.timeSincePreviousFrame > SLOW_FRAME_MS) {
        slow.set(slow.get() + 1);
      }
      const start = windowStart.get();
      if (start === 0) {
        windowStart.set(frame.timestamp);
        return;
      }
      frames.set(frames.get() + 1);
      const elapsed = frame.timestamp - start;
      if (elapsed >= SAMPLE_MS) {
        uiFps.set(Math.round((frames.get() * 1000) / elapsed));
        frames.set(0);
        windowStart.set(frame.timestamp);
      }
    },
    [slow, windowStart, frames, uiFps],
  );
  useFrameCallback(onFrame);

  const jsFrames = useRef(0);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      jsFrames.current += 1;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    let last = performance.now();
    const timer = setInterval(() => {
      const now = performance.now();
      // The timer itself is late when the JS thread is busy, so the rate divides by the time that really passed.
      const js = Math.round((jsFrames.current * 1000) / (now - last));
      jsFrames.current = 0;
      last = now;
      const next: FrameStats = { ui: uiFps.get(), js, slow: slow.get() };
      setStats((prev) => (prev.ui === next.ui && prev.js === next.js && prev.slow === next.slow ? prev : next));
    }, SAMPLE_MS);

    return () => {
      cancelAnimationFrame(raf);
      clearInterval(timer);
    };
  }, [uiFps, slow]);

  return stats;
}
