/// Material Design Bottom Sheet
/// Overview: https://m3.material.io/components/bottom-sheets/overview
/// Specs: https://m3.material.io/components/bottom-sheets/specs
/// Guidelines: https://m3.material.io/components/bottom-sheets/guidelines
/// Accessibility: https://m3.material.io/components/bottom-sheets/accessibility

import React from 'react';
import type { LayoutChangeEvent, ScrollViewProps, StyleProp, ViewStyle } from 'react-native';
import { ScrollView, StyleSheet as NativeStyleSheet, useWindowDimensions, View } from 'react-native';
import { GestureDetector, type PanGestureConfig, usePanGesture } from 'react-native-gesture-handler';
import Animated, {
  clamp,
  type SharedValue,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles';
import { useAnimatedTheme } from 'react-native-unistyles/reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { Overlay, useOverlay } from '@/components/custom/overlay';
import { Pressable, type PressableProps, type TapEvent } from '@/components/custom/pressable';
import { type ShapeSpec, Surface } from '@/components/custom/surface';
import { PressTrigger } from '@/components/custom/trigger';
import { useControllableState } from '@/hooks/use-controllable-state';
import { useMotionConfig } from '@/hooks/use-motion-config';
import { type OverlayPresence, useOverlayPresence } from '@/hooks/use-overlay-presence';
import type { ElevationLevel } from '@/theme/elevation';
import { ContentReset } from '@/utilities/content-reset';
import { createComponentContext } from '@/utilities/create-component-context';
import { sheetMotion } from '@/utilities/sheet-motion';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** A standard sheet sits at the bottom of the page's content. A modal sheet floats above it on a scrim. */
type BottomSheetVariant = 'standard' | 'modal';

type BottomSheetProps = {
  /**
   * Controlled open state. When provided, the consumer owns it and updates it through `onOpenChange`.
   * Omit it to leave the sheet uncontrolled, opened by a `BottomSheetTrigger` and closed by a `BottomSheetClose`.
   */
  open?: boolean;

  /**
   * Initial open state of an uncontrolled sheet.
   * @default false
   */
  defaultOpen?: boolean;

  /**
   * Called with the next open state: a trigger, a close part, the drag handle, a drag, the scrim and the
   * hardware back button all use it.
   */
  onOpenChange?: (open: boolean) => void;

  /** A `BottomSheetTrigger` (anywhere under the sheet) and a `BottomSheetView`. */
  children?: React.ReactNode;
};

type BottomSheetTriggerProps = PressableProps & {
  /**
   * Renders the one child as the trigger, with the press and `aria-expanded` merged into it, instead of a
   * `Pressable` around the children. The child must spread its unknown props onto its root, as `Button`
   * and `IconButton` do.
   * @default false
   */
  asChild?: boolean;
};

type BottomSheetCloseProps = PressableProps & {
  /**
   * Renders the one child as the close button, with the press merged into it, instead of a `Pressable`
   * around the children. The child must spread its unknown props onto its root, as `Button` and
   * `IconButton` do.
   * @default false
   */
  asChild?: boolean;
};

type BottomSheetViewProps = {
  /**
   * A modal sheet floats on a scrim at the bottom of the window. A standard sheet renders where the view is
   * written and takes height from the column it sits in. The content above runs under its top corners.
   * @default 'modal'
   */
  variant?: BottomSheetVariant;

  /**
   * The heights the sheet rests at, as fractions of the window height (0 to 1). They are sorted from the smallest,
   * and none is taller than the window less the top margin. When omitted, the sheet fits its
   * `BottomSheetContent`: it opens at no more than half the window and expands to the content's height. Without
   * a `BottomSheetContent` it uses `[0.5, 1]`.
   */
  snapPoints?: number[];

  /**
   * Controlled height, as an index into the heights from the smallest. When provided, update it through
   * `onSnapIndexChange`.
   */
  snapIndex?: number;

  /**
   * The height an uncontrolled sheet opens at, as an index into the heights from the smallest. It applies again
   * each time the sheet opens, except when the sheet reopens before its close animation has ended.
   * @default 0
   */
  defaultSnapIndex?: number;

  /** Called with the next index when the drag handle or a drag moves the sheet to another height. */
  onSnapIndexChange?: (index: number) => void;

  /**
   * Names the sheet for a screen reader.
   * @default 'Bottom sheet'
   */
  accessibilityLabel?: string;

  /**
   * Style applied to the container for background, padding and layout. Its `width` and `maxWidth` size the sheet.
   * The height follows the snap points, and the corners are the spec's.
   */
  style?: StyleProp<ViewStyle>;

  /** Style applied to the scrim after its own. Modal variant only. */
  scrimStyle?: StyleProp<ViewStyle>;

  /**
   * Accessibility label of the scrim, which is a button that closes the sheet. Modal variant only.
   * @default 'Close bottom sheet'
   */
  scrimLabel?: string;

  /** The sheet's parts, rendered in the order written. */
  children?: React.ReactNode;
};

/** A handle cannot be disabled: leave it out of a sheet that should not be resized. */
type BottomSheetDragHandleProps = Omit<PressableProps, 'style' | 'children' | 'disabled'> & {
  /**
   * Names the handle for a screen reader.
   * @default 'Resize sheet'
   */
  accessibilityLabel?: string;

  /** Style applied to the touch target around the indicator. */
  style?: StyleProp<ViewStyle>;

  /** Style applied to the indicator bar. */
  indicatorStyle?: StyleProp<ViewStyle>;
};

type BottomSheetContentProps = Pick<ScrollViewProps, 'children'> & {
  /** Style applied to the scrollable area. */
  style?: StyleProp<ViewStyle>;
};

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

/** What `BottomSheet` shares with the trigger, the close parts and the view. */
type BottomSheetContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const [BottomSheetProvider, useBottomSheet] = createComponentContext<BottomSheetContextValue>('BottomSheet');

/** What the open sheet shares with the drag handle and the content. */
type BottomSheetViewContextValue = {
  /** The drag that resizes and dismisses the sheet. The drag handle attaches it. */
  dragGesture: ReturnType<typeof usePanGesture>;
  /** Moves to the next height, and closes the sheet after the tallest. */
  cycle: () => void;
  /** Tells the sheet it has a drag handle, so a second one can be reported. Returns what undoes it. */
  registerHandle: () => () => void;
  /** Tells the sheet it has a scrollable content to fit. Returns what undoes it. */
  registerContent: () => () => void;
  /** Reports the height of the scrollable area. */
  setViewportHeight: (height: number) => void;
  /** Reports the height of what scrolls inside it. */
  setContentHeight: (height: number) => void;
};

const [BottomSheetViewProvider, useBottomSheetView] =
  createComponentContext<BottomSheetViewContextValue>('BottomSheetView');

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

/** The widest a bottom sheet gets (M3 measurements). */
const CONTAINER_MAX_WIDTH = 640;
/** The distance the tallest sheet keeps from the top of the window (M3 measurements). */
const TOP_MARGIN = 72;
/** A window wider than this gets the wide margins (M3 measurements). */
const WIDE_WINDOW_WIDTH = 640;
/** The top and side margins of a sheet in a wide window (M3 measurements). */
const WIDE_MARGIN = 56;
/** A sheet that fits its content opens at no more than this fraction of the window (M3 visibility). */
const INITIAL_MAX_FRACTION = 0.5;
/** The heights of a sheet that has neither snap points nor a content to fit. */
const DEFAULT_SNAP_POINTS = [INITIAL_MAX_FRACTION, 1];

const DRAG_HANDLE_WIDTH = 32;
const DRAG_HANDLE_HEIGHT = 4;
/** Padding above and below the handle (M3 measurements), which makes its touch target 48dp tall. */
const DRAG_HANDLE_VERTICAL_PADDING = 22;
/** md.comp.sheet.bottom.docked.drag-handle.opacity. */
const DRAG_HANDLE_OPACITY = 0.4;

/** How far ahead a released drag is projected from its velocity, in seconds. */
const RELEASE_PROJECTION = 0.2;
/** A drag projected below this fraction of the smallest height closes the sheet. */
const DISMISS_FRACTION = 0.5;
/** A measured height that moves by less than this is pixel rounding, not new content. */
const MEASURE_TOLERANCE = 2;
/** Room above a standard sheet, inside its clipping view, for the shadow. */
const SHADOW_ROOM = 8;

/** md.comp.sheet.bottom.docked.container.shape: md.sys.shape.corner.extra-large.top. */
const CONTAINER_CORNER = 'xlarge';
const CONTAINER_SHAPE: ShapeSpec = {
  topStart: CONTAINER_CORNER,
  topEnd: CONTAINER_CORNER,
  bottomStart: 'none',
  bottomEnd: 'none',
};
/** md.comp.sheet.bottom.docked.standard.container.elevation and .modal.container.elevation: level 1. */
const CONTAINER_ELEVATION: ElevationLevel = 1;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

type SnapInput = {
  snapPoints: number[] | undefined;
  /** `null` until the sheet knows whether it has a `BottomSheetContent`. */
  hasContent: boolean | null;
  /** The height that shows all of the content, or `null` before it is measured. */
  fitHeight: number | null;
  windowHeight: number;
  maxHeight: number;
};

/** The heights the sheet rests at, smallest first, or `null` while the content is still being measured. */
function getSnapHeights({ snapPoints, hasContent, fitHeight, windowHeight, maxHeight }: SnapInput): number[] | null {
  let heights: number[];

  if (snapPoints?.length || hasContent === false) {
    const fractions = snapPoints?.length ? snapPoints : DEFAULT_SNAP_POINTS;
    heights = fractions.map((fraction) => Math.min(fraction * windowHeight, maxHeight));
  } else {
    if (hasContent === null || fitHeight === null) return null;
    heights = [Math.min(fitHeight, windowHeight * INITIAL_MAX_FRACTION, maxHeight), Math.min(fitHeight, maxHeight)];
  }

  // Two heights that come out the same are one stop, so the handle never "moves" to where the sheet already is.
  return Array.from(new Set(heights.map(Math.round))).sort((a, b) => a - b);
}

type MeasureInput = {
  /** Whether a `BottomSheetContent` is in the sheet. */
  hasContent: boolean;
  /** Where the sheet's own height is written for the worklets. */
  measuredHeight: SharedValue<number>;
};

/**
 * The height that shows all of a sheet's content: everything around the scrollable area, plus what scrolls.
 *
 * The three heights arrive in separate layout events, so they are read together one frame later. While the sheet
 * is resized, the area around the content stays the same size and the result does not change, so nothing re-renders.
 */
function useFitHeight({ hasContent, measuredHeight }: MeasureInput) {
  const [fitHeight, setFitHeight] = React.useState<number | null>(null);
  /** The last layout readings. `around` is the sheet's height outside the scrollable area. */
  const sizes = React.useRef<{ sheet: number; viewport: number; content: number | null; around: number | null }>({
    sheet: 0,
    viewport: 0,
    content: null,
    around: null,
  });
  const frame = React.useRef<number | null>(null);

  const measure = React.useCallback(() => {
    if (frame.current !== null) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = null;
      const { sheet, viewport, content } = sizes.current;
      if (sheet <= 0 || content === null) return;
      // A scrollable area squeezed to nothing says nothing about the room around it, so the last reading stands.
      // Without that, content that arrives in a sheet already sized to its handle would find no room and stay hidden.
      if (viewport > 0 || content === 0) sizes.current.around = sheet - viewport;
      const { around } = sizes.current;
      if (around === null) return;
      const next = Math.round(around + content);
      setFitHeight((prev) => (prev !== null && Math.abs(prev - next) < MEASURE_TOLERANCE ? prev : next));
    });
  }, []);

  React.useEffect(
    () => () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      // So a measurement can be scheduled again if the effect runs a second time.
      frame.current = null;
    },
    [],
  );

  const setSheetHeight = React.useCallback((height: number) => {
    measuredHeight.value = height;
    sizes.current.sheet = height;
    measure();
  }, [measuredHeight, measure]);

  const setViewportHeight = React.useCallback((height: number) => {
    sizes.current.viewport = height;
    measure();
  }, [measure]);

  const setContentHeight = React.useCallback((height: number) => {
    sizes.current.content = height;
    measure();
  }, [measure]);

  return { fitHeight: hasContent ? fitHeight : null, setSheetHeight, setViewportHeight, setContentHeight };
}

