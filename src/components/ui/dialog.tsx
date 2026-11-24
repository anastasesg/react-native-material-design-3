/// Material Design Dialog
/// Overview: https://m3.material.io/components/dialogs/overview
/// Specs: https://m3.material.io/components/dialogs/specs
/// Guidelines: https://m3.material.io/components/dialogs/guidelines
/// Accessibility: https://m3.material.io/components/dialogs/accessibility

import React from 'react';
import type { ScrollViewProps, StyleProp, ViewProps, ViewStyle } from 'react-native';
import { ScrollView, View } from 'react-native';
import Animated, { Extrapolation, interpolate, useAnimatedStyle } from 'react-native-reanimated';
import { StyleSheet } from 'react-native-unistyles';

import { Overlay, useOverlay } from '@/components/custom/overlay';
import { Pressable, type PressableProps, type TapEvent } from '@/components/custom/pressable';
import { Surface } from '@/components/custom/surface';
import { Divider } from '@/components/ui/divider';
import { Icon, type IconProps } from '@/components/ui/icon';
import { Text, type TextProps } from '@/components/ui/text';
import { useControllableState } from '@/hooks/use-controllable-state';
import { childGuard } from '@/utilities/children';
import { createComponentContext } from '@/utilities/create-component-context';
import { type ComponentDefaults, Defaults } from '@/utilities/defaults';
import { EdgesAmbient } from '@/utilities/edges';
import { SeamScopeReset } from '@/utilities/seam-scope';
import { SelectionAmbient } from '@/utilities/selection';
import { Slot } from '@/utilities/slot';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** Dialog variant. The full-screen one is for compact windows, and a basic dialog suits the larger ones. */
type DialogVariant = 'basic' | 'full-screen';

type DialogProps = {
  /**
   * Controlled open state. When provided, the consumer owns it and updates it through `onOpenChange`.
   * Omit it to leave the dialog uncontrolled, opened by a `DialogTrigger` and closed by a `DialogClose`.
   */
  open?: boolean;

  /**
   * Initial open state of an uncontrolled dialog.
   * @default false
   */
  defaultOpen?: boolean;

  /** Called with the next open state: a trigger, a close part, the scrim and the hardware back button all use it. */
  onOpenChange?: (open: boolean) => void;

  /** A `DialogTrigger` (anywhere under the dialog) and a `DialogView`. */
  children?: React.ReactNode;
};

type DialogTriggerProps = PressableProps & {
  /**
   * Renders the one child as the trigger, with the press and `aria-expanded` merged into it, instead of a
   * `Pressable` around the children. The child must spread its unknown props onto its root, as `Button`
   * and `IconButton` do.
   * @default false
   */
  asChild?: boolean;
};

type DialogCloseProps = PressableProps & {
  /**
   * Renders the one child as the close button, with the press merged into it, instead of a `Pressable`
   * around the children. The child must spread its unknown props onto its root, as `Button` and
   * `IconButton` do.
   * @default false
   */
  asChild?: boolean;
};

type DialogViewProps = {
  /**
   * Basic is a centered card on a scrim. Full-screen fills the window with a header, and suits compact windows.
   * @default 'basic'
   */
  variant?: DialogVariant;

  /**
   * Names the dialog for a screen reader. When omitted, the `DialogHeadline` names it.
   * Pass one when the dialog has no headline.
   */
  accessibilityLabel?: string;

  /** Style applied to the container for size, background, padding and layout. Its corners follow the variant. */
  style?: StyleProp<ViewStyle>;

  /** Style applied to the scrim after its own. */
  scrimStyle?: StyleProp<ViewStyle>;

  /**
   * Accessibility label of the scrim, which is a button that closes the dialog.
   * @default 'Close dialog'
   */
  scrimLabel?: string;

  /** The dialog's parts, rendered in the order written. */
  children?: React.ReactNode;
};

type DialogIconProps = Omit<IconProps, 'size' | 'color'>;

type DialogHeadlineProps = Omit<TextProps, 'variant' | 'size'>;

type DialogDescriptionProps = Omit<TextProps, 'variant' | 'size'>;

