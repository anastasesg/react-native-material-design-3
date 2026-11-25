/// Material Design Side Sheets
/// Overview: https://m3.material.io/components/side-sheets/overview
/// Specs: https://m3.material.io/components/side-sheets/specs
/// Guidelines: https://m3.material.io/components/side-sheets/guidelines
/// Accessibility: https://m3.material.io/components/side-sheets/accessibility

import React from 'react';
import type { LayoutChangeEvent, ScrollViewProps, StyleProp, ViewStyle } from 'react-native';
import { ScrollView, StyleSheet as NativeStyleSheet, View } from 'react-native';
import Animated, { clamp, useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { StyleSheet, UnistylesRuntime } from 'react-native-unistyles';

import { Overlay, useOverlay } from '@/components/custom/overlay';
import type { PressableProps } from '@/components/custom/pressable';
import { type ShapeSpec, Surface } from '@/components/custom/surface';
import { PressTrigger } from '@/components/custom/trigger';
import { Divider } from '@/components/ui/divider';
import { IconButton, IconButtonIcon, type IconButtonProps } from '@/components/ui/icon-button';
import { Text } from '@/components/ui/text';
import { useControllableState } from '@/hooks/use-controllable-state';
import { useMotionConfig } from '@/hooks/use-motion-config';
import { useOverlayPresence } from '@/hooks/use-overlay-presence';
import type { ElevationLevel } from '@/theme/elevation';
import { createComponentContext } from '@/utilities/create-component-context';
import { type ComponentDefaults, Defaults } from '@/utilities/defaults';
import { EdgesAmbient } from '@/utilities/edges';
import { SeamScopeReset } from '@/utilities/seam-scope';
import { SelectionAmbient } from '@/utilities/selection';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** A standard sheet sits beside the page's content. A modal sheet floats above it on a scrim. */
type SideSheetVariant = 'standard' | 'modal';

type SideSheetProps = {
  /**
   * Controlled open state. When provided, the consumer owns it and updates it through `onOpenChange`.
   * Omit it to leave the sheet uncontrolled, opened by a `SideSheetTrigger` and closed by a `SideSheetClose`.
   */
  open?: boolean;

  /**
   * Initial open state of an uncontrolled sheet.
   * @default false
   */
  defaultOpen?: boolean;

  /** Called with the next open state: a trigger, a close part, the scrim and the hardware back button all use it. */
  onOpenChange?: (open: boolean) => void;

  /** A `SideSheetTrigger` (anywhere under the sheet) and a `SideSheetView`. */
  children?: React.ReactNode;
};

type SideSheetTriggerProps = PressableProps & {
  /**
   * Renders the one child as the trigger, with the press and `aria-expanded` merged into it, instead of a
   * `Pressable` around the children. The child must spread its unknown props onto its root, as `Button`
   * and `IconButton` do.
   * @default false
   */
  asChild?: boolean;
};

type SideSheetCloseProps = PressableProps & {
  /**
   * Renders the one child as the close button, with the press merged into it, instead of a `Pressable`
   * around the children. The child must spread its unknown props onto its root, as `Button` and
   * `IconButton` do.
   * @default false
   */
  asChild?: boolean;
};

type SideSheetViewProps = {
  /**
   * A modal sheet floats on a scrim at the end edge of the window. A standard sheet renders where the view is
   * written and takes width from the row it sits in.
   * @default 'modal'
   */
  variant?: SideSheetVariant;

  /**
   * Names the sheet for a screen reader.
   * @default 'Side sheet'
   */
  accessibilityLabel?: string;

  /** Style applied to the container for size, background, padding and layout. Its corners follow the variant. */
  style?: StyleProp<ViewStyle>;

  /** Style applied to the scrim after its own. Modal variant only. */
  scrimStyle?: StyleProp<ViewStyle>;

  /**
   * Accessibility label of the scrim, which is a button that closes the sheet. Modal variant only.
   * @default 'Close side sheet'
   */
  scrimLabel?: string;

  /** The sheet's parts, rendered in the order written. */
  children?: React.ReactNode;
};

type SideSheetHeaderProps = {
  /** The header row: a `SideSheetBack`, a `SideSheetHeadline` and a `SideSheetClose`, in the order written. */
  children?: React.ReactNode;
};

type SideSheetHeadlineProps = {
  /** The sheet's title. */
  children: React.ReactNode;
};

type SideSheetBackProps = IconButtonProps & {
  /**
   * Names the button for a screen reader.
   * @default 'Go back'
   */
  accessibilityLabel?: string;

  /**
   * The button's content.
   * @default <IconButtonIcon name="arrow_back" />
   */
  children?: React.ReactNode;
};

type SideSheetContentProps = Pick<ScrollViewProps, 'children'> & {
  /** Style applied to the scrollable content area. */
  style?: StyleProp<ViewStyle>;
};

type SideSheetActionsProps = {
  /**
   * Whether to show a divider above the actions area.
   * @default false
   */
  showDivider?: boolean;

  /** The action buttons. */
  children?: React.ReactNode;
};

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

/** What `SideSheet` shares with the trigger, the close parts and the view. */
type SideSheetContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const [SideSheetProvider, useSideSheet] = createComponentContext<SideSheetContextValue>('SideSheet');

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

/** md.comp.sheet.side.docked.container.width. */
const CONTAINER_WIDTH = 256;
/** The widest a side sheet gets (M3 measurements). */
const CONTAINER_MAX_WIDTH = 400;
/** The width of the vertical `Divider` before a standard sheet. */
const DIVIDER_WIDTH = 1;
const HORIZONTAL_PADDING = 24;
/** The header's start padding when it starts with the back button. */
const START_PADDING_WITH_ICON = 16;
const TOP_ELEMENT_GAP = 12;
const ACTIONS_HEIGHT = 72;
const ACTIONS_TOP_PADDING = 16;
const ACTIONS_BOTTOM_PADDING = 24;
const ACTIONS_GAP = 8;

/** md.comp.sheet.side.docked.container.shape (none) and md.comp.sheet.side.docked.modal.container.shape (large.start). */
const CONTAINER_SHAPE: Record<SideSheetVariant, ShapeSpec> = {
  standard: 'none',
  modal: { topStart: 'large', bottomStart: 'large', topEnd: 'none', bottomEnd: 'none' },
};

/** md.comp.sheet.side.docked.standard.container.elevation and .modal.container.elevation. */
const CONTAINER_ELEVATION: Record<SideSheetVariant, ElevationLevel> = { standard: 0, modal: 1 };

// The header's back and close buttons are standard icon buttons. A prop on a button still wins. A module-level
// constant, so nothing is allocated per render.
const HEADER_DEFAULTS: Partial<ComponentDefaults> = { iconButton: { size: 'small', variant: 'standard' } };

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * The width a sheet should have before it is measured, so it does not jump when the measurement arrives:
 * a numeric `style` width, else the spec's.
 */
function expectedWidth(style: StyleProp<ViewStyle>): number {
  const width = NativeStyleSheet.flatten(style)?.width;
  return typeof width === 'number' ? Math.min(width, CONTAINER_MAX_WIDTH) : CONTAINER_WIDTH;
}

/**
 * How far in a sheet is (0 to 1) and how opaque, from the presence values.
 *
 * The position is the lower of the two: the spatial spring on the way in, and on the way out the effects spring,
 * which is what unmounts the sheet, so the sheet is never removed half way. It is clamped, because an overshoot
 * would open a gap at the window edge. Under reduced motion the sheet does not move and only fades.
 */
function sheetMotion(progress: number, fade: number, reducedMotion: boolean) {
  'worklet';
  if (reducedMotion) return { position: 1, opacity: clamp(fade, 0, 1) };
  return { position: clamp(Math.min(progress, fade), 0, 1), opacity: 1 };
}

// ---------------------------------------------------------------------------
// SideSheet
// ---------------------------------------------------------------------------

/**
 * **M3 Side sheet.** Owns the open state and shares it with its parts. It renders no UI itself.
 *
 * Put a `SideSheetTrigger` (optional) and a `SideSheetView` under it. The trigger stays in the page, and the
 * view is the sheet that opens. Without a trigger, control it with `open` and `onOpenChange`.
 *
 * @example
 * ```tsx
 * <SideSheet>
 *   <SideSheetTrigger asChild>
 *     <Button><ButtonLabel>Filters</ButtonLabel></Button>
 *   </SideSheetTrigger>
 *   <SideSheetView>
 *     <SideSheetHeader>
 *       <SideSheetHeadline>Filters</SideSheetHeadline>
 *       <SideSheetClose asChild>
 *         <IconButton accessibilityLabel="Close side sheet"><IconButtonIcon name="close" /></IconButton>
 *       </SideSheetClose>
 *     </SideSheetHeader>
 *     <SideSheetContent>…</SideSheetContent>
 *   </SideSheetView>
 * </SideSheet>
 * ```
 */
function SideSheet({ open: openProp, defaultOpen = false, onOpenChange, children }: SideSheetProps) {
  const [open, setOpen] = useControllableState({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });

  const ctx = React.useMemo<SideSheetContextValue>(() => ({ open, setOpen }), [open, setOpen]);

  return <SideSheetProvider value={ctx}>{children}</SideSheetProvider>;
}

// ---------------------------------------------------------------------------
// SideSheetTrigger
// ---------------------------------------------------------------------------

/**
 * Opens the sheet. With `asChild`, wrap the button that should do it; the child keeps its own
 * `accessibilityLabel`, and an `onPress` on it runs before the sheet opens.
 *
 * @example
 * ```tsx
 * <SideSheetTrigger asChild>
 *   <Button><ButtonLabel>Filters</ButtonLabel></Button>
 * </SideSheetTrigger>
 * ```
 */
function SideSheetTrigger({ children, ...props }: SideSheetTriggerProps) {
  const { open, setOpen } = useSideSheet();

  return (
    <PressTrigger aria-expanded={open} action={() => setOpen(true)} {...props}>
      {children}
    </PressTrigger>
  );
}

// ---------------------------------------------------------------------------
// SideSheetClose
// ---------------------------------------------------------------------------

/**
 * Closes the sheet. Place it around the header's close button or an action. With `asChild`, the child keeps
 * its own look and label, and an `onPress` on it runs before the sheet closes.
 *
 * @example
 * ```tsx
 * <SideSheetClose asChild>
 *   <IconButton accessibilityLabel="Close side sheet"><IconButtonIcon name="close" /></IconButton>
 * </SideSheetClose>
 * ```
 */
function SideSheetClose({ children, ...props }: SideSheetCloseProps) {
  const { setOpen } = useSideSheet();

  return (
    <PressTrigger action={() => setOpen(false)} {...props}>
      {children}
    </PressTrigger>
  );
}

// ---------------------------------------------------------------------------
// SideSheetView
// ---------------------------------------------------------------------------

/**
 * The sheet that opens. It renders nothing while the sheet is closed, and stays until the close animation ends.
 *
 * A modal sheet floats above the app, so where the view is written does not matter. A standard sheet renders
 * where the view is written: make it the last child of a row, beside the content it narrows.
 *
 * The parts render where they are written, so write them in the order they should appear.
 */
function SideSheetView({
  variant = 'modal',
  accessibilityLabel = 'Side sheet',
  style,
  scrimStyle,
  scrimLabel,
  children,
}: SideSheetViewProps) {
  if (__DEV__ && variant === 'standard' && (scrimStyle !== undefined || scrimLabel !== undefined)) {
    console.warn('SideSheetView: a standard sheet has no scrim, so "scrimStyle" and "scrimLabel" have no effect.');
  }

  const { open, setOpen } = useSideSheet();
  const dismiss = React.useCallback(() => setOpen(false), [setOpen]);
  const initialWidth = expectedWidth(style);

  const body = (
    <SideSheetBody variant={variant} accessibilityLabel={accessibilityLabel} style={style}>
      {children}
    </SideSheetBody>
  );

  if (variant === 'standard') {
    return (
      <StandardSideSheet open={open} initialWidth={initialWidth}>
        {body}
      </StandardSideSheet>
    );
  }

  return (
    <Overlay open={open} onDismiss={dismiss} scrimStyle={scrimStyle} scrimLabel={scrimLabel ?? 'Close side sheet'}>
      <ModalSideSheet initialWidth={initialWidth}>{body}</ModalSideSheet>
    </Overlay>
  );
}

// ---------------------------------------------------------------------------
// ModalSideSheet (internal): slides in from the end edge inside the overlay
// ---------------------------------------------------------------------------

type SheetFrameProps = {
  /** The width to move by until the sheet is measured. */
  initialWidth: number;
  children: React.ReactNode;
};

function ModalSideSheet({ initialWidth, children }: SheetFrameProps) {
  const { progress, fade } = useOverlay();
  const { reducedMotion } = useMotionConfig('fast');
  const width = useSharedValue(initialWidth);
  // A transform does not mirror in RTL, where the end edge is on the left.
  const direction = UnistylesRuntime.rtl ? -1 : 1;

  const handleLayout = (e: LayoutChangeEvent) => {
    width.value = e.nativeEvent.layout.width;
  };

  const animatedStyle = useAnimatedStyle(() => {
    const { position, opacity } = sheetMotion(progress.value, fade.value, reducedMotion);
    return { opacity, transform: [{ translateX: (1 - position) * width.value * direction }] };
  });

  return (
    <View style={sheetStyles.modalAnchor} pointerEvents="box-none">
      <Animated.View onLayout={handleLayout} style={[sheetStyles.row, animatedStyle]}>
        {children}
      </Animated.View>
    </View>
  );
}

// ---------------------------------------------------------------------------
// StandardSideSheet (internal): grows from the end of its row
// ---------------------------------------------------------------------------

function StandardSideSheet({ open, initialWidth, children }: SheetFrameProps & { open: boolean }) {
  const { mounted, progress, fade } = useOverlayPresence(open);
  const { reducedMotion } = useMotionConfig('fast');
  const width = useSharedValue(initialWidth + DIVIDER_WIDTH);

  const handleLayout = (e: LayoutChangeEvent) => {
    width.value = e.nativeEvent.layout.width;
  };

  // `width` is a layout property on purpose: the content beside a standard sheet has to reflow around it.
  const animatedStyle = useAnimatedStyle(() => {
    const { position, opacity } = sheetMotion(progress.value, fade.value, reducedMotion);
    return { opacity, width: width.value * position };
  });

  if (!mounted) return null;

  return (
    <Animated.View style={[sheetStyles.clip, animatedStyle]}>
      {/* Keeps the sheet's own width while the view around it grows, and reports it. */}
      <View style={sheetStyles.row} onLayout={handleLayout}>
        <Divider orientation="vertical" />
        {children}
      </View>
    </Animated.View>
  );
}

// ---------------------------------------------------------------------------
// SideSheetBody (internal): the named container, shared by both variants
// ---------------------------------------------------------------------------

type SideSheetBodyProps = Pick<SideSheetViewProps, 'style' | 'children'> & {
  variant: SideSheetVariant;
  accessibilityLabel: string;
};

function SideSheetBody({ variant, accessibilityLabel, style, children }: SideSheetBodyProps) {
  const isModal = variant === 'modal';
  sheetStyles.useVariants({ variant });

  return (
    // A row, so the Surface's outer view stretches to the sheet's height.
    <View
      style={sheetStyles.row}
      role="dialog"
      aria-modal={isModal}
      accessibilityViewIsModal={isModal}
      accessibilityLabel={accessibilityLabel}
    >
      {/* Static container: no Pressable above it, so Surface draws its rest shape and elevation, and takes no focus ring. */}
      <Surface
        shape={CONTAINER_SHAPE[variant]}
        elevation={CONTAINER_ELEVATION[variant]}
        focus={false}
        style={[sheetStyles.container, style]}
      >
        {/* The sheet's seam and selection are not its content's: reset so a nested Button or IconButton stands alone. */}
        <EdgesAmbient reset value={{}}>
          <SelectionAmbient reset value={{}}>
            <SeamScopeReset>{children}</SeamScopeReset>
          </SelectionAmbient>
        </EdgesAmbient>
      </Surface>
    </View>
  );
}

// ---------------------------------------------------------------------------
// SideSheetHeader
// ---------------------------------------------------------------------------

/**
 * The header row of a sheet. Icon buttons in it are small and standard unless a prop says otherwise.
 * Its parts sit in the order written.
 */
function SideSheetHeader({ children }: SideSheetHeaderProps) {
  return (
    <Defaults value={HEADER_DEFAULTS}>
      <View style={sheetStyles.header}>{children}</View>
    </Defaults>
  );
}

// ---------------------------------------------------------------------------
// SideSheetHeadline
// ---------------------------------------------------------------------------

/** The sheet's title, in title large. It takes the free width of the header. */
function SideSheetHeadline({ children }: SideSheetHeadlineProps) {
  return (
    <Text variant="title" size="large" style={sheetStyles.headline} numberOfLines={1} accessibilityRole="header">
      {children}
    </Text>
  );
}

// ---------------------------------------------------------------------------
// SideSheetBack
// ---------------------------------------------------------------------------

/**
 * The back icon button at the start of the header. It only calls `onPress`: wrap it in a `SideSheetClose`
 * with `asChild` when going back should close the sheet.
 */
function SideSheetBack({ style, accessibilityLabel = 'Go back', children, ...props }: SideSheetBackProps) {
  return (
    <IconButton style={[sheetStyles.back, style]} accessibilityLabel={accessibilityLabel} {...props}>
      {children ?? <IconButtonIcon name="arrow_back" />}
    </IconButton>
  );
}

// ---------------------------------------------------------------------------
// SideSheetContent
// ---------------------------------------------------------------------------

/** The scrolling body of a sheet. */
function SideSheetContent({ style, children }: SideSheetContentProps) {
  return (
    <ScrollView
      style={[sheetStyles.scrollContent, style]}
      contentContainerStyle={sheetStyles.scrollContentContainer}
      showsVerticalScrollIndicator
      bounces={false}
    >
      {children}
    </ScrollView>
  );
}

// ---------------------------------------------------------------------------
// SideSheetActions
// ---------------------------------------------------------------------------

/** The action row at the bottom of a sheet. Wrap a button in a `SideSheetClose` when it should close the sheet. */
function SideSheetActions({ showDivider = false, children }: SideSheetActionsProps) {
  return (
    <>
      {showDivider && <Divider />}
      <View style={sheetStyles.actions}>{children}</View>
    </>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const sheetStyles = StyleSheet.create((theme, rt) => ({
  // Fills the overlay and puts the sheet at the end edge. It clips the sheet while it is off screen.
  modalAnchor: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },

  row: {
    flexDirection: 'row',
  },

  // A standard sheet's outer view: as tall as its row, and it clips the sheet while it grows.
  clip: {
    flexDirection: 'row',
    height: '100%',
    overflow: 'hidden',
  },

  // Applied to the Surface's inner view, which fills the height. Surface owns the corners.
  container: {
    flex: 1,
    width: CONTAINER_WIDTH,
    maxWidth: CONTAINER_MAX_WIDTH,
    variants: {
      variant: {
        // md.comp.sheet.side.docked.standard.container.color.
        standard: {
          backgroundColor: theme.scheme.surface,
        },
        // md.comp.sheet.side.docked.modal.container.color.
        modal: {
          backgroundColor: theme.scheme.surfaceContainerLow,
        },
      },
    },
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    // The headline takes the free width. Without one, the buttons gather at the end, apart from a back button.
    justifyContent: 'flex-end',
    gap: TOP_ELEMENT_GAP,
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingTop: Math.max(rt.insets.top, HORIZONTAL_PADDING),
    paddingBottom: TOP_ELEMENT_GAP,
  },

  back: {
    // Brings the header's start padding down to the one the spec gives a header that starts with an icon.
    marginStart: START_PADDING_WITH_ICON - HORIZONTAL_PADDING,
    marginEnd: 'auto',
  },

  headline: {
    flex: 1,
    // md.comp.sheet.side.docked.headline.color.
    color: theme.scheme.onSurfaceVariant,
  },

  scrollContent: {
    flex: 1,
  },

  scrollContentContainer: {
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingBottom: rt.insets.bottom + HORIZONTAL_PADDING,
  },

  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: ACTIONS_HEIGHT,
    paddingTop: ACTIONS_TOP_PADDING,
    paddingBottom: Math.min(rt.insets.bottom, ACTIONS_BOTTOM_PADDING),
    paddingHorizontal: HORIZONTAL_PADDING,
    gap: ACTIONS_GAP,
  },
}));

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

SideSheet.displayName = 'SideSheet';
SideSheetTrigger.displayName = 'SideSheetTrigger';
SideSheetClose.displayName = 'SideSheetClose';
SideSheetView.displayName = 'SideSheetView';
ModalSideSheet.displayName = 'ModalSideSheet';
StandardSideSheet.displayName = 'StandardSideSheet';
SideSheetBody.displayName = 'SideSheetBody';
SideSheetHeader.displayName = 'SideSheetHeader';
SideSheetHeadline.displayName = 'SideSheetHeadline';
SideSheetBack.displayName = 'SideSheetBack';
SideSheetContent.displayName = 'SideSheetContent';
SideSheetActions.displayName = 'SideSheetActions';

export type {
  SideSheetActionsProps,
  SideSheetBackProps,
  SideSheetCloseProps,
  SideSheetContentProps,
  SideSheetHeaderProps,
  SideSheetHeadlineProps,
  SideSheetProps,
  SideSheetTriggerProps,
  SideSheetVariant,
  SideSheetViewProps,
};
export {
  SideSheet,
  SideSheetActions,
  SideSheetBack,
  SideSheetClose,
  SideSheetContent,
  SideSheetHeader,
  SideSheetHeadline,
  SideSheetTrigger,
  SideSheetView,
  useSideSheet,
};
