/// Material Design Tooltips
/// Overview: https://m3.material.io/components/tooltips/overview
/// Specs: https://m3.material.io/components/tooltips/specs
/// Guidelines: https://m3.material.io/components/tooltips/guidelines
/// Accessibility: https://m3.material.io/components/tooltips/accessibility

import { Children, type RefObject, useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { type LayoutChangeEvent, Platform, type StyleProp, View, type ViewProps, type ViewStyle } from 'react-native';
import Animated, { Extrapolation, interpolate, useAnimatedStyle } from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles';

import { FloatingLayer } from '@/components/custom/floating-layer';
import { useOverlay } from '@/components/custom/overlay';
import { HoistInteraction, type PressableProps } from '@/components/custom/pressable';
import { type ShapeSpec, Surface } from '@/components/custom/surface';
import { PressTrigger } from '@/components/custom/trigger';
import { Text, type TextProps } from '@/components/ui/text';
import { type AnchorNode, type AnchorRect, useAnchorRect, useTriggerRef } from '@/hooks/use-anchor-rect';
import { useControllableState } from '@/hooks/use-controllable-state';
import type { ElevationLevel } from '@/theme/elevation';
import { firstDefined } from '@/utilities/create-ambient';
import { createComponentContext } from '@/utilities/create-component-context';
import { type ComponentDefaults, Defaults, useDefaults } from '@/utilities/defaults';
import { EdgesAmbient } from '@/utilities/edges';
import { SeamScopeReset } from '@/utilities/seam-scope';
import { SelectionAmbient } from '@/utilities/selection';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** A plain tooltip labels an element. A rich tooltip explains it, with an optional subhead and actions. */
type TooltipVariant = 'plain' | 'rich';

/** The side of its trigger a tooltip prefers. It takes the other side when it does not fit on this one. */
type TooltipPlacement = 'top' | 'bottom';

/**
 * What keeps a transient tooltip open. The dismiss timer starts when the last of these lets go, so a pointer
 * that leaves a focused trigger does not close it.
 */
type TooltipHold = 'press' | 'trigger-hover' | 'trigger-focus' | 'content-hover' | 'content-focus';

type TooltipSize = { width: number; height: number };

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

/** What `Tooltip` shares with its parts. */
type TooltipContextValue = {
  variant: TooltipVariant;
  open: boolean;
  /** Whether the tooltip stays until the user engages elsewhere. Only a rich tooltip can. */
  persistent: boolean;
  /** The `nativeID` of the tooltip, which the open trigger's `aria-describedby` points at. */
  tooltipId: string;
  /** `undefined` while the trigger is being measured, `null` when there is nothing to measure. */
  anchor: AnchorRect | null | undefined;
  triggerRef: RefObject<AnchorNode | null>;
  /** The trigger hands the tooltip the node it is placed against. */
  setTrigger: (node: AnchorNode | null) => void;
  /** Opens the tooltip and closes any other open one. */
  show: () => void;
  /** Closes the tooltip now. */
  hide: () => void;
  /** Keeps a transient tooltip open until the matching `release`. */
  hold: (source: TooltipHold) => void;
  /** Lets go of a `hold`. When nothing holds a transient tooltip, it closes 1.5 seconds later. */
  release: (source: TooltipHold) => void;
};

const [TooltipProvider, useTooltip] = createComponentContext<TooltipContextValue>('Tooltip');

// ---------------------------------------------------------------------------
// Constants and helpers
// ---------------------------------------------------------------------------

/** M3 behavior: a transient tooltip vanishes 1.5 seconds after the user leaves the target area. */
const DISMISS_DELAY = 1500;

/** The distance a tooltip keeps from the safe area's edges: M3 moves it in 8dp steps to stay on screen. */
const WINDOW_MARGIN = 8;

/** The tooltip starts at this scale and grows from the trigger's side to 1. */
const START_SCALE = 0.8;

/** md.comp.plain-tooltip.max-height is 56dp: three body-small lines. A line limit lets a large font grow. */
const PLAIN_MAX_LINES = 3;

/** M3 permits up to two text buttons in a rich tooltip. */
const MAX_ACTIONS = 2;

/** md.comp.plain-tooltip.container.shape: extra-small. md.comp.rich-tooltip.container.shape: medium. */
const CONTAINER_SHAPE: Record<TooltipVariant, ShapeSpec> = { plain: 'xsmall', rich: 'medium' };

/** md.comp.rich-tooltip.container.elevation: level2. A plain tooltip has none. */
const CONTAINER_ELEVATION: Record<TooltipVariant, ElevationLevel> = { plain: 0, rich: 2 };

/** A plain tooltip sits above its trigger. A rich one sits below it, toward the end side. */
const DEFAULT_PLACEMENT: Record<TooltipVariant, TooltipPlacement> = { plain: 'top', rich: 'bottom' };

/**
 * The gap to the trigger. Plain: md.comp.plain-tooltip.gap.trigger-tooltip (4dp). M3 gives a rich tooltip no
 * token, so it keeps 8dp.
 */
const DEFAULT_OFFSET: Record<TooltipVariant, number> = { plain: 4, rich: 8 };

/** The actions of a rich tooltip are small text buttons: md.comp.rich-tooltip.action.label-text (label-large, primary). */
const ACTIONS_DEFAULTS: Partial<ComponentDefaults> = { button: { variant: 'text', size: 'small' } };

/** Every open tooltip's `hide`. Opening one from its trigger closes the rest, as M3 asks. */
const openTooltips = new Set<() => void>();

/**
 * Whether a focus event came from the keyboard. On web, a click or a tap focuses its target too, and that must
 * not open or hold a tooltip. `:focus-visible` tells them apart.
 */
function isKeyboardFocus({ target }: { target: unknown }): boolean {
  if (typeof target !== 'object' || target === null) return true;
  if (!('matches' in target) || typeof target.matches !== 'function') return true;
  return target.matches(':focus-visible') === true;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), Math.max(min, max));
}

