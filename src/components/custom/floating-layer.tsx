import type { ReactNode, RefObject } from 'react';
import { StyleSheet } from 'react-native-unistyles';

import { Overlay } from '@/components/custom/overlay';
import type { AnchorNode } from '@/hooks/use-anchor-rect';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** The props of both platform files: this one (native) and `floating-layer.web.tsx`. */
type FloatingLayerProps = {
  /** Whether the layer is open. It stays mounted until the exit animation ends. */
  open: boolean;

  /**
   * Called when the layer asks to close. Native: a press outside the content, or the hardware back button.
   * Web: a press outside the content and the anchor, Escape, or a scroll outside the content. The host
   * decides whether to close.
   */
  onDismiss: () => void;

  /** The node the content hangs from. On web a press on it is left to the node itself. Native ignores it. */
  anchorRef?: RefObject<AnchorNode | null>;

  /**
   * Native only: the accessibility label of the transparent area around the content, which is a button that
   * dismisses the layer.
   * @default 'Close'
   */
  dismissLabel?: string;

  /** The floating content. The layer fills the window, so position it absolutely, in window coordinates. */
  children?: ReactNode;
};

// ---------------------------------------------------------------------------
// FloatingLayer (native)
// ---------------------------------------------------------------------------

/**
 * The layer that content floating beside an element (a tooltip) is drawn in. It draws nothing of its own,
 * and the content animates itself from `useOverlay()`.
 *
 * On native it is the shared `Overlay` with a transparent scrim, so it is an RN `Modal`: while it is open, a
 * press outside the content only dismisses it and does not reach what is underneath. A portal host would lift
 * that limit, and the library has none yet. The web file does not block the page.
 *
 * @example
 * ```tsx
 * <FloatingLayer open={open} onDismiss={close} anchorRef={triggerRef}>
 *   <Bubble />   // positions itself, and reads `fade` and `progress` from `useOverlay()`
 * </FloatingLayer>
 * ```
 */
function FloatingLayer({ open, onDismiss, dismissLabel, children }: FloatingLayerProps) {
  return (
    <Overlay open={open} onDismiss={onDismiss} scrimLabel={dismissLabel} scrimStyle={styles.scrim}>
      {children}
    </Overlay>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create({
  scrim: {
    backgroundColor: 'transparent',
  },
});

FloatingLayer.displayName = 'FloatingLayer';

export type { FloatingLayerProps };
export { FloatingLayer };