// ---------------------------------------------------------------------------
// BottomSheet
// ---------------------------------------------------------------------------

/**
 * **M3 Bottom sheet.** Owns the open state and shares it with its parts. It renders no UI itself.
 *
 * Put a `BottomSheetTrigger` (optional) and a `BottomSheetView` under it. The trigger stays in the page, and the
 * view is the sheet that opens. Without a trigger, control it with `open` and `onOpenChange`.
 *
 * @example
 * ```tsx
 * <BottomSheet>
 *   <BottomSheetTrigger asChild>
 *     <Button><ButtonLabel>Share</ButtonLabel></Button>
 *   </BottomSheetTrigger>
 *   <BottomSheetView>
 *     <BottomSheetDragHandle />
 *     <BottomSheetContent>…</BottomSheetContent>
 *   </BottomSheetView>
 * </BottomSheet>
 * ```
 */
function BottomSheet({ open: openProp, defaultOpen = false, onOpenChange, children }: BottomSheetProps) {
  const [open, setOpen] = useControllableState({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });

  const ctx = React.useMemo<BottomSheetContextValue>(() => ({ open, setOpen }), [open, setOpen]);

  return <BottomSheetProvider value={ctx}>{children}</BottomSheetProvider>;
}

// ---------------------------------------------------------------------------
// BottomSheetTrigger
// ---------------------------------------------------------------------------