type WindowFrame = {
  screen: { width: number; height: number };
  insets: { top: number; bottom: number; left: number; right: number };
  rtl: boolean;
};

type TooltipPosition = {
  variant: TooltipVariant;
  placement: TooltipPlacement;
  offset: number;
};

type Horizontal = { left: number; originX: 'left' | 'center' | 'right' };

/**
 * Where the tooltip sits across. A plain one is centered on its trigger. A rich one goes diagonally off the
 * trigger's end side, then off its start side, and is centered when neither fits.
 */
function placeHorizontally(
  rect: AnchorRect,
  width: number,
  variant: TooltipVariant,
  rtl: boolean,
  fits: (left: number) => boolean,
): Horizontal {
  const centered: Horizontal = { left: rect.x + rect.width / 2 - width / 2, originX: 'center' };
  if (variant === 'plain') return centered;

  const toRight: Horizontal = { left: rect.x + rect.width, originX: 'left' };
  const toLeft: Horizontal = { left: rect.x - width, originX: 'right' };
  const sides = rtl ? [toLeft, toRight] : [toRight, toLeft];
  return sides.find((side) => fits(side.left)) ?? centered;
}

/**
 * Where the tooltip goes: on the preferred side of the trigger, or the other when only that one fits, or the
 * roomier one when neither does. It is kept inside the safe area, and scales from the side nearest the trigger.
 * Until the trigger and the tooltip are measured it sits at the window's origin, hidden, where nothing
 * squeezes its width.
 */
