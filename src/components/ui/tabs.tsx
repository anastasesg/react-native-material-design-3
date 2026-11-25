/// Material Design Tabs
/// Overview: https://m3.material.io/components/tabs/overview
/// Specs: https://m3.material.io/components/tabs/specs
/// Guidelines: https://m3.material.io/components/tabs/guidelines
/// Accessibility: https://m3.material.io/components/tabs/accessibility

import React from 'react';
import type { LayoutChangeEvent, StyleProp, ViewStyle } from 'react-native';
import { ScrollView, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { StyleSheet, UnistylesRuntime } from 'react-native-unistyles';

import { Pressable } from '@/components/custom/pressable';
import { StateLayer } from '@/components/custom/state-layer';
import { Icon, type IconProps } from '@/components/ui/icon';
import { Text, type TextProps } from '@/components/ui/text';
import { createComponentContext } from '@/utilities/create-component-context';
import { type SelectionGroup, useSelectionGroup, useSelectionItem } from '@/utilities/selection';

// =============================================================================
// Types
// =============================================================================

type TabVariant = 'primary' | 'secondary';

type TabsProps = {
  /** Currently active tab value (controlled). */
  value?: string;
  /** Initial active tab value (uncontrolled). */
  defaultValue?: string;
  /** Called when the active tab changes. */
  onValueChange?: (value: string) => void;
  /** Tab style variant. */
  variant?: TabVariant;
  /** Whether tabs scroll horizontally instead of being fixed-width. */
  scrollable?: boolean;

  style?: StyleProp<ViewStyle>;
  /** Style applied to the active indicator bar. */
  indicatorStyle?: StyleProp<ViewStyle>;
  /** Style applied to the bottom divider line. */
  dividerStyle?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
};

type TabProps = {
  /** Value identifier for this tab (used with Tabs context). */
  value: string;
  /** Accessibility label for the pressable. */
  accessibilityLabel?: string;

  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
};

type TabIconProps = Omit<IconProps, 'size'>;

type TabLabelProps = Omit<TextProps, 'variant' | 'size'>;

// =============================================================================
// Context (for Tabs -> Tab communication)
// =============================================================================

type TabLayout = { x: number; width: number };

type TabsContextValue = {
  selection: SelectionGroup | null;
  variant: TabVariant;
  scrollable: boolean;
  registerLayout: (value: string, layout: TabLayout) => void;
};
const [TabsProvider, useTabsContext] = createComponentContext<TabsContextValue>('Tabs');

// Tab → TabIcon/TabLabel context
type TabItemContextValue = { active: boolean; variant: TabVariant };
const [TabItemProvider, useTabItem] = createComponentContext<TabItemContextValue>('Tab');

// =============================================================================
// Constants (M3 Specs)
// =============================================================================

/** Container height — label text only — 48dp */
const CONTAINER_HEIGHT_LABEL = 48;

/** Container height — icon and label text (primary only) — 64dp */
const CONTAINER_HEIGHT_ICON_LABEL = 64;

/** Icon size — 24dp */
const ICON_SIZE = 24;

/** Divider height — 1dp */
const DIVIDER_HEIGHT = 1;

/** Primary active indicator height — 3dp */
const PRIMARY_INDICATOR_HEIGHT = 3;

/** Secondary active indicator height — 2dp */
const SECONDARY_INDICATOR_HEIGHT = 2;

/** Primary active indicator inset — 2dp each side */
const PRIMARY_INDICATOR_INSET = 2;

/** Active indicator shape — top corners fully rounded (3,3,0,0) */
const INDICATOR_BORDER_RADIUS_TOP = 3;

/** Padding between inline icon and text (secondary) — 8dp */
const INLINE_ICON_TEXT_GAP = 8;

/** Scrollable first tab offset — 52dp */
const SCROLLABLE_START_OFFSET = 52;

// =============================================================================
// Tabs (container — manages active tab via context, renders divider + indicator)
// =============================================================================

function Tabs({
  value: valueProp,
  defaultValue,
  onValueChange,
  variant = 'primary',
  scrollable = false,
  style,
  indicatorStyle,
  dividerStyle,
  children,
}: TabsProps) {
  // `required`: pressing the active tab keeps it active, so the change is never `null`.
  const selection = useSelectionGroup({
    selectionMode: 'single',
    required: true,
    value: valueProp,
    defaultValue,
    onValueChange: (next) => {
      if (next !== null) onValueChange?.(next);
    },
  });
  const activeValue = selection?.selected[0];

  // Track tab layouts for indicator animation
  const tabLayoutsRef = React.useRef<Map<string, TabLayout>>(new Map());
  const valueRef = React.useRef(activeValue);
  React.useEffect(() => {
    valueRef.current = activeValue;
  }, [activeValue]);
  const indicatorX = useSharedValue(0);
  const indicatorWidth = useSharedValue(0);
  const indicatorReady = useSharedValue(0);

  const registerLayout = React.useCallback((tabValue: string, layout: TabLayout) => {
    tabLayoutsRef.current.set(tabValue, layout);
    // If this is the active tab, update indicator position
    if (tabValue === valueRef.current) {
      const { fastSpatial } = UnistylesRuntime.getTheme().motion.spring;
      const inset = variant === 'primary' ? PRIMARY_INDICATOR_INSET : 0;
      if (indicatorReady.value === 0) {
        // First mount — snap without animation
        indicatorX.value = layout.x + inset;
        indicatorWidth.value = layout.width - inset * 2;
        indicatorReady.value = 1;
      } else {
        indicatorX.value = withSpring(layout.x + inset, fastSpatial);
        indicatorWidth.value = withSpring(layout.width - inset * 2, fastSpatial);
      }
    }
  }, [variant, indicatorX, indicatorWidth, indicatorReady]);

  // Animate indicator when value changes (skip first mount — registerLayout handles it)
  React.useEffect(() => {
    if (activeValue === undefined) return;
    if (indicatorReady.value === 0) return;
    const layout = tabLayoutsRef.current.get(activeValue);
    if (!layout) return;

    const { fastSpatial } = UnistylesRuntime.getTheme().motion.spring;
    const inset = variant === 'primary' ? PRIMARY_INDICATOR_INSET : 0;
    indicatorX.value = withSpring(layout.x + inset, fastSpatial);
    indicatorWidth.value = withSpring(layout.width - inset * 2, fastSpatial);
  }, [activeValue, variant, indicatorX, indicatorWidth, indicatorReady]);

  const contextValue = React.useMemo<TabsContextValue>(
    () => ({ selection, variant, scrollable, registerLayout }),
    [selection, variant, scrollable, registerLayout],
  );

  const indicatorHeight = variant === 'primary' ? PRIMARY_INDICATOR_HEIGHT : SECONDARY_INDICATOR_HEIGHT;

  const indicatorAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: indicatorX.value }],
    width: indicatorWidth.value,
    opacity: indicatorReady.value,
  }));

  const content = (
    <>
      {children}
      {/* Active indicator — positioned absolutely at bottom */}
      <Animated.View
        style={[
          styles.activeIndicator,
          {
            height: indicatorHeight,
            borderTopLeftRadius: INDICATOR_BORDER_RADIUS_TOP,
            borderTopRightRadius: INDICATOR_BORDER_RADIUS_TOP,
          },
          indicatorAnimatedStyle,
          indicatorStyle,
        ]}
      />
      {/* Divider — full width at the very bottom */}
      <View style={[styles.divider, dividerStyle]} />
    </>
  );

  if (scrollable) {
    return (
      <TabsProvider value={contextValue}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          accessibilityRole="tablist"
          style={[styles.container, style]}
          contentContainerStyle={styles.scrollContent}
        >
          {content}
        </ScrollView>
      </TabsProvider>
    );
  }

  return (
    <TabsProvider value={contextValue}>
      <View accessibilityRole="tablist" style={[styles.container, style]}>
        {content}
      </View>
    </TabsProvider>
  );
}

