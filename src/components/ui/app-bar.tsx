/// Material Design App Bar
/// Overview: https://m3.material.io/components/app-bars/overview
/// Specs: https://m3.material.io/components/app-bars/specs
/// Guidelines: https://m3.material.io/components/app-bars/guidelines
/// Accessibility: https://m3.material.io/components/app-bars/accessibility

import { useMemo } from 'react';
import { View, type ViewProps } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Text, type TextProps, type TextSize, type TextVariant } from '@/components/ui/text';
import { createComponentContext } from '@/utilities/create-component-context';
import { type ComponentDefaults, Defaults } from '@/utilities/defaults';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** App bar variant. `'medium-flexible'` and `'large-flexible'` replace the discouraged baseline medium and large (**M3 Expressive**). */
type AppbarVariant = 'search' | 'small' | 'medium-flexible' | 'large-flexible';

/** Container color. `'on-scroll'` is the contrasting container a bar takes once the content scrolls under it. */
type AppbarElevation = 'flat' | 'on-scroll';

/** Where the title block sits. `'centered'` is **M3 Expressive** and replaces the center-aligned variant. */
type AppbarTextAlignment = 'leading' | 'centered';

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

/** State passed from `Appbar` to its sub-components via context. */
type AppbarContextValue = {
  variant: AppbarVariant;
  elevation: AppbarElevation;
  textAlignment: AppbarTextAlignment;
};

const [AppbarProvider, useAppbar] = createComponentContext<AppbarContextValue>('Appbar');

// ---------------------------------------------------------------------------
// Constants and helpers
// ---------------------------------------------------------------------------

/**
 * What an app bar's slots set for what they hold. The icon buttons an app bar places are standard: M3 draws
 * them as bare icons on the container. A plain tooltip in an app bar goes below its trigger (M3 tooltip
 * placement). `AppbarLeading` and `AppbarActions` set it, not the root, so a consumer's own button in the
 * content area of a flexible bar keeps its look. A prop still wins.
 */
const SLOT_DEFAULTS: Partial<ComponentDefaults> = {
  iconButton: { variant: 'standard' },
  tooltip: { placement: 'bottom' },
};

/**
 * `AppbarLeading` also recolors its icon button: md.comp.app-bar.leading-icon.color. The trailing color,
 * md.comp.app-bar.trailing-icon.color, is the standard icon button's own.
 */
const LEADING_DEFAULTS: Partial<ComponentDefaults> = {
  ...SLOT_DEFAULTS,
  iconButton: { ...SLOT_DEFAULTS.iconButton, standardColor: 'onSurface' },
};

/** md.comp.app-bar.small.title.font, medium-flexible.title.font and large-flexible.title.font. */
const TITLE_TYPOGRAPHY: Record<AppbarVariant, { variant: TextVariant; size: TextSize }> = {
  search: { variant: 'title', size: 'large' },
  small: { variant: 'title', size: 'large' },
  'medium-flexible': { variant: 'headline', size: 'medium' },
  'large-flexible': { variant: 'display', size: 'small' },
};

/** md.comp.app-bar.small.subtitle.font, medium-flexible.subtitle.font and large-flexible.subtitle.font. */
const SUBTITLE_TYPOGRAPHY: Record<AppbarVariant, { variant: TextVariant; size: TextSize }> = {
  search: { variant: 'label', size: 'medium' },
  small: { variant: 'label', size: 'medium' },
  'medium-flexible': { variant: 'label', size: 'large' },
  'large-flexible': { variant: 'title', size: 'medium' },
};

/** The fixed 64dp row of these variants cannot grow, so their text stays on one line. */
function isSingleLine(variant: AppbarVariant): boolean {
  return variant === 'search' || variant === 'small';
}

// ---------------------------------------------------------------------------
// Appbar (root container)
// ---------------------------------------------------------------------------

type AppbarProps = ViewProps & {
  /**
   * App bar variant. Sets the minimum height, the row padding and the typography of the title and subtitle.
   * @default 'small'
   */
  variant?: AppbarVariant;

  /**
   * Container color: `'flat'` matches the page, `'on-scroll'` is the contrasting container for scrolled content.
   * The bar does not watch a scroll view, so the consumer switches it.
   * @default 'flat'
   */
  elevation?: AppbarElevation;

  /**
   * Alignment of the title block (**M3 Expressive**).
   * @default 'leading'
   */
  textAlignment?: AppbarTextAlignment;
};

