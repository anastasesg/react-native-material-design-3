import type React from 'react';
import { type LayoutChangeEvent, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { StyleSheet, UnistylesRuntime } from 'react-native-unistyles';

import { useOverlay } from '@/components/custom/overlay';
import { useMotionConfig } from '@/hooks/use-motion-config';
import { type OverlayPresence, useOverlayPresence } from '@/hooks/use-overlay-presence';
import { sheetMotion } from '@/utilities/sheet-motion';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** The logical side a sheet is anchored to, so RTL mirrors it. */
type SheetEdge = 'start' | 'end';

type ModalEdgeSheetProps = {
  /** The side of the overlay the sheet sits on and slides in from. */
  edge: SheetEdge;
  /** The width to move by until the sheet is measured. */
  initialWidth: number;
  /** The sheet, laid out in a row that is as tall as the overlay. */
  children: React.ReactNode;
};

type StandardEdgeSheetProps = Omit<ModalEdgeSheetProps, 'initialWidth'> & {
  /** Whether the sheet is open. It stays mounted until the exit animation ends. */
  open: boolean;
  /** The width the frame grows to. It is not measured, so pass the width the sheet will have. */
  width: number;
};

type StandardEdgeFrameProps = Omit<StandardEdgeSheetProps, 'open'> & Pick<OverlayPresence, 'progress' | 'fade'>;

// ---------------------------------------------------------------------------
// ModalEdgeSheet
// ---------------------------------------------------------------------------

/**
 * The frame of a modal side sheet or drawer: it puts its content at one edge of an `Overlay` and slides it in
 * from there, on the overlay's presence values. Under reduced motion the sheet only fades.
 *
 * @example
 * ```tsx
 * <Overlay open={open} onDismiss={dismiss}>
 *   <ModalEdgeSheet edge="start" initialWidth={360}>
 *     <Sheet />
 *   </ModalEdgeSheet>
 * </Overlay>
 * ```
 */
function ModalEdgeSheet({ edge, initialWidth, children }: ModalEdgeSheetProps) {
  const { progress, fade } = useOverlay();
  const { reducedMotion } = useMotionConfig('fast');
  const width = useSharedValue(initialWidth);
  // A transform does not mirror in RTL, where the start edge is on the right and the end edge on the left.
  const outward = (edge === 'end') !== UnistylesRuntime.rtl ? 1 : -1;

  styles.useVariants({ edge });

  const handleLayout = (e: LayoutChangeEvent) => {
    width.value = e.nativeEvent.layout.width;
  };

  const animatedStyle = useAnimatedStyle(() => {
    const { position, opacity } = sheetMotion(progress.value, fade.value, reducedMotion);
    return { opacity, transform: [{ translateX: (1 - position) * width.value * outward }] };
  });

  return (
    <View style={styles.anchor} pointerEvents="box-none">
      <Animated.View onLayout={handleLayout} style={[styles.row, animatedStyle]}>
        {children}
      </Animated.View>
    </View>
  );
}

// ---------------------------------------------------------------------------
// StandardEdgeSheet
// ---------------------------------------------------------------------------

/**
 * The frame of a standard side sheet or drawer: it sits in a row beside the page's content and grows from its
 * edge of that row, taking width from the content. It moves on the slow springs and renders nothing while closed.
 *
 * @example
 * ```tsx
 * <View style={{ flexDirection: 'row' }}>
 *   <StandardEdgeSheet open={open} edge="start" width={360}>
 *     <Sheet />
 *   </StandardEdgeSheet>
 *   <Page />
 * </View>
 * ```
 */
function StandardEdgeSheet({ open, ...props }: StandardEdgeSheetProps) {
  const { mounted, progress, fade } = useOverlayPresence(open, 'slow');

  if (!mounted) return null;

  return <StandardEdgeFrame progress={progress} fade={fade} {...props} />;
}

// ---------------------------------------------------------------------------
// StandardEdgeFrame (internal): the growing view, mounted with its animation
// ---------------------------------------------------------------------------

// Its own component, so the animated style is set up together with the view it moves, as in the modal frame.
function StandardEdgeFrame({ edge, width, children, progress, fade }: StandardEdgeFrameProps) {
  const { reducedMotion } = useMotionConfig('slow');

  styles.useVariants({ edge });

  // `width` is a layout property on purpose: the content beside a standard sheet has to reflow around it.
  const animatedStyle = useAnimatedStyle(() => {
    const { position, opacity } = sheetMotion(progress.value, fade.value, reducedMotion);
    return { opacity, width: width * position };
  });

  // The sheet keeps its own width while this view grows around it.
  return <Animated.View style={[styles.clip, animatedStyle]}>{children}</Animated.View>;
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create({
  // Fills the overlay and puts the sheet at its edge. It clips the sheet while it is off screen.
  anchor: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: 'row',
    overflow: 'hidden',

    variants: {
      edge: {
        start: { justifyContent: 'flex-start' },
        end: { justifyContent: 'flex-end' },
      },
    },
  },
  row: {
    flexDirection: 'row',
  },
  // A standard sheet's outer view: its row stretches it to the full height, and it clips the sheet while it
  // grows. The sheet keeps its far side against the content, so it appears to come in from its own edge.
  clip: {
    flexDirection: 'row',
    overflow: 'hidden',

    variants: {
      edge: {
        start: { justifyContent: 'flex-end' },
        end: { justifyContent: 'flex-start' },
      },
    },
  },
});

ModalEdgeSheet.displayName = 'ModalEdgeSheet';
StandardEdgeSheet.displayName = 'StandardEdgeSheet';
StandardEdgeFrame.displayName = 'StandardEdgeFrame';

export type { ModalEdgeSheetProps, SheetEdge, StandardEdgeSheetProps };
export { ModalEdgeSheet, StandardEdgeSheet };