// =============================================================================
// Tab (individual tab item — pressable with state layer)
// =============================================================================

function Tab({ value: tabValue, accessibilityLabel, style, children }: TabProps) {
  const ctx = useTabsContext();
  const variant = ctx?.variant ?? 'primary';
  const scrollable = ctx?.scrollable ?? false;
  const item = useSelectionItem(ctx.selection, tabValue);
  const active = item.selected ?? false;

  // Detect if children include an icon (for primary height determination)
  let hasIcon = false;
  React.Children.forEach(children, (child) => {
    if (React.isValidElement(child) && child.type === TabIcon) hasIcon = true;
  });

  const isPrimaryWithIcon = variant === 'primary' && hasIcon;

  // useVariants after useContext
  styles.useVariants({ variant, scrollable });

  const onSelectedChange = item.onSelectedChange;
  const handlePress = React.useCallback(() => {
    onSelectedChange?.(true);
  }, [onSelectedChange]);

  // Register this tab's layout for indicator positioning
  const registerLayout = ctx?.registerLayout;
  const handleLayout = React.useCallback((e: LayoutChangeEvent) => {
    const { x, width } = e.nativeEvent.layout;
    registerLayout?.(tabValue, { x, width });
  }, [registerLayout, tabValue]);

  const tabItemCtx = React.useMemo(() => ({ active, variant }), [active, variant]);

  // State layer color per M3: primary+active → primary, otherwise → onSurface
  const stateLayerColor = variant === 'primary' && active ? 'primary' : 'onSurface';

  return (
    // This view is measured, not the `Pressable`: on native its gesture detector reports the pressable at x = 0.
    <View style={styles.tabSlot} onLayout={handleLayout}>
      <Pressable
        style={[
          styles.tab,
          { height: isPrimaryWithIcon ? CONTAINER_HEIGHT_ICON_LABEL : CONTAINER_HEIGHT_LABEL },
          style,
        ]}
        onPress={handlePress}
        accessibilityRole="tab"
        accessibilityState={{ selected: active }}
        accessibilityLabel={accessibilityLabel}
      >
        <View
          style={[styles.tabContent, variant === 'primary' ? styles.tabContentPrimary : styles.tabContentSecondary]}
        >
          <TabItemProvider value={tabItemCtx}>{children}</TabItemProvider>
        </View>
        <StateLayer color={stateLayerColor} style={styles.stateLayer} />
      </Pressable>
    </View>
  );
}