/**
 * Opens the sheet. With `asChild`, wrap the button that should do it; the child keeps its own
 * `accessibilityLabel`, and an `onPress` on it runs before the sheet opens.
 *
 * @example
 * ```tsx
 * <BottomSheetTrigger asChild>
 *   <Button><ButtonLabel>Share</ButtonLabel></Button>
 * </BottomSheetTrigger>
 * ```
 */
function BottomSheetTrigger({ children, ...props }: BottomSheetTriggerProps) {
  const { open, setOpen } = useBottomSheet();

  return (
    <PressTrigger aria-expanded={open} action={() => setOpen(true)} {...props}>
      {children}
    </PressTrigger>
  );
}

// ---------------------------------------------------------------------------
// BottomSheetClose
// ---------------------------------------------------------------------------

/**
 * Closes the sheet. Place it around a button in the sheet. With `asChild`, the child keeps its own look and
 * label, and an `onPress` on it runs before the sheet closes.
 *
 * @example
 * ```tsx
 * <BottomSheetClose asChild>
 *   <IconButton accessibilityLabel="Close bottom sheet"><IconButtonIcon name="close" /></IconButton>
 * </BottomSheetClose>
 * ```
 */
function BottomSheetClose({ children, ...props }: BottomSheetCloseProps) {
  const { setOpen } = useBottomSheet();

  return (
    <PressTrigger action={() => setOpen(false)} {...props}>
      {children}
    </PressTrigger>
  );
}

