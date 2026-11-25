import { type Ref, type RefObject, useCallback, useLayoutEffect, useRef, useState } from 'react';
import { useWindowDimensions, type View } from 'react-native';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** A trigger's position and size in the window. */
type AnchorRect = { x: number; y: number; width: number; height: number };

/** The node floating content is placed against. */
type AnchorNode = React.ComponentRef<typeof View>;

type AnchorRectResult = {
  /** `undefined` while the trigger is being measured, `null` when there is nothing to measure. */
  anchor: AnchorRect | null | undefined;
  /** The measured node, for a layer that must treat a press on the trigger as its own. */
  triggerRef: RefObject<AnchorNode | null>;
  /** The trigger hands over its node here, usually through {@link useTriggerRef}. */
  setTrigger: (node: AnchorNode | null) => void;
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function sameRect(a: AnchorRect | null | undefined, b: AnchorRect): boolean {
  return !!a && a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;
}

// ---------------------------------------------------------------------------
// Hooks
// ---------------------------------------------------------------------------

/**
 * Measures the trigger that floating content (a menu) is placed against, while that content is open.
 *
 * Every open measures afresh, so the content never shows where the trigger was last time. A close keeps the
 * anchor, which the exit animation still draws at. A rotation or a resized window moves the trigger, so open
 * content measures it again. It only measures: each host places its content by its own rules.
 *
 * @param missingTriggerWarning - The `__DEV__` warning for content that opens with no trigger to measure.
 */
function useAnchorRect(open: boolean, missingTriggerWarning: string): AnchorRectResult {
  const triggerRef = useRef<AnchorNode | null>(null);
  const setTrigger = useCallback((node: AnchorNode | null) => {
    triggerRef.current = node;
  }, []);
  const [anchor, setAnchor] = useState<AnchorRect | null | undefined>(undefined);
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setAnchor(undefined);
  }
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();

  // A layout effect, so on native the content is placed before its first visible frame.
  useLayoutEffect(() => {
    if (!open) return undefined;

    const measure = () => {
      const node = triggerRef.current;
      if (node === null) {
        if (__DEV__) console.warn(missingTriggerWarning);
        setAnchor(null);
        return;
      }
      node.measureInWindow((x, y, width, height) => {
        const next = { x, y, width, height };
        setAnchor((prev) => (sameRect(prev, next) ? prev : next));
      });
    };

    if (triggerRef.current !== null) {
      measure();
      return undefined;
    }
    // A trigger in a button group mounts one commit late, so content that starts open waits a frame for it.
    const frame = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(frame);
  }, [open, windowWidth, windowHeight, missingTriggerWarning]);

  return { anchor, triggerRef, setTrigger };
}

/**
 * The ref of a trigger part: it gives the node to `setTrigger` and still serves the consumer's own `ref`,
 * a callback or an object.
 */
function useTriggerRef(ref: Ref<AnchorNode> | undefined, setTrigger: (node: AnchorNode | null) => void) {
  return useCallback(
    (node: AnchorNode | null) => {
      setTrigger(node);
      if (typeof ref !== 'function') {
        if (ref) ref.current = node;
        return undefined;
      }
      // A callback ref may return a cleanup, which React then runs instead of passing `null`.
      const cleanup = ref(node);
      if (typeof cleanup !== 'function') return undefined;
      return () => {
        setTrigger(null);
        cleanup();
      };
    },
    [ref, setTrigger],
  );
}

export type { AnchorNode, AnchorRect, AnchorRectResult };
export { useAnchorRect, useTriggerRef };