function placeTooltip(
  anchor: AnchorRect | null | undefined,
  size: TooltipSize | null,
  { variant, placement, offset }: TooltipPosition,
  { screen, insets, rtl }: WindowFrame,
) {
  if (anchor === undefined || size === null) return { top: 0, start: 0 };

  const minTop = insets.top + WINDOW_MARGIN;
  const maxBottom = screen.height - insets.bottom - WINDOW_MARGIN;
  const minLeft = insets.left + WINDOW_MARGIN;
  const maxLeft = screen.width - insets.right - WINDOW_MARGIN - size.width;
  // With no trigger to measure, it sits at the top of the window.
  const rect = anchor ?? { x: screen.width / 2, y: minTop, width: 0, height: 0 };

  const room = { top: rect.y - minTop - offset, bottom: maxBottom - (rect.y + rect.height) - offset };
  const other: TooltipPlacement = placement === 'top' ? 'bottom' : 'top';
  const keepsSide = size.height <= room[placement] || (size.height > room[other] && room[placement] >= room[other]);
  const side = keepsSide ? placement : other;

  const preferredTop = side === 'top' ? rect.y - offset - size.height : rect.y + rect.height + offset;
  const top = clamp(preferredTop, minTop, maxBottom - size.height);

  const horizontal = placeHorizontally(rect, size.width, variant, rtl, (left) => left >= minLeft && left <= maxLeft);
  const left = clamp(horizontal.left, minLeft, maxLeft);

  return {
    top,
    // `start` counts from the right in RTL.
    start: rtl ? screen.width - left - size.width : left,
    // `transformOrigin` is physical, so it follows the side the tooltip took, in RTL too.
    transformOrigin: `${horizontal.originX} ${side === 'top' ? 'bottom' : 'top'}`,
  };
}

// ---------------------------------------------------------------------------
// Tooltip
// ---------------------------------------------------------------------------

type TooltipProps = {
  /**
   * `'plain'` labels an element. `'rich'` explains it and can hold a subhead and actions.
   * @default 'plain'
   */
  variant?: TooltipVariant;

  /** Controlled open state. Provide `onOpenChange` too, which every trigger and dismissal calls. */
  open?: boolean;

  /**
   * Initial open state when uncontrolled. A tooltip that starts open waits for the user: no timer runs until
   * they have been on it or its trigger. Use it with `persistent` to introduce a feature on a page.
   * @default false
   */
  defaultOpen?: boolean;

  /** Called when the tooltip opens or closes. */
  onOpenChange?: (open: boolean) => void;

  /**
   * The tooltip is opened and closed by pressing its trigger, hover and long press do not open it, and it stays
   * until the user engages elsewhere. For rich tooltips only. M3 says not to use it on an icon button.
   * @default false
   */
  persistent?: boolean;

  /** A `TooltipTrigger` and a `TooltipView`. */
  children?: React.ReactNode;
};

/**
 * **M3 tooltip.** A short label or explanation that hangs from an element.
 *
 * `Tooltip` owns the open state and the dismiss timer, and draws nothing. A `TooltipTrigger` wraps the element
 * the tooltip describes, and a `TooltipView` holds the content, which it places above or below the trigger.
 *
 * ## Opening and closing
 *
 * A transient tooltip opens on a long press (touch), or on hover and keyboard focus (web). It closes 1.5
 * seconds after the long press ends, or after pointer and focus have left both the trigger and the tooltip. A
 * press on the trigger closes it at once. A `persistent` rich tooltip toggles on press instead and has no timer.
 * Both close on a press elsewhere. Opening one from its trigger closes any other.
 *
 * ## Layer stack
 *
 * ```
 * TooltipView
 *   └─ FloatingLayer            ← native: transparent Modal. web: portal. presence
 *       └─ frame                ← placement, fade, scale, role="tooltip"
 *           └─ Surface          ← container shape and elevation
 *               └─ parts
 * ```
 *
 * @example
 * ```tsx
 * <Tooltip>
 *   <TooltipTrigger asChild>
 *     <IconButton accessibilityLabel="Settings">
 *       <IconButtonIcon name="settings" />
 *     </IconButton>
 *   </TooltipTrigger>
 *   <TooltipView>
 *     <TooltipSupportingText>Settings</TooltipSupportingText>
 *   </TooltipView>
 * </Tooltip>
 * ```
 */