// ---------------------------------------------------------------------------
// BottomSheetView
// ---------------------------------------------------------------------------

/**
 * The sheet that opens. It renders nothing while the sheet is closed, and stays until the close animation ends.
 *
 * A modal sheet floats above the app, so where the view is written does not matter. A standard sheet renders
 * where the view is written: make it the last child of a column, below the content it shortens. That content runs
 * 28dp under the sheet, behind its rounded corners, so give it that much padding at the end.
 *
 * The parts render where they are written, so write them in the order they should appear.
 */
function BottomSheetView({ variant = 'modal', scrimStyle, scrimLabel, ...props }: BottomSheetViewProps) {
  if (__DEV__ && variant === 'standard' && (scrimStyle !== undefined || scrimLabel !== undefined)) {
    console.warn('BottomSheetView: a standard sheet has no scrim, so "scrimStyle" and "scrimLabel" have no effect.');
  }

  const { open, setOpen } = useBottomSheet();
  const dismiss = React.useCallback(() => setOpen(false), [setOpen]);

  if (variant === 'standard') {
    return <StandardBottomSheet {...props} />;
  }

  return (
    <Overlay open={open} onDismiss={dismiss} scrimStyle={scrimStyle} scrimLabel={scrimLabel ?? 'Close bottom sheet'}>
      <ModalBottomSheet {...props} />
    </Overlay>
  );
}

// ---------------------------------------------------------------------------
// ModalBottomSheet and StandardBottomSheet (internal): where the presence comes from
// ---------------------------------------------------------------------------

