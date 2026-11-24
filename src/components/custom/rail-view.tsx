import React from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { AppbarHeader, type AppbarHeaderProps } from '@/components/ui/app-bar';
import { Divider } from '@/components/ui/divider';
import type { MaterialSymbol } from '@/components/ui/icon';
import {
  NavigationRail as NavigationRailComponent,
  NavigationRailIcon,
  NavigationRailItem,
  NavigationRailLabel,
  type NavigationRailMode,
  NavigationRailSectionLabel,
} from '@/components/ui/navigation-rail';
import { getDisplayName } from '@/utilities/children';

// =============================================================================
// Shared Rail view
// =============================================================================
// Navigation-runtime-agnostic UI for the Rail navigator, plus the `useRail` context and
// `RailAppbar`. It takes plain props only, so the React Navigation adapter
// (`navigation/rail`) and the Expo Router adapter (`navigation/expo/rail`) can both render
// it, and both expose the same `useRail` / `RailAppbar`.

type RailNavigationEventMap = {
  /** Fires when the user taps a rail item. */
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

function RailAppbar({ children, ...props }: RailAppbarProps) {
  const { focusedLabel } = useRail();

  const enhancedChildren = React.Children.map(children, (child) => {
    if (!React.isValidElement<{ title?: React.ReactNode }>(child)) return child;

    // Auto-wire title: AppbarTitle without explicit title gets the screen label
    if (getDisplayName(child) === 'AppbarTitle' && !child.props.title) {
      return React.cloneElement(child, { title: focusedLabel });
    }

    return child;
  });

  return <AppbarHeader {...props}>{enhancedChildren}</AppbarHeader>;
}
RailAppbar.displayName = RAIL_APPBAR;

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
  /** Rendered screen of the focused route. */
  content: React.ReactNode;
  /** How the expanded rail behaves: standard (inline) or modal (overlay). Default: 'modal'. */
  mode?: NavigationRailMode;
  /** Header content rendered below the menu button in the rail (FAB, etc.). */
  header?: React.ReactNode;
  /** Alignment of items within the rail. */
  alignItems?: 'top' | 'center';
  /** Width of the expanded rail. Clamped to 220-360dp. */
  expandedWidth?: number;
  /** Composable app bar rendered above the content area. Use RailAppbar. */
  appbar?: React.ReactElement<RailAppbarProps>;
  onSelect: (name: string) => void;
  /** Called when the rail expands or collapses; adapters use it to emit `railOpen` / `railClose`. */
  onExpandedChange: (expanded: boolean) => void;
};

function RailView({
  items,
  value,
  content,
  mode = 'modal',
  header,
  alignItems,
  expandedWidth,
  appbar,
  onSelect,
  onExpandedChange,
}: RailViewProps) {
  const [railExpanded, setRailExpanded] = React.useState(false);

  const handleExpandedChange = React.useCallback((expanded: boolean) => {
    setRailExpanded(expanded);
    onExpandedChange(expanded);
  }, [onExpandedChange]);

  const focusedLabel = items.find((item) => item.name === value)?.label ?? value;

  const railCtx = React.useMemo<RailContextValue>(
    () => ({
      expand: () => handleExpandedChange(true),
      collapse: () => handleExpandedChange(false),
      toggle: () => handleExpandedChange(!railExpanded),
      isExpanded: railExpanded,
      focusedLabel,
    }),
    [railExpanded, handleExpandedChange, focusedLabel],
  );

  // Group items by section
  const sections = React.useMemo(() => {
    const groups: { section: string | undefined; items: RailViewItem[] }[] = [];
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

  const railItems = sections.map((group, groupIndex) => (
    <React.Fragment key={group.section ?? groupIndex}>
      {groupIndex > 0 && <Divider />}
      {group.section && <NavigationRailSectionLabel>{group.section}</NavigationRailSectionLabel>}
      {group.items.map((item) => (
        <NavigationRailItem key={item.key} value={item.name}>
          {item.icon && <NavigationRailIcon name={item.icon} />}
          <NavigationRailLabel>{item.label}</NavigationRailLabel>
        </NavigationRailItem>
      ))}
    </React.Fragment>
  ));

  return (
    <RailContext.Provider value={railCtx}>
      <View style={styles.row}>
        {/* NavigationRail handles collapsed/expanded internally */}
        <NavigationRailComponent
          mode={mode}
          open={railExpanded}
          onOpenChange={handleExpandedChange}
          value={value}
          onValueChange={onSelect}
          header={header}
          alignItems={alignItems}
          expandedWidth={expandedWidth}
        >
          {railItems}
        </NavigationRailComponent>

        {/* Content area */}
        <View style={styles.content}>
          {appbar}
          <View style={styles.content}>{content}</View>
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
  RailContextValue,
  RailNavigationEventMap,
  RailScreenOptions,
  RailViewItem,
  RailViewProps,
};
export { RailAppbar, RailView, useRail };
