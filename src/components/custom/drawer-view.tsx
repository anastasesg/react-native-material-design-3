import React from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Pressable, type PressableProps, type TapEvent } from '@/components/custom/pressable';
import { AppbarHeader, type AppbarHeaderProps, AppbarTitle, type AppbarTitleProps } from '@/components/ui/app-bar';
import { Divider } from '@/components/ui/divider';
import type { MaterialSymbol } from '@/components/ui/icon';
import {
  NavigationDrawer as NavigationDrawerComponent,
  NavigationDrawerIcon,
  NavigationDrawerItem,
  NavigationDrawerLabel,
  NavigationDrawerSectionLabel,
  type NavigationDrawerVariant,
} from '@/components/ui/navigation-drawer';
import { Slot } from '@/utilities/slot';

// =============================================================================
// Shared Drawer view
// =============================================================================
// Navigation-runtime-agnostic UI for the Drawer navigator, plus the `useDrawer` context and
// `DrawerAppbar`. It takes plain props only, so the React Navigation adapter
// (`navigation/drawer`) and the Expo Router adapter (`navigation/expo/drawer`) can both render
// it, and both expose the same `useDrawer` / `DrawerAppbar`.

type DrawerNavigationEventMap = {
  /** Fires when the user taps a drawer item. */
  drawerItemPress: { data: undefined; canPreventDefault: true };
  /** Fires when the drawer opens. */
  drawerOpen: { data: undefined; canPreventDefault: false };
  /** Fires when the drawer closes. */
  drawerClose: { data: undefined; canPreventDefault: false };
};

type DrawerScreenOptions = {
  /** Material Symbol icon name for the drawer item. */
  drawerIcon?: MaterialSymbol;
  /** Label text for the drawer item. Falls back to screen name if omitted. */
  drawerLabel?: string;
  /** Section group this screen belongs to. Items with the same section are grouped together. */
  drawerSection?: string;
};

// =============================================================================
// Drawer context (for useDrawer hook)
// =============================================================================

type DrawerContextValue = {
  open: () => void;
  close: () => void;
  toggle: () => void;
  isOpen: boolean;
  /** Label of the currently focused screen. */
  focusedLabel: string;
};

const DrawerContext = React.createContext<DrawerContextValue | null>(null);

function useDrawer(): DrawerContextValue {
  const ctx = React.useContext(DrawerContext);
  if (!ctx) {
    throw new Error('useDrawer must be used within a Drawer navigator');
  }
  return ctx;
}

// =============================================================================
// DrawerAppbar (composable app bar slot)
// =============================================================================

const DRAWER_APPBAR = 'DrawerAppbar';

type DrawerAppbarProps = AppbarHeaderProps;

/** The drawer's app bar. Put `DrawerAppbarTitle` in it to show the focused screen's label. */
function DrawerAppbar(props: DrawerAppbarProps) {
  return <AppbarHeader {...props} />;
}
DrawerAppbar.displayName = DRAWER_APPBAR;

type DrawerTriggerProps = PressableProps & {
  /**
   * Renders the one child as the trigger, with the toggle and `aria-expanded` merged into it, instead of a
   * `Pressable` around the children. The child must spread its unknown props onto its root, as `Button`
   * and `IconButton` do.
   * @default false
   */
  asChild?: boolean;
};

/**
 * Toggles the drawer. With `asChild`, wrap the button that should do it; the child keeps its own
 * `accessibilityLabel`, and an `onPress` on it runs before the toggle.
 *
 * @example
 * ```tsx
 * <DrawerTrigger asChild>
 *   <IconButton accessibilityLabel="Menu">
 *     <IconButtonIcon name="menu" />
 *   </IconButton>
 * </DrawerTrigger>
 * ```
 */
function DrawerTrigger({ asChild = false, onPress, children, ...props }: DrawerTriggerProps) {
  const { toggle, isOpen } = useDrawer();

  const handlePress = (e: TapEvent) => {
    onPress?.(e);
    toggle();
  };

  if (asChild) {
    return (
      <Slot aria-expanded={isOpen} onPress={handlePress} {...props}>
        {children}
      </Slot>
    );
  }

  return (
    <Pressable accessibilityRole="button" aria-expanded={isOpen} onPress={handlePress} {...props}>
      {children}
    </Pressable>
  );
}
DrawerTrigger.displayName = 'DrawerTrigger';