type DialogContentProps = Omit<ScrollViewProps, 'style' | 'contentContainerStyle'> & {
  /** Style applied to the scrolled content, for padding and layout. */
  style?: StyleProp<ViewStyle>;
};

type DialogDividerProps = {
  /** Style applied to the divider. */
  style?: StyleProp<ViewStyle>;
};

type DialogActionsProps = ViewProps;

type DialogHeaderProps = ViewProps;

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

/** What `Dialog` shares with the trigger, the close parts and the view. */
type DialogContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const [DialogProvider, useDialog] = createComponentContext<DialogContextValue>('Dialog');

/** What `DialogView` shares with its parts. */
type DialogViewContextValue = {
  variant: DialogVariant;
  /** Whether a `DialogIcon` is mounted. A basic dialog centers its headline then. */
  hasIcon: boolean;
  /** Counts a `DialogIcon` while it is mounted, and returns what stops counting it. */
  registerIcon: () => () => void;
  /** The `nativeID` of the headline, which `aria-labelledby` on the container points at. */
  headlineId: string;
};

const [DialogViewProvider, useDialogView] = createComponentContext<DialogViewContextValue>('DialogView');

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

// md.comp.dialog.container.*: the basic container.
const BASIC_MIN_WIDTH = 280;
const BASIC_MAX_WIDTH = 560;
/** md.comp.dialog.container.elevation: md.sys.elevation.level3. */
const BASIC_ELEVATION = 3;
/** md.comp.dialog.container.shape: md.sys.shape.corner.extra-large. */
const BASIC_SHAPE = 'xlarge';
/** Padding on every side of the basic container. */
const BASIC_PADDING = 24;
/** The distance a basic dialog keeps from the window edge (the 56dp margin of the spec's positioning zone). */
const ANCHOR_MARGIN = 56;
/** The basic container starts at this scale and grows to 1 as it opens. */
const BASIC_START_SCALE = 0.9;

/** md.comp.dialog.with-icon.icon.size. */
const ICON_SIZE = 24;
/** Padding between the icon and the headline. */
const ICON_GAP = 16;
/** Padding between the headline and the body. */
const HEADLINE_GAP = 16;
/** Padding between the body and the actions. */
const ACTIONS_MARGIN_TOP = 24;
/** Padding between the buttons of the action row. */
const ACTIONS_GAP = 8;
/** Vertical space around a divider. */
const DIVIDER_MARGIN = 8;

// md.comp.full-screen-dialog.*: the full-screen container and its header.
const FULL_SCREEN_MAX_WIDTH = 560;
/** md.comp.full-screen-dialog.header.container.height. */
const FULL_SCREEN_HEADER_HEIGHT = 56;
const FULL_SCREEN_HEADER_PADDING = 8;
const FULL_SCREEN_HEADER_GAP = 4;
const FULL_SCREEN_CONTENT_PADDING = 24;

// Actions are text buttons. Set on the action row and the full-screen header, where the library places its own
// buttons, not on the root, so a consumer's buttons in the content keep their own look. A prop on a button
// still wins. Module-level constants, so nothing is allocated per render.
const ACTIONS_DEFAULTS: Partial<ComponentDefaults> = { button: { variant: 'text' } };
// The full-screen header also holds the close button, which M3 draws as a standard icon button.
const HEADER_DEFAULTS: Partial<ComponentDefaults> = {
  button: { variant: 'text' },
  iconButton: { variant: 'standard' },
};

// ---------------------------------------------------------------------------
// Dialog
// ---------------------------------------------------------------------------