function Tooltip({
  variant = 'plain',
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  persistent: persistentProp = false,
  children,
}: TooltipProps) {
  if (__DEV__ && persistentProp && variant === 'plain') {
    console.warn('Tooltip: only a rich tooltip can be persistent. "persistent" is ignored.');
  }
  const persistent = persistentProp && variant === 'rich';

  const [open, setOpen] = useControllableState({ value: openProp, defaultValue: defaultOpen, onChange: onOpenChange });
  const tooltipId = useId();
  const { anchor, triggerRef, setTrigger } = useAnchorRect(
    open,
    'Tooltip: there is no TooltipTrigger to place the tooltip against.',
  );

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const holds = useRef(new Set<TooltipHold>());
  // Also written by `show` and `hide`, so a hover that ends before the next render still sees the new state.
  const openRef = useRef(open);

  const cancelDismiss = useCallback(() => {
    if (timer.current === null) return;
    clearTimeout(timer.current);
    timer.current = null;
  }, []);

  const hide = useCallback(() => {
    cancelDismiss();
    holds.current.clear();
    openRef.current = false;
    setOpen(false);
  }, [cancelDismiss, setOpen]);

  const show = useCallback(() => {
    cancelDismiss();
    openTooltips.forEach((hideOther) => {
      if (hideOther !== hide) hideOther();
    });
    openRef.current = true;
    setOpen(true);
  }, [cancelDismiss, hide, setOpen]);

  const hold = useCallback(
    (source: TooltipHold) => {
      holds.current.add(source);
      cancelDismiss();
    },
    [cancelDismiss],
  );

  const release = useCallback(
    (source: TooltipHold) => {
      if (!holds.current.delete(source)) return;
      if (holds.current.size > 0 || !openRef.current || persistent) return;
      cancelDismiss();
      timer.current = setTimeout(hide, DISMISS_DELAY);
    },
    [persistent, cancelDismiss, hide],
  );

  // While open, the tooltip can be closed by the next one. A close from anywhere drops its timer and holds.
  useEffect(() => {
    openRef.current = open;
    if (!open) return undefined;
    const held = holds.current;
    openTooltips.add(hide);
    return () => {
      openTooltips.delete(hide);
      cancelDismiss();
      held.clear();
    };
  }, [open, hide, cancelDismiss]);

  // A timer started while the tooltip never got to open must not outlive it.
  useEffect(() => cancelDismiss, [cancelDismiss]);

  const ctx = useMemo<TooltipContextValue>(
    () => ({ variant, open, persistent, tooltipId, anchor, triggerRef, setTrigger, show, hide, hold, release }),
    [variant, open, persistent, tooltipId, anchor, triggerRef, setTrigger, show, hide, hold, release],
  );

  return <TooltipProvider value={ctx}>{children}</TooltipProvider>;
}

// ---------------------------------------------------------------------------
// TooltipTrigger
// ---------------------------------------------------------------------------

type TooltipTriggerProps = PressableProps & {
  /**
   * Renders the one child as the trigger instead of a `Pressable` around the children, and adds no view of its
   * own. The child must take `ref` and spread its unknown props onto its root, as `Button`, `IconButton` and
   * `FAB` do. A child that is not built on the library's `Pressable` has no `onLongPressOut`, so a long press
   * does not start the dismiss timer.
   * @default false
   */
  asChild?: boolean;
};

/**
 * The element a tooltip describes, and what the tooltip is placed against. Its handlers run along with the
 * ones on the child and on this part.
 */
