import React from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { type KeptScreen, KeptScreens } from '@/components/custom/kept-screens';
import { AppbarHeader, type AppbarHeaderProps, AppbarTitle, type AppbarTitleProps } from '@/components/ui/app-bar';
import { Divider } from '@/components/ui/divider';
import { Icon, type MaterialSymbol } from '@/components/ui/icon';
import { IconButton, type IconButtonProps } from '@/components/ui/icon-button';
import {
  NavigationRail as NavigationRailComponent,
  type NavigationRailAlignment,
  NavigationRailHeader,
  NavigationRailItem,
  NavigationRailItems,
  type NavigationRailMode,
  NavigationRailSectionLabel,
  NavigationRailTrigger,
  useNavigationRail,
} from '@/components/ui/navigation-rail';
import { Text } from '@/components/ui/text';
import { useControllableState } from '@/hooks/use-controllable-state';
import { groupBySection } from '@/utilities/group-by-section';

// =============================================================================
// Shared Rail view
// =============================================================================
// Navigation-runtime-agnostic UI for the Rail navigator, plus the `useRail` context and
// `RailAppbar`. It takes plain props only, so the React Navigation adapter
// (`navigation/rail`) and the Expo Router adapter (`navigation/expo/rail`) can both render
// it, and both expose the same `useRail` / `RailAppbar`.

type RailNavigationEventMap = {
  /** Fires on every press of a rail item, the focused one included. */
  railItemPress: { data: undefined; canPreventDefault: true };
  /** Fires when the rail expands. */
  railOpen: { data: undefined; canPreventDefault: false };
  /** Fires when the rail collapses. */
  railClose: { data: undefined; canPreventDefault: false };
};

type RailScreenOptions = {
  /** Material Symbol icon name for the rail item. */
  railIcon?: MaterialSymbol;
  /** Label text for the rail item. Falls back to screen name if omitted. */
  railLabel?: string;
  /** Section group this screen belongs to. Items with the same section are grouped together. */
  railSection?: string;
};

// =============================================================================
// Rail context (for useRail hook)
// =============================================================================

type RailContextValue = {
  expand: () => void;
  collapse: () => void;
  toggle: () => void;
  isExpanded: boolean;
  /** Label of the currently focused screen. */
  focusedLabel: string;
};

const RailContext = React.createContext<RailContextValue | null>(null);

function useRail(): RailContextValue {
  const ctx = React.useContext(RailContext);
  if (!ctx) {
    throw new Error('useRail must be used within a Rail navigator');
  }
  return ctx;
}

// =============================================================================
// RailAppbar (composable app bar slot)
// =============================================================================

const RAIL_APPBAR = 'RailAppbar';

type RailAppbarProps = AppbarHeaderProps;

/** The rail's app bar. Put `RailAppbarTitle` in it to show the focused screen's label. */
function RailAppbar(props: RailAppbarProps) {
  return <AppbarHeader {...props} />;
}
RailAppbar.displayName = RAIL_APPBAR;

type RailAppbarTitleProps = AppbarTitleProps;

/** The app bar title, showing the label of the focused screen unless it has children. */
function RailAppbarTitle({ children, ...props }: RailAppbarTitleProps) {
  const { focusedLabel } = useRail();

  return <AppbarTitle {...props}>{children ?? focusedLabel}</AppbarTitle>;
}
RailAppbarTitle.displayName = 'RailAppbarTitle';

// =============================================================================
// RailMenuButton
// =============================================================================

/** The button that expands and collapses the rail. `NavigationRailTrigger` gives it the press. */
function RailMenuButton(props: Omit<IconButtonProps, 'children'>) {
  const { expanded } = useNavigationRail();

  return (
    <IconButton accessibilityLabel={expanded ? 'Collapse navigation rail' : 'Expand navigation rail'} {...props}>
      <Icon name={expanded ? 'menu_open' : 'menu'} />
    </IconButton>
  );
}
RailMenuButton.displayName = 'RailMenuButton';

// =============================================================================
// RailView
// =============================================================================

type RailViewItem = {
  key: string;
  /** Route name — the value reported through `onSelect`. */
  name: string;
  icon: MaterialSymbol | undefined;
  label: string;
  section: string | undefined;
};