/**
 * **M3 Dialog.** Owns the open state and shares it with its parts. It renders no UI itself.
 *
 * Put a `DialogTrigger` (optional) and a `DialogView` inside it, side by side. The trigger stays in the
 * page, and the view is the overlay that opens. Without a trigger, control it with `open` and `onOpenChange`.
 *
 * @example
 * ```tsx
 * <Dialog>
 *   <DialogTrigger asChild>
 *     <Button><ButtonLabel>Show</ButtonLabel></Button>
 *   </DialogTrigger>
 *   <DialogView>
 *     <DialogHeadline>Discard draft?</DialogHeadline>
 *     <DialogContent>
 *       <DialogDescription>Your changes will be lost.</DialogDescription>
 *     </DialogContent>
 *     <DialogActions>
 *       <DialogClose asChild><Button><ButtonLabel>Cancel</ButtonLabel></Button></DialogClose>
 *       <Button onPress={discard}><ButtonLabel>Discard</ButtonLabel></Button>
 *     </DialogActions>
 *   </DialogView>
 * </Dialog>
 * ```
 */
function Dialog({ open: openProp, defaultOpen = false, onOpenChange, children }: DialogProps) {
  const [open, setOpen] = useControllableState({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });

  const ctx = React.useMemo<DialogContextValue>(() => ({ open, setOpen }), [open, setOpen]);

  return <DialogProvider value={ctx}>{children}</DialogProvider>;
}

// ---------------------------------------------------------------------------
// DialogTrigger
// ---------------------------------------------------------------------------

/**
 * Opens the dialog. With `asChild`, wrap the button that should do it; the child keeps its own
 * `accessibilityLabel`, and an `onPress` on it runs before the dialog opens.
 *
 * @example
 * ```tsx
 * <DialogTrigger asChild>
 *   <Button><ButtonLabel>Show</ButtonLabel></Button>
 * </DialogTrigger>
 * ```
 */
function DialogTrigger({ asChild = false, onPress, children, ...props }: DialogTriggerProps) {
  const { open, setOpen } = useDialog();

  const handlePress = (e: TapEvent) => {
    onPress?.(e);
    setOpen(true);
  };

  if (asChild) {
    return (
      <Slot aria-expanded={open} onPress={handlePress} {...props}>
        {children}
      </Slot>
    );
  }

  return (
    <Pressable accessibilityRole="button" aria-expanded={open} onPress={handlePress} {...props}>
      {children}
    </Pressable>
  );
}

// ---------------------------------------------------------------------------
// DialogClose
// ---------------------------------------------------------------------------

/**
 * Closes the dialog. Place it around a dialog action or the full-screen header's close button. With
 * `asChild`, the child keeps its own look and label, and an `onPress` on it runs before the dialog closes.
 *
 * @example
 * ```tsx
 * <DialogClose asChild>
 *   <IconButton accessibilityLabel="Close"><IconButtonIcon name="close" /></IconButton>
 * </DialogClose>
 * ```
 */
function DialogClose({ asChild = false, onPress, children, ...props }: DialogCloseProps) {
  const { setOpen } = useDialog();

  const handlePress = (e: TapEvent) => {
    onPress?.(e);
    setOpen(false);
  };

  if (asChild) {
    return (
      <Slot onPress={handlePress} {...props}>
        {children}
      </Slot>
    );
  }

  return (
    <Pressable accessibilityRole="button" onPress={handlePress} {...props}>
      {children}
    </Pressable>
  );
}

// ---------------------------------------------------------------------------
// DialogView
// ---------------------------------------------------------------------------

/**
 * The overlay that opens: the scrim and the container with the dialog's parts. It renders nothing while the
 * dialog is closed, and stays until the close animation ends.
 *
 * The parts render where they are written, so write them in the order they should appear.
 */
function DialogView({
  variant = 'basic',
  accessibilityLabel,
  style,
  scrimStyle,
  scrimLabel = 'Close dialog',
  children,
}: DialogViewProps) {
  const { open, setOpen } = useDialog();
  const dismiss = React.useCallback(() => setOpen(false), [setOpen]);

  return (
    <Overlay open={open} onDismiss={dismiss} scrimStyle={scrimStyle} scrimLabel={scrimLabel}>
      <DialogBody variant={variant} accessibilityLabel={accessibilityLabel} style={style}>
        {children}
      </DialogBody>
    </Overlay>
  );
}

// ---------------------------------------------------------------------------
// DialogBody (internal): the container, which mounts only while the overlay is open
// ---------------------------------------------------------------------------

