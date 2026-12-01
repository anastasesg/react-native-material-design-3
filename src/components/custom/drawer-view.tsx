import React from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import type { PressableProps } from '@/components/custom/pressable';
import { PressTrigger } from '@/components/custom/trigger';
import { AppbarHeader, type AppbarHeaderProps, AppbarTitle, type AppbarTitleProps } from '@/components/ui/app-bar';
import { Divider } from '@/components/ui/divider';
import { Icon, type MaterialSymbol } from '@/components/ui/icon';
import {
  NavigationDrawer as NavigationDrawerComponent,
  NavigationDrawerItem,
  NavigationDrawerSection,
  type NavigationDrawerVariant,
  NavigationDrawerView,
} from '@/components/ui/navigation-drawer';
import { Text } from '@/components/ui/text';
import { useControllableState } from '@/hooks/use-controllable-state';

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
 *     <Icon name="menu" />
 *   </IconButton>
 * </DrawerTrigger>
 * ```
 */
function DrawerTrigger({ children, ...props }: DrawerTriggerProps) {
  const { toggle, isOpen } = useDrawer();

  return (
    <PressTrigger aria-expanded={isOpen} action={toggle} {...props}>
      {children}
    </PressTrigger>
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
  // The setter reports changes only, so opening an open drawer or closing a closed one emits nothing.
  const [drawerOpen, setDrawerOpen] = useControllableState({ defaultValue: false, onChange: onOpenChange });

  const focusedLabel = items.find((item) => item.name === value)?.label ?? value;

  const drawerCtx = React.useMemo<DrawerContextValue>(
    () => ({
      open: () => setDrawerOpen(true),
      close: () => setDrawerOpen(false),
      toggle: () => setDrawerOpen((prev) => !prev),
      isOpen: drawerOpen,
      focusedLabel,
    }),
    [drawerOpen, setDrawerOpen, focusedLabel],
  );

  // Group items by section (consecutive items with the same section are grouped)
  const sections = React.useMemo(() => {
    // A section can come up twice with others between, so a group is keyed by its first item.
    const groups: { key: string; section: string | undefined; items: DrawerViewItem[] }[] = [];
    for (const item of items) {
      const last = groups[groups.length - 1];
      if (last && last.section === item.section) {
        last.items.push(item);
      } else {
        groups.push({ key: item.key, section: item.section, items: [item] });
      }
    }
    return groups;
  }, [items]);

  const isStandard = variant === 'standard';

  return (
    <DrawerContext.Provider value={drawerCtx}>
      {/* A standard drawer takes its width from this row. A modal one floats, so its place here does not matter. */}
      <View style={[styles.container, isStandard && styles.row]}>
        <NavigationDrawerComponent open={drawerOpen} onOpenChange={setDrawerOpen} value={value}>
          {/* The item press below closes the drawer itself, so that a prevented press leaves it open. */}
          <NavigationDrawerView variant={variant} dismissOnSelect={false}>
            {sections.map((group, groupIndex) => (
              <React.Fragment key={group.key}>
                {groupIndex > 0 && <Divider />}
                <NavigationDrawerSection>
                  {group.section && <Text accessibilityRole="header">{group.section}</Text>}
                  {group.items.map((item) => (
                    <NavigationDrawerItem
                      key={item.key}
                      value={item.name}
                      onPress={() => {
                        // A standard drawer stays open when the press leads nowhere new.
                        const closes = !isStandard || item.name !== value;
                        if (onSelect(item.name) && closes) setDrawerOpen(false);
                      }}
                    >
                      {item.icon && <Icon name={item.icon} />}
                      <Text>{item.label}</Text>
                    </NavigationDrawerItem>
                  ))}
                </NavigationDrawerSection>
              </React.Fragment>
            ))}
          </NavigationDrawerView>
        </NavigationDrawerComponent>

        <View style={styles.main}>
          {appbar}
          <View style={styles.content}>{content}</View>
        </View>
      </View>
    </DrawerContext.Provider>
  );
}

DrawerView.displayName = 'DrawerView';

const styles = StyleSheet.create(() => ({
  container: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
  },
  main: {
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