function TooltipTrigger({
  ref,
  onLongPress,
  onLongPressOut,
  onHoverIn,
  onHoverOut,
  onFocus,
  onBlur,
  children,
  ...props
}: TooltipTriggerProps) {
  const { open, persistent, tooltipId, setTrigger, show, hide, hold, release } = useTooltip();
  const setRef = useTriggerRef(ref, setTrigger);
  const isWeb = Platform.OS === 'web';

  /** A transient tooltip opens and is held. A persistent one only answers a press. */
  const reveal = (source: TooltipHold) => {
    hold(source);
    show();
  };

  // Only what the tooltip uses is passed on: a long press handler changes how a press is recognized, and an
  // `undefined` ARIA prop would replace the one another trigger between this one and the element sets.
  const transientHandlers: Partial<PressableProps> = persistent
    ? { onLongPress, onLongPressOut, onHoverIn, onHoverOut, onFocus, onBlur }
    : {
        onLongPress: (e) => {
          onLongPress?.(e);
          reveal('press');
        },
        onLongPressOut: (e) => {
          onLongPressOut?.(e);
          release('press');
        },
        // Hover and focus open on web only: on native the tooltip is in a Modal, which would take both away.
        onHoverIn: (e) => {
          onHoverIn?.(e);
          if (isWeb) reveal('trigger-hover');
        },
        onHoverOut: (e) => {
          onHoverOut?.(e);
          release('trigger-hover');
        },
        onFocus: (e) => {
          onFocus?.(e);
          if (isWeb && isKeyboardFocus(e)) reveal('trigger-focus');
        },
        onBlur: (e) => {
          onBlur?.(e);
          release('trigger-focus');
        },
      };

  const togglePersistent = () => {
    if (open) hide();
    else show();
  };

  return (
    <PressTrigger
      {...props}
      {...transientHandlers}
      {...(persistent ? { 'aria-expanded': open } : undefined)}
      {...(isWeb && open ? { 'aria-describedby': tooltipId } : undefined)}
      ref={setRef}
      action={persistent ? togglePersistent : hide}
    >
      {children}
    </PressTrigger>
  );
}

// ---------------------------------------------------------------------------
// TooltipView
// ---------------------------------------------------------------------------

type TooltipViewProps = {
  /**
   * The side of the trigger the tooltip prefers. It takes the other side when it only fits there. When
   * omitted, a `Defaults` ambient supplies it first, as an app bar's slots do.
   * @default 'top' for a plain tooltip, 'bottom' for a rich one
   */
  placement?: TooltipPlacement;

  /**
   * The gap to the trigger, in dp. M3 asks for 8 under a plain tooltip whose trigger has no visible edge.
   * @default 4 for a plain tooltip, 8 for a rich one
   */
  offset?: number;

  /** Style applied to the tooltip's surface, for background, size and padding. Its corners follow the variant. */
  style?: StyleProp<ViewStyle>;

  /**
   * Native only: the accessibility label of the transparent area around the tooltip, which is a button that
   * closes it.
   * @default 'Close tooltip'
   */
  dismissLabel?: string;

  /** A plain tooltip takes `TooltipSupportingText`. A rich one can add `TooltipSubhead` and `TooltipActions`. */
  children?: React.ReactNode;
};

type TooltipPopupProps = Required<Pick<TooltipViewProps, 'placement' | 'offset'>> &
  Pick<TooltipViewProps, 'style' | 'children'>;