type DialogBodyProps = Pick<DialogViewProps, 'accessibilityLabel' | 'style' | 'children'> & {
  variant: DialogVariant;
};

function DialogBody({ variant, accessibilityLabel, style, children }: DialogBodyProps) {
  const { progress, fade } = useOverlay();
  const headlineId = React.useId();
  // A count, not a flag, so the dialog still knows about one icon when another unmounts.
  const [iconCount, setIconCount] = React.useState(0);
  const registerIcon = React.useCallback(() => {
    setIconCount((count) => count + 1);
    return () => setIconCount((count) => count - 1);
  }, []);

  const ctx = React.useMemo<DialogViewContextValue>(
    () => ({ variant, hasIcon: iconCount > 0, registerIcon, headlineId }),
    [variant, iconCount, registerIcon, headlineId],
  );

  const isBasic = variant === 'basic';

  // Opacity follows the effects spring (`fade`), and the scale follows the spatial spring (`progress`), so the
  // basic container settles with a bounce while its fade never overshoots. A full-screen dialog only fades.
  const frameStyle = useAnimatedStyle(() => ({
    opacity: interpolate(fade.value, [0, 1], [0, 1], Extrapolation.CLAMP),
    transform: [{ scale: isBasic ? BASIC_START_SCALE + (1 - BASIC_START_SCALE) * progress.value : 1 }],
  }));

  dialogStyles.useVariants({ variant });

  // DEV-only: the dialog is named by a headline or a label. Only the direct children are checked.
  if (__DEV__) {
    const isHeadline = childGuard<DialogHeadlineProps>('DialogHeadline');
    const isHeader = childGuard<DialogHeaderProps>('DialogHeader');
    const named = React.Children.toArray(children).some(
      (child) => React.isValidElement(child) && (isHeadline(child) || isHeader(child)),
    );
    if (!named && !accessibilityLabel) {
      console.warn(
        'Dialog: a DialogView needs a DialogHeadline (or a DialogHeader holding one) as a direct child, or an accessibilityLabel, to be named for a screen reader.',
      );
    }
  }

  return (
    <View style={dialogStyles.anchor} pointerEvents="box-none">
      <Animated.View
        style={[dialogStyles.frame, frameStyle]}
        // Web wants the alert dialog role for a basic dialog (M3 accessibility spec).
        role={isBasic ? 'alertdialog' : 'dialog'}
        aria-modal
        accessibilityViewIsModal
        aria-labelledby={accessibilityLabel ? undefined : headlineId}
        accessibilityLabel={accessibilityLabel}
      >
        {/* Static container: no Pressable above it, so Surface draws its rest shape and elevation, and takes no focus ring. */}
        <Surface
          shape={isBasic ? BASIC_SHAPE : 'none'}
          elevation={isBasic ? BASIC_ELEVATION : 0}
          focus={false}
          style={[dialogStyles.container, style]}
        >
          {/* The dialog's seam and selection are not its content's: a dialog opened from inside a group stands alone. */}
          <EdgesAmbient reset value={{}}>
            <SelectionAmbient reset value={{}}>
              <SeamScopeReset>
                <DialogViewProvider value={ctx}>{children}</DialogViewProvider>
              </SeamScopeReset>
            </SelectionAmbient>
          </EdgesAmbient>
        </Surface>
      </Animated.View>
    </View>
  );
}

// ---------------------------------------------------------------------------
// DialogIcon
// ---------------------------------------------------------------------------

/**
 * A decorative icon above the headline of a basic dialog. It is hidden from the accessibility tree, and it
 * centers the headline.
 */
function DialogIcon({ style, ...props }: DialogIconProps) {
  const { variant, registerIcon } = useDialogView();
  React.useLayoutEffect(() => registerIcon(), [registerIcon]);

  if (__DEV__ && variant === 'full-screen') {
    console.warn(
      'DialogIcon: a full-screen dialog has no icon slot, so the icon is drawn above the content. Use a basic dialog.',
    );
  }

  return (
    <View
      style={dialogStyles.iconContainer}
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
    >
      <Icon size={ICON_SIZE} style={[dialogStyles.icon, style]} {...props} />
    </View>
  );
}

