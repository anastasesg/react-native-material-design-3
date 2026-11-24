import React from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { AppbarHeader, type AppbarHeaderProps } from '@/components/ui/app-bar';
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
import { getDisplayName } from '@/utilities/children';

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

function DrawerAppbar({ children, ...props }: DrawerAppbarProps) {
  const { toggle, focusedLabel } = useDrawer();

  const enhancedChildren = React.Children.map(children, (child) => {
    if (!React.isValidElement<{ onPress?: () => void; title?: React.ReactNode }>(child)) return child;
    const displayName = getDisplayName(child);

    // Auto-wire leading action: the first AppbarAction without onPress
    // gets the drawer toggle. With the compound API, the icon name is on
    // the child IconButtonIcon, not on AppbarAction itself.
    if (displayName === 'AppbarAction' && !child.props.onPress) {
      return React.cloneElement(child, { onPress: toggle });
    }

    // Auto-wire title: AppbarTitle without explicit title gets the screen label
    if (displayName === 'AppbarTitle' && !child.props.title) {
      return React.cloneElement(child, { title: focusedLabel });
    }

    return child;
  });

  return <AppbarHeader {...props}>{enhancedChildren}</AppbarHeader>;
}
DrawerAppbar.displayName = DRAWER_APPBAR;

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
  DrawerContextValue,
  DrawerNavigationEventMap,
  DrawerScreenOptions,
  DrawerViewItem,
  DrawerViewProps,
};
export { DrawerAppbar, DrawerView, useDrawer };