/** The open tooltip inside the floating layer: placed against the trigger, faded and scaled with its presence. */
function TooltipPopup({ placement, offset, style, children }: TooltipPopupProps) {
  const { variant, tooltipId, anchor, hold, release } = useTooltip();
  const { progress, fade } = useOverlay();
  const [size, setSize] = useState<TooltipSize | null>(null);

  const handleLayout = useCallback((event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    setSize((prev) => (prev && prev.width === width && prev.height === height ? prev : { width, height }));
  }, []);

  // Hidden until the tooltip has a place, so it never shows at one it then leaves.
  const ready = anchor !== undefined && size !== null;

  const presenceStyle = useAnimatedStyle(() => ({
    opacity: ready ? interpolate(fade.value, [0, 1], [0, 1], Extrapolation.CLAMP) : 0,
    transform: [{ scale: START_SCALE + (1 - START_SCALE) * progress.value }],
  }));

  styles.useVariants({ variant });

  // A pointer or the keyboard inside the tooltip keeps it open, as being on the trigger does.
  const webHandlers: ViewProps =
    Platform.OS === 'web'
      ? {
          onPointerEnter: () => hold('content-hover'),
          onPointerLeave: () => release('content-hover'),
          onFocus: (e) => {
            if (isKeyboardFocus(e)) hold('content-focus');
          },
          onBlur: () => release('content-focus'),
        }
      : {};

  return (
    <Animated.View
      nativeID={tooltipId}
      role="tooltip"
      accessibilityLiveRegion="polite"
      onLayout={handleLayout}
      style={[styles.frame(anchor, size, variant, placement, offset), presenceStyle]}
      {...webHandlers}
    >
      {/* Static container: no Pressable above it, so Surface draws its rest shape and elevation, and takes no focus ring. */}
      <Surface
        shape={CONTAINER_SHAPE[variant]}
        elevation={CONTAINER_ELEVATION[variant]}
        focus={false}
        style={[styles.container, style]}
      >
        {/* The tooltip's content stands alone: it takes no seam, selection or slot from a group around the trigger. */}
        <EdgesAmbient reset value={{}}>
          <SelectionAmbient reset value={{}}>
            <SeamScopeReset>{children}</SeamScopeReset>
          </SelectionAmbient>
        </EdgesAmbient>
      </Surface>
    </Animated.View>
  );
}

/**
 * The open tooltip, in the shared `FloatingLayer`. It renders nothing while the tooltip is closed.
 */
function TooltipView({
  placement: placementProp,
  offset: offsetProp,
  style,
  dismissLabel = 'Close tooltip',
  children,
}: TooltipViewProps) {
  const { variant, open, hide, triggerRef } = useTooltip();
  const defaults = useDefaults().tooltip;
  const placement = firstDefined(placementProp, defaults?.placement, DEFAULT_PLACEMENT[variant]);
  const offset = firstDefined(offsetProp, DEFAULT_OFFSET[variant]);

  // A button group hands its button's press progress to the next `Pressable` below. With the `tooltip`
  // shortcut that would also reach the layer's own, so a press outside the tooltip would move the button.
  return (
    <HoistInteraction value={null}>
      <FloatingLayer open={open} onDismiss={hide} anchorRef={triggerRef} dismissLabel={dismissLabel}>
        <TooltipPopup placement={placement} offset={offset} style={style}>
          {children}
        </TooltipPopup>
      </FloatingLayer>
    </HoistInteraction>
  );
}

// ---------------------------------------------------------------------------
// TooltipSubhead
// ---------------------------------------------------------------------------

type TooltipSubheadProps = Omit<TextProps, 'variant' | 'size'>;

/** The title of a rich tooltip. Keep it to one line. A plain tooltip has none. */
function TooltipSubhead({ style, ...props }: TooltipSubheadProps) {
  const { variant } = useTooltip();

  if (variant === 'plain') {
    if (__DEV__) console.warn('TooltipSubhead: a plain tooltip has no subhead. Use variant="rich".');
    return null;
  }

  return <Text variant="title" size="small" style={[styles.subhead, style]} {...props} />;
}

// ---------------------------------------------------------------------------
// TooltipSupportingText
// ---------------------------------------------------------------------------

type TooltipSupportingTextProps = Omit<TextProps, 'variant' | 'size'>;

/** The text of a tooltip. In a plain tooltip it is limited to three lines unless `numberOfLines` says otherwise. */
function TooltipSupportingText({ style, ...props }: TooltipSupportingTextProps) {
  const { variant } = useTooltip();
  const isPlain = variant === 'plain';
  styles.useVariants({ variant });

  return (
    <Text
      variant="body"
      size={isPlain ? 'small' : 'medium'}
      numberOfLines={isPlain ? PLAIN_MAX_LINES : undefined}
      style={[styles.supportingText, style]}
      {...props}
    />
  );
}