// ---------------------------------------------------------------------------
// DialogHeadline
// ---------------------------------------------------------------------------

/** The dialog's title. It also names the dialog for a screen reader, unless the view has an `accessibilityLabel`. */
function DialogHeadline({ style, children, ...props }: DialogHeadlineProps) {
  const { variant, hasIcon, headlineId } = useDialogView();
  const isFullScreen = variant === 'full-screen';
  dialogStyles.useVariants({ variant, hasIcon });

  return (
    <Text
      variant={isFullScreen ? 'title' : 'headline'}
      size={isFullScreen ? 'large' : 'small'}
      numberOfLines={isFullScreen ? 1 : undefined}
      style={[dialogStyles.headline, style]}
      {...props}
      nativeID={headlineId}
    >
      {children}
    </Text>
  );
}

// ---------------------------------------------------------------------------
// DialogDescription
// ---------------------------------------------------------------------------

/** The supporting text of a dialog: body medium in `onSurfaceVariant` (md.comp.dialog.supporting-text). */
function DialogDescription({ style, ...props }: DialogDescriptionProps) {
  return <Text variant="body" size="medium" style={[dialogStyles.description, style]} {...props} />;
}

// ---------------------------------------------------------------------------
// DialogContent
// ---------------------------------------------------------------------------

/**
 * The scrolling body. It shrinks to fit the window, so the headline above it and the actions below it stay in
 * view while the content scrolls.
 */
function DialogContent({ style, children, ...props }: DialogContentProps) {
  const { variant } = useDialogView();
  dialogStyles.useVariants({ variant });

  return (
    <ScrollView
      bounces={false}
      {...props}
      style={dialogStyles.content}
      contentContainerStyle={[dialogStyles.contentContainer, style]}
    >
      {children}
    </ScrollView>
  );
}

// ---------------------------------------------------------------------------
// DialogDivider
// ---------------------------------------------------------------------------

/** A 1dp divider between the body and the actions, or under the full-screen header. */
function DialogDivider({ style }: DialogDividerProps) {
  const { variant } = useDialogView();
  dialogStyles.useVariants({ variant });
  return <Divider style={[dialogStyles.divider, style]} />;
}

// ---------------------------------------------------------------------------
// DialogActions
// ---------------------------------------------------------------------------

/**
 * The action row of a basic dialog. Buttons in it are text buttons unless a prop says otherwise.
 *
 * Put a `Button` in it for each action, and wrap one in a `DialogClose` when it should close the dialog.
 */
function DialogActions({ style, children, ...props }: DialogActionsProps) {
  return (
    <Defaults value={ACTIONS_DEFAULTS}>
      <View style={[dialogStyles.actions, style]} {...props}>
        {children}
      </View>
    </Defaults>
  );
}

// ---------------------------------------------------------------------------
// DialogHeader
// ---------------------------------------------------------------------------

/**
 * The header row of a full-screen dialog: a `DialogClose` around the close icon button, a `DialogHeadline`
 * and the confirming action. Buttons in it are text buttons, and icon buttons are standard, unless a prop
 * says otherwise.
 */