type SheetProps = Omit<BottomSheetViewProps, 'variant' | 'scrimStyle' | 'scrimLabel'>;

function ModalBottomSheet(props: SheetProps) {
  const { progress, fade } = useOverlay();
  return <BottomSheetBody variant="modal" progress={progress} fade={fade} {...props} />;
}

function StandardBottomSheet(props: SheetProps) {
  const { open } = useBottomSheet();
  const { mounted, progress, fade } = useOverlayPresence(open);

  if (!mounted) return null;

  return <BottomSheetBody variant="standard" progress={progress} fade={fade} {...props} />;
}

// ---------------------------------------------------------------------------
// BottomSheetBody (internal): heights, drag and motion, shared by both variants
// ---------------------------------------------------------------------------

type BottomSheetBodyProps = SheetProps &
  Pick<OverlayPresence, 'progress' | 'fade'> & {
    variant: BottomSheetVariant;
  };

/**
 * It mounts when the sheet opens and stays until the close animation ends, so an uncontrolled height starts again
 * from `defaultSnapIndex` on the next opening, unless that comes before the end.
 */
function BottomSheetBody({
  variant,
  progress,
  fade,
  snapPoints,
  snapIndex: snapIndexProp,
  defaultSnapIndex = 0,
  onSnapIndexChange,
  accessibilityLabel = 'Bottom sheet',
  style,
  children,
}: BottomSheetBodyProps) {
  const { open, setOpen } = useBottomSheet();
  const isModal = variant === 'modal';
  const motion = useMotionConfig('default');
  const animatedTheme = useAnimatedTheme();
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();

  const isWide = windowWidth > WIDE_WINDOW_WIDTH;
  const maxHeight = windowHeight - (isWide ? WIDE_MARGIN : TOP_MARGIN);

  /** The snap height the sheet has, or 0 while it still takes the height of its content. */
  const height = useSharedValue(0);
  /** How far the sheet is dragged below its smallest height. */
  const dragOffset = useSharedValue(0);
  /** The height the sheet is laid out at. */
  const measuredHeight = useSharedValue(0);
  const dragStart = useSharedValue(0);
  const isDragging = useSharedValue(false);

  // `null` until the first commit is over: a content registers in its layout effect, which runs before this one.
  const [contentCount, setContentCount] = React.useState<number | null>(null);
  React.useLayoutEffect(() => setContentCount((count) => count ?? 0), []);
  const hasContent = contentCount === null ? null : contentCount > 0;

  const handleCount = React.useRef(0);
  const registerHandle = React.useCallback(() => {
    handleCount.current += 1;
    if (__DEV__ && handleCount.current > 1) {
      console.warn('BottomSheetView: a sheet takes one BottomSheetDragHandle, because they share one drag gesture.');
    }
    return () => {
      handleCount.current -= 1;
    };
  }, []);

  if (__DEV__ && contentCount !== null && contentCount > 1) {
    console.warn('BottomSheetView: a sheet takes one BottomSheetContent, which is what it fits its height to.');
  }
  if (__DEV__ && snapPoints?.some((point) => point <= 0 || point > 1)) {
    console.warn('BottomSheetView: "snapPoints" are fractions of the window height, above 0 and at most 1.');
  }

  const registerContent = React.useCallback(() => {
    setContentCount((count) => (count ?? 0) + 1);
    return () => setContentCount((count) => (count ?? 1) - 1);
  }, []);

  const { fitHeight, setSheetHeight, setViewportHeight, setContentHeight } = useFitHeight({
    hasContent: hasContent === true,
    measuredHeight,
  });

  // Keyed on the values, so an inline `snapPoints` array does not rebuild the gesture on every render.
  const heightsKey = getSnapHeights({ snapPoints, hasContent, fitHeight, windowHeight, maxHeight })?.join(' ');
  const heights = React.useMemo(() => heightsKey?.split(' ').map(Number) ?? null, [heightsKey]);

  const [requestedIndex, setSnapIndex] = useControllableState({
    value: snapIndexProp,
    defaultValue: defaultSnapIndex,
    onChange: onSnapIndexChange,
  });
  if (__DEV__ && !Number.isInteger(requestedIndex)) {
    console.warn('BottomSheetView: "snapIndex" and "defaultSnapIndex" are whole numbers.');
  }
  const index = heights ? clamp(Math.round(requestedIndex), 0, heights.length - 1) : 0;
  const target = heights?.[index];

  // Counts ended drags, so the sheet returns to where its state says even when a parent declines the change.
  const [endedDrags, setEndedDrags] = React.useState(0);
  const isSized = React.useRef(false);

  React.useEffect(() => {
    // A closing sheet leaves from where it is, and a height that changes under a finger waits for the release.
    if (!open || target === undefined || isDragging.value) return;
    if (!isSized.current) {
      // The first height is taken as is: the presence motion is what brings the sheet in.
      isSized.current = true;
      height.value = target;
      return;
    }
    height.value = withSpring(target, motion.spatial.value);
    dragOffset.value = withSpring(0, motion.spatial.value);
  }, [open, target, endedDrags, height, dragOffset, isDragging, motion.spatial]);

  /** Brings the sheet back in line with its state after a drag. */
  const settle = React.useCallback(() => setEndedDrags((count) => count + 1), []);

  /** Where a released drag ended: the index of a height, or `null` to close. */
  const release = React.useCallback((next: number | null) => {
    if (next === null) setOpen(false);
    else setSnapIndex(next);
    settle();
  }, [setOpen, setSnapIndex, settle]);

  const dragConfig = React.useMemo<PanGestureConfig>(
    () => ({
      enabled: open && heights !== null,
      onActivate: () => {
        'worklet';
        isDragging.value = true;
        dragStart.value = height.value - dragOffset.value;
      },
      onUpdate: (e) => {
        'worklet';
        if (!heights) return;
        const smallest = heights[0] ?? 0;
        const tallest = heights[heights.length - 1] ?? smallest;
        const dragged = dragStart.value - e.translationY;
        // Down to the smallest height the sheet resizes. Below it, it keeps that height and moves off screen.
        height.value = clamp(dragged, smallest, tallest);
        dragOffset.value = Math.max(0, smallest - dragged);
      },
      onDeactivate: (e) => {
        'worklet';
        isDragging.value = false;
        // A drag the system cancelled is no release: it chooses nothing.
        if (e.canceled || !heights) {
          scheduleOnRN(settle);
          return;
        }
        const smallest = heights[0] ?? 0;
        const tallest = heights[heights.length - 1] ?? smallest;
        const projected = height.value - dragOffset.value - e.velocityY * RELEASE_PROJECTION;

        if (projected < smallest * DISMISS_FRACTION) {
          scheduleOnRN(release, null);
          return;
        }

        let nearest = 0;
        for (let i = 1; i < heights.length; i++) {
          if (Math.abs(projected - (heights[i] ?? 0)) < Math.abs(projected - (heights[nearest] ?? 0))) nearest = i;
        }
        // The finger's velocity carries into whichever value it was moving. A height grows as the finger goes up,
        // and past the tallest height it was moving neither.
        const isOffScreen = dragOffset.value > 0;
        const isPastTallest = dragStart.value - e.translationY > tallest;
        height.value = withSpring(heights[nearest] ?? smallest, {
          ...motion.spatial.value,
          velocity: isOffScreen || isPastTallest ? 0 : -e.velocityY,
        });
        dragOffset.value = withSpring(0, { ...motion.spatial.value, velocity: isOffScreen ? e.velocityY : 0 });
        scheduleOnRN(release, nearest);
      },
    }),
    [open, heights, release, settle, height, dragOffset, dragStart, isDragging, motion.spatial],
  );
  const dragGesture = usePanGesture(dragConfig);

  const cycle = React.useCallback(() => {
    if (!heights) return;
    if (index + 1 >= heights.length) setOpen(false);
    else setSnapIndex(index + 1);
  }, [heights, index, setOpen, setSnapIndex]);

  const viewCtx = React.useMemo<BottomSheetViewContextValue>(
    () => ({ dragGesture, cycle, registerHandle, registerContent, setViewportHeight, setContentHeight }),
    [dragGesture, cycle, registerHandle, registerContent, setViewportHeight, setContentHeight],
  );

  /** The sheet's height on screen: the snap height once there is one, and until then what it is laid out at. */
  const sheetHeight = useDerivedValue(() => {
    // The clamp holds a spring's overshoot inside the window.
    return height.value > 0 ? clamp(height.value, 0, maxHeight) : measuredHeight.value;
  });

  // `height` is a layout property on purpose: the scrollable area has to end where the sheet's visible part does.
  const heightStyle = useAnimatedStyle(() => (height.value > 0 ? { height: sheetHeight.value } : {}));

  const modalStyle = useAnimatedStyle(() => {
    const { position, opacity } = sheetMotion(progress.value, fade.value, motion.reducedMotion);
    // Until the sheet is measured it moves by the window's height, which keeps it off screen.
    const distance = sheetHeight.value || windowHeight;
    // The offset is clamped: a spring overshooting upwards would open a gap at the window edge.
    const translateY = Math.max(0, dragOffset.value) + (1 - position) * distance;
    return { opacity, transform: [{ translateY }] };
  });

  // `height` and `marginTop` are layout properties on purpose: the content above a standard sheet reflows around it.
  const standardStyle = useAnimatedStyle(() => {
    const { position, opacity } = sheetMotion(progress.value, fade.value, motion.reducedMotion);
    const visible = Math.max(0, sheetHeight.value * position - Math.max(0, dragOffset.value));
    // The content above runs under the corners, which would otherwise show whatever is behind the column. The
    // overlap is never more than what is visible, so the sheet takes no negative room as it comes and goes.
    const overlap = Math.min(visible, animatedTheme.value.shape[CONTAINER_CORNER]);
    return { opacity, height: visible + SHADOW_ROOM, marginTop: -(SHADOW_ROOM + overlap) };
  });

  const handleLayout = (e: LayoutChangeEvent) => setSheetHeight(e.nativeEvent.layout.height);

  // The width limits go on the view around the Surface, so the shadow is as wide as the sheet.
  const flatStyle = NativeStyleSheet.flatten(style);
  const frameSize = { width: flatStyle?.width ?? '100%', maxWidth: flatStyle?.maxWidth ?? CONTAINER_MAX_WIDTH };

  const sheet = (
    <View
      style={frameSize}
      onLayout={handleLayout}
      role="dialog"
      aria-modal={isModal}
      accessibilityViewIsModal={isModal}
      accessibilityLabel={accessibilityLabel}
    >
      {/* Static container: no Pressable above it, so Surface draws its rest shape and elevation, and takes no focus ring. */}
      <Surface
        shape={CONTAINER_SHAPE}
        elevation={CONTAINER_ELEVATION}
        focus={false}
        style={[styles.container(maxHeight), style, styles.fill, heightStyle]}
      >
        <ContentReset>{children}</ContentReset>
      </Surface>
    </View>
  );

  const sideMargin = isWide ? WIDE_MARGIN : 0;

  return (
    <BottomSheetViewProvider value={viewCtx}>
      {isModal ? (
        <View style={styles.modalAnchor(sideMargin)} pointerEvents="box-none">
          <Animated.View style={[styles.modalFrame, modalStyle]} pointerEvents="box-none">
            {sheet}
          </Animated.View>
        </View>
      ) : (
        <Animated.View style={[styles.standardFrame, standardStyle]} pointerEvents="box-none">
          {/* Out of the frame's flow: inside a frame that grows from nothing, an unsized sheet would measure 0. */}
          <View style={styles.standardSheet(sideMargin)} pointerEvents="box-none">
            {sheet}
          </View>
        </Animated.View>
      )}
    </BottomSheetViewProvider>
  );
}