// ---------------------------------------------------------------------------
// TooltipActions
// ---------------------------------------------------------------------------

type TooltipActionsProps = ViewProps;

/**
 * The action row of a rich tooltip, for up to two buttons. Buttons in it are small text buttons unless a prop
 * says otherwise. A press on one does not close the tooltip: control `open`, or call `hide` from `useTooltip`.
 */
function TooltipActions({ style, children, ...props }: TooltipActionsProps) {
  const { variant } = useTooltip();

  if (variant === 'plain') {
    if (__DEV__) console.warn('TooltipActions: a plain tooltip has no actions. Use variant="rich".');
    return null;
  }

  if (__DEV__) {
    if (Children.toArray(children).length > MAX_ACTIONS) {
      console.warn('TooltipActions: M3 permits at most two buttons in a rich tooltip.');
    }
  }

  return (
    <Defaults value={ACTIONS_DEFAULTS}>
      <View style={[styles.actions, style]} {...props}>
        {children}
      </View>
    </Defaults>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create((theme, rt) => ({
  // The placed, animated box. It is absolute, so it is as wide as its content.
  frame: (
    anchor: AnchorRect | null | undefined,
    size: TooltipSize | null,
    variant: TooltipVariant,
    placement: TooltipPlacement,
    offset: number,
  ) => ({
    position: 'absolute' as const,
    ...placeTooltip(
      anchor,
      size,
      { variant, placement, offset },
      { screen: rt.screen, insets: rt.insets, rtl: rt.rtl },
    ),
  }),
  container: {
    variants: {
      variant: {
        // md.comp.plain-tooltip: inverse-surface, 40x24dp at least, 320dp at most, padding space50 by space100.
        plain: {
          backgroundColor: theme.scheme.inverseSurface,
          minWidth: 40,
          minHeight: 24,
          maxWidth: 320,
          paddingVertical: 4,
          paddingHorizontal: 8,
          justifyContent: 'center',
          alignItems: 'center',
        },
        // md.comp.rich-tooltip: surface-container, padding 12 top, 8 bottom, 16 sides. M3 gives it no widths.
        rich: {
          backgroundColor: theme.scheme.surfaceContainer,
          minWidth: 200,
          maxWidth: 320,
          paddingTop: 12,
          paddingBottom: 8,
          paddingHorizontal: 16,
        },
      },
    },
  },
  // md.comp.rich-tooltip.subhead.color: on-surface-variant, title-small.
  subhead: {
    color: theme.scheme.onSurfaceVariant,
    marginBottom: 4,
  },
  supportingText: {
    variants: {
      variant: {
        // md.comp.plain-tooltip.supporting-text.color: inverse-on-surface.
        plain: { color: theme.scheme.inverseOnSurface },
        // md.comp.rich-tooltip.supporting-text.color: on-surface-variant.
        rich: { color: theme.scheme.onSurfaceVariant },
      },
    },
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    marginTop: 12,
  },
}));

Tooltip.displayName = 'Tooltip';
TooltipTrigger.displayName = 'TooltipTrigger';
TooltipPopup.displayName = 'TooltipPopup';
TooltipView.displayName = 'TooltipView';
TooltipSubhead.displayName = 'TooltipSubhead';
TooltipSupportingText.displayName = 'TooltipSupportingText';
TooltipActions.displayName = 'TooltipActions';

export type {
  TooltipActionsProps,
  TooltipPlacement,
  TooltipProps,
  TooltipSubheadProps,
  TooltipSupportingTextProps,
  TooltipTriggerProps,
  TooltipVariant,
  TooltipViewProps,
};
export { Tooltip, TooltipActions, TooltipSubhead, TooltipSupportingText, TooltipTrigger, TooltipView, useTooltip };