type RailViewProps = {
  items: RailViewItem[];
  /** Route name of the focused item. */
  value: string;
  /** Every route's screen, in route order. A screen mounts the first time its route is focused and stays mounted. */
  screens: KeptScreen[];
  /** Key of the focused route. */
  focusedKey: string;
  /** How the expanded rail behaves: standard (inline) or modal (overlay). Default: 'standard'. */
  mode?: NavigationRailMode;
  /** Header content rendered below the menu button in the rail (FAB, etc.). */
  children?: React.ReactNode;
  /** Alignment of items within the rail. */
  alignItems?: NavigationRailAlignment;
  /** Width of the expanded rail. Clamped to 220-360dp. */
  expandedWidth?: number;
  /** Composable app bar rendered above the content area. Use RailAppbar. */
  appbar?: React.ReactElement<RailAppbarProps>;
  /** Called on every item press. Return `true` if navigation was not prevented (a modal rail then closes). */
  onSelect: (name: string) => boolean;
  /** Called when the rail expands or collapses; adapters use it to emit `railOpen` / `railClose`. */
  onExpandedChange: (expanded: boolean) => void;
};

function RailView({
  items,
  value,
  screens,
  focusedKey,
  mode = 'standard',
  children,
  alignItems,
  expandedWidth,
  appbar,
  onSelect,
  onExpandedChange,
}: RailViewProps) {
  // The setter reports changes only, so expanding an expanded rail or collapsing a collapsed one emits nothing.
  const [railExpanded, setRailExpanded] = useControllableState({ defaultValue: false, onChange: onExpandedChange });

  const focusedLabel = items.find((item) => item.name === value)?.label ?? value;

  const railCtx = React.useMemo<RailContextValue>(
    () => ({
      expand: () => setRailExpanded(true),
      collapse: () => setRailExpanded(false),
      toggle: () => setRailExpanded((prev) => !prev),
      isExpanded: railExpanded,
      focusedLabel,
    }),
    [railExpanded, setRailExpanded, focusedLabel],
  );

  const sections = React.useMemo(() => groupBySection(items), [items]);

  return (
    <RailContext.Provider value={railCtx}>
      <View style={styles.row}>
        {/* The item press below closes a modal rail itself, so that a prevented press leaves it open. */}
        <NavigationRailComponent
          mode={mode}
          open={railExpanded}
          onOpenChange={setRailExpanded}
          value={value}
          dismissOnSelect={false}
          expandedWidth={expandedWidth}
        >
          <NavigationRailHeader>
            <NavigationRailTrigger asChild>
              <RailMenuButton />
            </NavigationRailTrigger>
            {children}
          </NavigationRailHeader>
          <NavigationRailItems alignItems={alignItems}>
            {sections.map((group, groupIndex) => (
              <React.Fragment key={group.key}>
                {groupIndex > 0 && <Divider />}
                {group.section && <NavigationRailSectionLabel>{group.section}</NavigationRailSectionLabel>}
                {group.items.map((item) => (
                  <NavigationRailItem
                    key={item.key}
                    value={item.name}
                    onPress={() => {
                      if (onSelect(item.name) && mode === 'modal') setRailExpanded(false);
                    }}
                  >
                    {item.icon && <Icon name={item.icon} />}
                    <Text>{item.label}</Text>
                  </NavigationRailItem>
                ))}
              </React.Fragment>
            ))}
          </NavigationRailItems>
        </NavigationRailComponent>

        {/* Content area */}
        <View style={styles.content}>
          {appbar}
          <View style={styles.content}>
            <KeptScreens screens={screens} focusedKey={focusedKey} />
          </View>
        </View>
      </View>
    </RailContext.Provider>
  );
}

RailView.displayName = 'RailView';

const styles = StyleSheet.create(() => ({
  row: {
    flex: 1,
    flexDirection: 'row',
  },
  content: {
    flex: 1,
  },
}));

export type {
  RailAppbarProps,
  RailAppbarTitleProps,
  RailContextValue,
  RailNavigationEventMap,
  RailScreenOptions,
  RailViewItem,
  RailViewProps,
};
export { RailAppbar, RailAppbarTitle, RailView, useRail };