/**
 * The app bar container. Build it from `AppbarRow` (the 64dp row of `AppbarLeading` and `AppbarActions`)
 * and `AppbarContent` (the title and subtitle). In `'small'` the content sits inside the row, in the
 * flexible variants it sits below it.
 */
function Appbar({ style, variant = 'small', elevation = 'flat', textAlignment = 'leading', ...props }: AppbarProps) {
  styles.useVariants({ variant, elevation });

  const ctx = useMemo<AppbarContextValue>(
    () => ({ variant, elevation, textAlignment }),
    [variant, elevation, textAlignment],
  );

  return (
    <AppbarProvider value={ctx}>
      <View style={[styles.root, style]} {...props} />
    </AppbarProvider>
  );
}

// ---------------------------------------------------------------------------
// AppbarHeader (safe area wrapper)
// ---------------------------------------------------------------------------

type AppbarHeaderProps = AppbarProps;

/** An `Appbar` under the top safe-area inset, filled with the same container color so the inset matches the bar. */
function AppbarHeader({ style, variant, elevation = 'flat', textAlignment, children, ...props }: AppbarHeaderProps) {
  styles.useVariants({ elevation });

  return (
    <View style={[styles.header, style]} {...props}>
      <Appbar variant={variant} elevation={elevation} textAlignment={textAlignment}>
        {children}
      </Appbar>
    </View>
  );
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

type AppbarRowProps = ViewProps;

/** The 64dp row that holds `AppbarLeading`, `AppbarActions` and, in `'small'`, `AppbarContent`. */
function AppbarRow({ style, ...props }: AppbarRowProps) {
  const { variant } = useAppbar();
  styles.useVariants({ variant });

  return <View style={[styles.row, style]} {...props} />;
}

type AppbarLeadingProps = ViewProps;

/**
 * The start slot, for the navigation icon button. For what it holds, icon buttons default to standard,
 * with an `onSurface` icon while standard and not selected, and tooltips to the bottom side.
 */
function AppbarLeading({ style, ...props }: AppbarLeadingProps) {
  return (
    <Defaults value={LEADING_DEFAULTS}>
      <View style={[styles.slot, style]} {...props} />
    </Defaults>
  );
}

type AppbarActionsProps = ViewProps;

/**
 * The end slot, for action icon buttons. For what it holds, icon buttons default to standard and tooltips to
 * the bottom side.
 */
function AppbarActions({ style, ...props }: AppbarActionsProps) {
  return (
    <Defaults value={SLOT_DEFAULTS}>
      <View style={[styles.slot, styles.actions, style]} {...props} />
    </Defaults>
  );
}

type AppbarContentProps = ViewProps;

/** The title block: an `AppbarTitle` and an optional `AppbarSubtitle`. */
function AppbarContent({ style, ...props }: AppbarContentProps) {
  const { variant, textAlignment } = useAppbar();
  styles.useVariants({ variant, textAlignment });

  return <View style={[styles.content, style]} {...props} />;
}

type AppbarTitleProps = Omit<TextProps, 'variant' | 'size'>;

/** The headline. Its typography follows the app bar's `variant`, and it is announced as a header. */
function AppbarTitle({ style, ...props }: AppbarTitleProps) {
  const { variant } = useAppbar();
  const { variant: textVariant, size } = TITLE_TYPOGRAPHY[variant];

  return (
    <Text
      accessibilityRole="header"
      // A fixed 64dp row cannot grow, so a long title ends in an ellipsis. Only the flexible bars wrap.
      numberOfLines={isSingleLine(variant) ? 1 : undefined}
      variant={textVariant}
      size={size}
      style={[styles.title, style]}
      {...props}
    />
  );
}

type AppbarSubtitleProps = Omit<TextProps, 'variant' | 'size'>;

/** The line under the title. Its typography follows the app bar's `variant`. */
function AppbarSubtitle({ style, ...props }: AppbarSubtitleProps) {
  const { variant } = useAppbar();
  const { variant: textVariant, size } = SUBTITLE_TYPOGRAPHY[variant];

  return (
    <Text
      numberOfLines={isSingleLine(variant) ? 1 : undefined}
      variant={textVariant}
      size={size}
      style={[styles.subtitle, style]}
      {...props}
    />
  );
}

type AppbarSearchProps = ViewProps;

/**
 * The slot for a `Search` in the `'search'` variant. It fills the space between the other slots.
 * `Search` keeps its own animated horizontal margin, so pass `style={{ marginHorizontal: 0 }}` to it
 * and let the row's padding set the spacing; that style replaces the margin animation.
 */
function AppbarSearch({ style, ...props }: AppbarSearchProps) {
  const { variant } = useAppbar();
  if (__DEV__ && variant !== 'search') {
    console.warn(`AppbarSearch: it is the slot of variant="search", and this app bar is "${variant}".`);
  }

  return <View style={[styles.search, style]} {...props} />;
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

// The container colors are written out in both `root` and `header`. The unistyles Babel plugin marks a style as
// theme dependent only when the style itself reads `theme`, so a shared object would not follow a theme change.
const styles = StyleSheet.create((theme, rt) => ({
  root: {
    width: '100%',

    variants: {
      variant: {
        search: {},
        small: {},
        // md.comp.app-bar.medium-flexible.container.height and large-flexible.container.height. A minimum,
        // because a wrapped title or a subtitle makes the bar taller.
        'medium-flexible': { minHeight: 112 },
        'large-flexible': { minHeight: 120 },
      },
      // md.comp.app-bar.container.color and on-scroll.container.color
      elevation: {
        flat: { backgroundColor: theme.scheme.surface },
        'on-scroll': { backgroundColor: theme.scheme.surfaceContainer },
      },
    },
  },
  header: {
    paddingTop: rt.insets.top,

    variants: {
      // The inset above the bar takes the container color.
      elevation: {
        flat: { backgroundColor: theme.scheme.surface },
        'on-scroll': { backgroundColor: theme.scheme.surfaceContainer },
      },
    },
  },
  row: {
    // md.comp.app-bar.small.container.height, shared by the top row of every variant
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',

    variants: {
      variant: {
        // md.comp.app-bar.search.leading-space and trailing-space (space100)
        search: { paddingHorizontal: 8 },
        // md.comp.app-bar.leading-space and trailing-space (space50)
        small: { paddingHorizontal: 4 },
        'medium-flexible': { paddingHorizontal: 4 },
        'large-flexible': { paddingHorizontal: 4 },
      },
    },
  },
  slot: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actions: {
    // Pushes the slot to the end when the content is centered and so takes no space in the row.
    marginStart: 'auto',
  },
  search: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',

    variants: {
      variant: {
        search: {},
        small: {},
        'medium-flexible': {
          flex: undefined,
          paddingHorizontal: 16,
          paddingBottom: 20,
        },
        'large-flexible': {
          flex: undefined,
          paddingHorizontal: 16,
          paddingBottom: 20,
        },
      },
      textAlignment: {
        leading: {},
        centered: { alignItems: 'center' },
      },
    },
    compoundVariants: [
      {
        // A centered small bar centers the title on the bar, not in the space the icon slots leave.
        variant: 'small',
        textAlignment: 'centered',
        styles: {
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
          flex: undefined,
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        },
      },
    ],
  },
  // md.comp.app-bar.title.color
  title: {
    color: theme.scheme.onSurface,
  },
  // md.comp.app-bar.subtitle.color
  subtitle: {
    color: theme.scheme.onSurfaceVariant,
  },
}));

// ---------------------------------------------------------------------------
// Display names
// ---------------------------------------------------------------------------

Appbar.displayName = 'Appbar';
AppbarHeader.displayName = 'AppbarHeader';
AppbarRow.displayName = 'AppbarRow';
AppbarLeading.displayName = 'AppbarLeading';
AppbarActions.displayName = 'AppbarActions';
AppbarContent.displayName = 'AppbarContent';
AppbarTitle.displayName = 'AppbarTitle';
AppbarSubtitle.displayName = 'AppbarSubtitle';
AppbarSearch.displayName = 'AppbarSearch';

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

export type {
  AppbarActionsProps,
  AppbarContentProps,
  AppbarContextValue,
  AppbarElevation,
  AppbarHeaderProps,
  AppbarLeadingProps,
  AppbarProps,
  AppbarRowProps,
  AppbarSearchProps,
  AppbarSubtitleProps,
  AppbarTextAlignment,
  AppbarTitleProps,
  AppbarVariant,
};
export {
  Appbar,
  AppbarActions,
  AppbarContent,
  AppbarHeader,
  AppbarLeading,
  AppbarRow,
  AppbarSearch,
  AppbarSubtitle,
  AppbarTitle,
  useAppbar,
};