type DrawerAppbarTitleProps = AppbarTitleProps;

/** The app bar title, showing the label of the focused screen unless it has children. */
function DrawerAppbarTitle({ children, ...props }: DrawerAppbarTitleProps) {
  const { focusedLabel } = useDrawer();

  return <AppbarTitle {...props}>{children ?? focusedLabel}</AppbarTitle>;
}
DrawerAppbarTitle.displayName = 'DrawerAppbarTitle';

// =============================================================================
// DrawerView
// =============================================================================

type DrawerViewItem = {
  key: string;
  /** Route name — the value reported through `onSelect`. */
  name: string;
  icon: MaterialSymbol | undefined;
  label: string;
  section: string | undefined;
};

type DrawerViewProps = {
  items: DrawerViewItem[];
  /** Route name of the focused item. */
  value: string;
  /** Rendered screen of the focused route. */
  content: React.ReactNode;
  /** Drawer variant. Default: 'modal'. */
  variant?: NavigationDrawerVariant;
  /** Composable app bar rendered above the content area. Use DrawerAppbar. */
  appbar?: React.ReactElement<DrawerAppbarProps>;
  /** Called when an item is chosen. Return `true` if navigation went ahead (the drawer then closes). */
  onSelect: (name: string) => boolean;
  /** Called when the drawer opens or closes; adapters use it to emit `drawerOpen` / `drawerClose`. */
  onOpenChange: (open: boolean) => void;
};

function DrawerView({ items, value, content, variant = 'modal', appbar, onSelect, onOpenChange }: DrawerViewProps) {
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const handleOpenChange = React.useCallback((open: boolean) => {
    setDrawerOpen(open);
    onOpenChange(open);
  }, [onOpenChange]);

  const focusedLabel = items.find((item) => item.name === value)?.label ?? value;

  const drawerCtx = React.useMemo<DrawerContextValue>(
    () => ({
      open: () => handleOpenChange(true),
      close: () => handleOpenChange(false),
      toggle: () => handleOpenChange(!drawerOpen),
      isOpen: drawerOpen,
      focusedLabel,
    }),
    [drawerOpen, handleOpenChange, focusedLabel],
  );

  // Group items by section (consecutive items with the same section are grouped)
  const sections = React.useMemo(() => {
    const groups: { section: string | undefined; items: DrawerViewItem[] }[] = [];
    for (const item of items) {
      const last = groups[groups.length - 1];
      if (last && last.section === item.section) {
        last.items.push(item);
      } else {
        groups.push({ section: item.section, items: [item] });
      }
    }
    return groups;
  }, [items]);

  return (
    <DrawerContext.Provider value={drawerCtx}>
      <View style={styles.container}>
        {appbar}
        <View style={styles.content}>{content}</View>
      </View>

      <NavigationDrawerComponent
        variant={variant}
        open={drawerOpen}
        onOpenChange={handleOpenChange}
        value={value}
        onValueChange={(name: string) => {
          if (onSelect(name)) {
            setDrawerOpen(false);
          }
        }}
      >
        {sections.map((group, groupIndex) => (
          <React.Fragment key={group.section ?? groupIndex}>
            {groupIndex > 0 && <Divider />}
            {group.section && <NavigationDrawerSectionLabel>{group.section}</NavigationDrawerSectionLabel>}
            {group.items.map((item) => (
              <NavigationDrawerItem key={item.key} value={item.name}>
                {item.icon && <NavigationDrawerIcon name={item.icon} />}
                <NavigationDrawerLabel>{item.label}</NavigationDrawerLabel>
              </NavigationDrawerItem>
            ))}
          </React.Fragment>
        ))}
      </NavigationDrawerComponent>
    </DrawerContext.Provider>
  );
}

DrawerView.displayName = 'DrawerView';

const styles = StyleSheet.create(() => ({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
}));

export type {
  DrawerAppbarProps,
  DrawerAppbarTitleProps,
  DrawerContextValue,
  DrawerNavigationEventMap,
  DrawerScreenOptions,
  DrawerTriggerProps,
  DrawerViewItem,
  DrawerViewProps,
};
export { DrawerAppbar, DrawerAppbarTitle, DrawerTrigger, DrawerView, useDrawer };