function DialogHeader({ style, children, ...props }: DialogHeaderProps) {
  const { variant } = useDialogView();

  if (__DEV__ && variant !== 'full-screen') {
    console.warn('DialogHeader: only a full-screen dialog has a header. Use a DialogHeadline in a basic dialog.');
  }

  return (
    <Defaults value={HEADER_DEFAULTS}>
      <View style={[dialogStyles.header, style]} {...props}>
        {children}
      </View>
    </Defaults>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const dialogStyles = StyleSheet.create((theme, rt) => ({
  anchor: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',

    variants: {
      variant: {
        basic: {
          padding: ANCHOR_MARGIN,
        },
        'full-screen': {},
      },
    },
  },

  // The animated, named dialog. Size limits sit here, and the Surface inside fills it.
  frame: {
    width: '100%',

    variants: {
      variant: {
        basic: {
          minWidth: BASIC_MIN_WIDTH,
          maxWidth: BASIC_MAX_WIDTH,
        },
        'full-screen': {
          maxWidth: FULL_SCREEN_MAX_WIDTH,
        },
      },
    },
  },

  // Applied to the Surface's inner view. Surface owns the corners, so no radius is set here.
  container: {
    variants: {
      variant: {
        basic: {
          backgroundColor: theme.scheme.surfaceContainerHigh,
          padding: BASIC_PADDING,
          // Bounded by the window, so a tall body scrolls and the actions never leave the screen.
          maxHeight: rt.screen.height - 2 * ANCHOR_MARGIN,
        },
        'full-screen': {
          backgroundColor: theme.scheme.surface,
          // The Surface's outer view has no height of its own for a percentage to resolve against.
          height: rt.screen.height,
        },
      },
    },
  },

  iconContainer: {
    alignItems: 'center',
    marginBottom: ICON_GAP,
  },

  // md.comp.dialog.with-icon.icon.color.
  icon: {
    color: theme.scheme.secondary,
  },

  headline: {
    color: theme.scheme.onSurface,

    variants: {
      variant: {
        basic: {
          marginBottom: HEADLINE_GAP,
        },
        'full-screen': {
          flex: 1,
          marginHorizontal: FULL_SCREEN_HEADER_GAP,
        },
      },
      hasIcon: {
        true: {},
        false: {},
      },
    },
    compoundVariants: [{ variant: 'basic', hasIcon: true, styles: { textAlign: 'center' as const } }],
  },

  // md.comp.dialog.supporting-text.color.
  description: {
    color: theme.scheme.onSurfaceVariant,
  },

  content: {
    variants: {
      variant: {
        basic: {
          flexShrink: 1,
        },
        'full-screen': {
          flex: 1,
        },
      },
    },
  },

  contentContainer: {
    variants: {
      variant: {
        basic: {},
        'full-screen': {
          padding: FULL_SCREEN_CONTENT_PADDING,
          paddingBottom: FULL_SCREEN_CONTENT_PADDING + rt.insets.bottom,
        },
      },
    },
  },

  divider: {
    marginVertical: DIVIDER_MARGIN,

    variants: {
      variant: {
        // md.comp.dialog.with-divider.divider.color.
        basic: {
          backgroundColor: theme.scheme.outline,
        },
        // md.comp.full-screen-dialog.with-divider.divider.color.
        'full-screen': {
          backgroundColor: theme.scheme.surfaceVariant,
        },
      },
    },
  },

  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: ACTIONS_GAP,
    marginTop: ACTIONS_MARGIN_TOP,
  },

  header: {
    height: FULL_SCREEN_HEADER_HEIGHT + rt.insets.top,
    paddingTop: rt.insets.top,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: FULL_SCREEN_HEADER_PADDING,
    gap: FULL_SCREEN_HEADER_GAP,
  },
}));

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

Dialog.displayName = 'Dialog';
DialogTrigger.displayName = 'DialogTrigger';
DialogClose.displayName = 'DialogClose';
DialogView.displayName = 'DialogView';
DialogBody.displayName = 'DialogBody';
DialogIcon.displayName = 'DialogIcon';
DialogHeadline.displayName = 'DialogHeadline';
DialogDescription.displayName = 'DialogDescription';
DialogContent.displayName = 'DialogContent';
DialogDivider.displayName = 'DialogDivider';
DialogActions.displayName = 'DialogActions';
DialogHeader.displayName = 'DialogHeader';

export type {
  DialogActionsProps,
  DialogCloseProps,
  DialogContentProps,
  DialogDescriptionProps,
  DialogDividerProps,
  DialogHeaderProps,
  DialogHeadlineProps,
  DialogIconProps,
  DialogProps,
  DialogTriggerProps,
  DialogVariant,
  DialogViewProps,
};
export {
  Dialog,
  DialogActions,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogDivider,
  DialogHeader,
  DialogHeadline,
  DialogIcon,
  DialogTrigger,
  DialogView,
  useDialog,
  useDialogView,
};