Tab.displayName = 'Tab';

// =============================================================================
// TabIcon (icon — color changes based on active state and variant)
// =============================================================================

function TabIcon({ style, ...props }: TabIconProps) {
  const { active, variant } = useTabItem();
  styles.useVariants({ active, variant });

  return <Icon size={ICON_SIZE} style={[styles.icon, style]} {...props} />;
}

TabIcon.displayName = 'TabIcon';

// =============================================================================
// TabLabel (label text — color changes based on active state and variant)
// =============================================================================

function TabLabel({ style, ...props }: TabLabelProps) {
  const { active, variant } = useTabItem();
  styles.useVariants({ active, variant });

  return <Text variant="title" size="small" style={[styles.label, style]} numberOfLines={1} {...props} />;
}

TabLabel.displayName = 'TabLabel';

// =============================================================================
// Styles
// =============================================================================

const styles = StyleSheet.create((theme) => ({
  // --- Container ---
  container: {
    flexDirection: 'row',
    backgroundColor: theme.scheme.surface,
    position: 'relative',
  },

  scrollContent: {
    paddingStart: SCROLLABLE_START_OFFSET,
  },

  // --- Active indicator ---
  activeIndicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    zIndex: 1,
    backgroundColor: theme.scheme.primary,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },

  // --- Divider ---
  divider: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: DIVIDER_HEIGHT,
    backgroundColor: theme.scheme.outlineVariant,
  },

  // --- Tab ---
  // The tab's share of the row: equal shares when fixed, its content's width when scrollable.
  tabSlot: {
    variants: {
      scrollable: {
        true: {},
        false: {
          flex: 1,
        },
      },
    },
  },

  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',

    variants: {
      scrollable: {
        true: {
          paddingHorizontal: 24,
        },
        false: {},
      },
      variant: {
        primary: {},
        secondary: {},
      },
    },
  },

  // --- Tab content ---
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  tabContentPrimary: {
    flexDirection: 'column',
  },

  tabContentSecondary: {
    flexDirection: 'row',
    gap: INLINE_ICON_TEXT_GAP,
  },

  // --- State layer ---
  stateLayer: {
    ...StyleSheet.absoluteFillObject,
  },

  stateLayerPrimaryActive: {
    backgroundColor: theme.scheme.primary,
  },

  stateLayerDefault: {
    backgroundColor: theme.scheme.onSurface,
  },

  // --- Icon ---
  icon: {
    zIndex: 1,

    variants: {
      variant: {
        primary: {},
        secondary: {},
      },
      active: {
        true: {},
        false: {},
      },
    },
    compoundVariants: [
      // Primary active: primary
      {
        variant: 'primary',
        active: true,
        styles: { color: theme.scheme.primary },
      },
      // Primary inactive: onSurfaceVariant
      {
        variant: 'primary',
        active: false,
        styles: { color: theme.scheme.onSurfaceVariant },
      },
      // Secondary active: onSurface
      {
        variant: 'secondary',
        active: true,
        styles: { color: theme.scheme.onSurface },
      },
      // Secondary inactive: onSurfaceVariant
      {
        variant: 'secondary',
        active: false,
        styles: { color: theme.scheme.onSurfaceVariant },
      },
    ],
  },

  // --- Label ---
  label: {
    zIndex: 1,
    textAlign: 'center',

    variants: {
      variant: {
        primary: {},
        secondary: {},
      },
      active: {
        true: {},
        false: {},
      },
    },
    compoundVariants: [
      // Primary active: primary
      {
        variant: 'primary',
        active: true,
        styles: { color: theme.scheme.primary },
      },
      // Primary inactive: onSurfaceVariant
      {
        variant: 'primary',
        active: false,
        styles: { color: theme.scheme.onSurfaceVariant },
      },
      // Secondary active: onSurface
      {
        variant: 'secondary',
        active: true,
        styles: { color: theme.scheme.onSurface },
      },
      // Secondary inactive: onSurfaceVariant
      {
        variant: 'secondary',
        active: false,
        styles: { color: theme.scheme.onSurfaceVariant },
      },
    ],
  },
}));

// =============================================================================
// Exports
// =============================================================================

Tabs.displayName = 'Tabs';

export type { TabIconProps, TabLabelProps, TabProps, TabsProps, TabVariant };
export { Tab, TabIcon, TabLabel, Tabs };
