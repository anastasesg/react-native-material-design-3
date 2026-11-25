import { useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import type { FloatingLayerProps } from '@/components/custom/floating-layer';
import { type OverlayContextValue, OverlayProvider } from '@/components/custom/overlay';
import { useOverlayPresence } from '@/hooks/use-overlay-presence';

// ---------------------------------------------------------------------------
// DOM
// ---------------------------------------------------------------------------
//
// The library compiles without the DOM lib, so that native code cannot reach for `document` unnoticed.
// This file declares the little of the DOM it uses.

type WebEvent = { target: unknown; key?: string; stopPropagation: () => void };

type WebListener = (event: WebEvent) => void;

type WebDocument = {
  body: Element;
  addEventListener: (type: string, listener: WebListener, capture: boolean) => void;
  removeEventListener: (type: string, listener: WebListener, capture: boolean) => void;
};

/** `undefined` while a page is rendered on a server. */
declare const document: WebDocument | undefined;

type WebNode = { contains: (node: unknown) => boolean };

function isWebNode(value: unknown): value is WebNode {
  return typeof value === 'object' && value !== null && 'contains' in value && typeof value.contains === 'function';
}

/** Whether `target` is `node` or sits inside it. On web a view's ref is its DOM node. */
function contains(node: unknown, target: unknown): boolean {
  return isWebNode(node) && node.contains(target);
}

// ---------------------------------------------------------------------------
// FloatingLayer (web)
// ---------------------------------------------------------------------------

/**
 * The web version of the floating layer: a portal into `document.body`, so no ancestor clips the content and
 * React context still reaches it. RN `Modal` is not used, because on web it covers the page and traps focus,
 * which would end the hover that opened a tooltip and move focus away from its trigger.
 *
 * Only the content takes pointer events, so the page stays usable. A press outside the content and the anchor
 * dismisses the layer and still reaches its target. Escape dismisses it without also closing a `Modal` around
 * it. A scroll outside the content dismisses it too, because the content is placed in window coordinates and
 * would be left behind.
 */
function FloatingLayer({ open, onDismiss, anchorRef, children }: FloatingLayerProps) {
  const { mounted, progress, fade } = useOverlayPresence(open);
  const layerRef = useRef<React.ComponentRef<typeof View> | null>(null);

  // The listeners read the latest handler, so a new function on each render does not attach them again.
  const dismissRef = useRef(onDismiss);
  useEffect(() => {
    dismissRef.current = onDismiss;
  });

  useEffect(() => {
    if (!open || typeof document === 'undefined') return undefined;
    const dom = document;

    // The layer itself takes no pointer events, so a target inside it is a target inside the content.
    const handlePointerDown: WebListener = ({ target }) => {
      if (contains(layerRef.current, target) || contains(anchorRef?.current, target)) return;
      dismissRef.current();
    };
    // `keyup`, as the web `Modal` listens for it. Stopped here, in the capture phase, so one Escape closes
    // only the layer.
    const handleKeyUp: WebListener = (event) => {
      if (event.key !== 'Escape') return;
      event.stopPropagation();
      dismissRef.current();
    };
    const handleScroll: WebListener = ({ target }) => {
      if (contains(layerRef.current, target)) return;
      dismissRef.current();
    };

    dom.addEventListener('pointerdown', handlePointerDown, true);
    dom.addEventListener('keyup', handleKeyUp, true);
    dom.addEventListener('scroll', handleScroll, true);
    return () => {
      dom.removeEventListener('pointerdown', handlePointerDown, true);
      dom.removeEventListener('keyup', handleKeyUp, true);
      dom.removeEventListener('scroll', handleScroll, true);
    };
  }, [open, anchorRef]);

  const ctx = useMemo<OverlayContextValue>(() => ({ progress, fade }), [progress, fade]);

  if (!mounted || typeof document === 'undefined') return null;

  return createPortal(
    <OverlayProvider value={ctx}>
      <View ref={layerRef} style={styles.layer} pointerEvents="box-none">
        {children}
      </View>
    </OverlayProvider>,
    document.body,
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create({
  layer: {
    ...StyleSheet.absoluteFillObject,
    _web: {
      // Fixed, so window coordinates place the content. Above the web `Modal`, which sits at 9999.
      position: 'fixed',
      zIndex: 10000,
    },
  },
});

FloatingLayer.displayName = 'FloatingLayer';

export { FloatingLayer };