// ---------------------------------------------------------------------------
// BottomSheetDragHandle
// ---------------------------------------------------------------------------

/**
 * The bar at the top of a sheet. Dragging it resizes the sheet, and dragging it far enough down closes it. A press
 * moves to the next height, and closes the sheet after the tallest, so resizing never depends on a drag.
 */
function BottomSheetDragHandle({
  accessibilityLabel = 'Resize sheet',
  style,
  indicatorStyle,
  onPress,
  ...props
}: BottomSheetDragHandleProps) {
  const { dragGesture, cycle, registerHandle } = useBottomSheetView();

  React.useLayoutEffect(() => registerHandle(), [registerHandle]);

  const handlePress = (e: TapEvent) => {
    onPress?.(e);
    cycle();
  };

  return (
    <GestureDetector gesture={dragGesture}>
      <View>
        <Pressable
          style={[styles.handleTarget, style]}
          onPress={handlePress}
          speed="fast"
          accessibilityRole="button"
          accessibilityLabel={accessibilityLabel}
          {...props}
        >
          {/* The Surface draws the focus ring around the bar. The bar's opacity is on a child, so the ring keeps its own. */}
          <Surface shape="full" style={styles.handle}>
            <View style={[styles.indicator, indicatorStyle]} />
          </Surface>
        </Pressable>
      </View>
    </GestureDetector>
  );
}

// ---------------------------------------------------------------------------
// BottomSheetContent
// ---------------------------------------------------------------------------

/** The scrolling body of a sheet. A sheet without `snapPoints` takes its height from it. */
function BottomSheetContent({ style, children }: BottomSheetContentProps) {
  const { registerContent, setViewportHeight, setContentHeight } = useBottomSheetView();

  React.useLayoutEffect(() => registerContent(), [registerContent]);

  return (
    <ScrollView
      style={[styles.scrollContent, style]}
      contentContainerStyle={styles.scrollContentContainer}
      onLayout={(e) => setViewportHeight(e.nativeEvent.layout.height)}
      onContentSizeChange={(_, height) => setContentHeight(height)}
      showsVerticalScrollIndicator
      bounces={false}
      nestedScrollEnabled
    >
      {children}
    </ScrollView>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create((theme, rt) => ({
  // Fills the overlay and puts the sheet at the bottom. It clips the sheet while it is off screen.
  modalAnchor: (sideMargin: number) => ({
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    paddingHorizontal: sideMargin,
    overflow: 'hidden',
  }),

  modalFrame: {
    alignItems: 'center',
  },

  // A standard sheet's outer view: it clips the sheet while it grows, and leaves room above it for the shadow.
  standardFrame: {
    alignSelf: 'stretch',
    overflow: 'hidden',
  },

  standardSheet: (sideMargin: number) => ({
    position: 'absolute',
    top: SHADOW_ROOM,
    left: sideMargin,
    right: sideMargin,
    alignItems: 'center',
  }),

  // Applied to the Surface's inner view. Surface owns the corners.
  container: (maxHeight: number) => ({
    // md.comp.sheet.bottom.docked.container.color.
    backgroundColor: theme.scheme.surfaceContainerLow,
    maxHeight,
  }),

  // After the consumer's style: the view around the Surface already has the consumer's width.
  fill: {
    width: '100%',
    maxWidth: '100%',
  },

  handleTarget: {
    height: DRAG_HANDLE_VERTICAL_PADDING * 2 + DRAG_HANDLE_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },

  handle: {
    width: DRAG_HANDLE_WIDTH,
    height: DRAG_HANDLE_HEIGHT,
  },

  indicator: {
    flex: 1,
    // md.comp.sheet.bottom.docked.drag-handle.color.
    backgroundColor: theme.scheme.onSurfaceVariant,
    opacity: DRAG_HANDLE_OPACITY,
  },

  // The basis is the content's own height, so an unsized sheet is as tall as its content and a sized one fills.
  scrollContent: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 'auto',
  },

  scrollContentContainer: {
    paddingBottom: rt.insets.bottom,
  },
}));

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

BottomSheet.displayName = 'BottomSheet';
BottomSheetTrigger.displayName = 'BottomSheetTrigger';
BottomSheetClose.displayName = 'BottomSheetClose';
BottomSheetView.displayName = 'BottomSheetView';
ModalBottomSheet.displayName = 'ModalBottomSheet';
StandardBottomSheet.displayName = 'StandardBottomSheet';
BottomSheetBody.displayName = 'BottomSheetBody';
BottomSheetDragHandle.displayName = 'BottomSheetDragHandle';
BottomSheetContent.displayName = 'BottomSheetContent';

export type {
  BottomSheetCloseProps,
  BottomSheetContentProps,
  BottomSheetDragHandleProps,
  BottomSheetProps,
  BottomSheetTriggerProps,
  BottomSheetVariant,
  BottomSheetViewProps,
};
export {
  BottomSheet,
  BottomSheetClose,
  BottomSheetContent,
  BottomSheetDragHandle,
  BottomSheetTrigger,
  BottomSheetView,
  useBottomSheet,
};
