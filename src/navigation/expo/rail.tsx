import { createStandardRouterNavigator, type NavigatorContentProps, TabRouter } from 'expo-router';
import {
  appendMissingPlaceholderTabDescriptors,
  appendMissingPlaceholderTabRoutes,
} from 'expo-router/build/standard-navigation/appendMissingPlaceholderTabRoutes';
import type React from 'react';

import {
  RailAppbar,
  type RailAppbarProps,
  RailAppbarTitle,
  type RailAppbarTitleProps,
  type RailContextValue,
  type RailNavigationEventMap,
  type RailScreenOptions,
  RailView,
  useRail,
} from '@/components/custom/rail-view';
import type { NavigationRailMode } from '@/components/ui/navigation-rail';

type RailNavigatorProps = {
  /** How the expanded rail behaves: standard (inline) or modal (overlay). Default: 'standard'. */
  mode?: NavigationRailMode;
  /** Header content rendered below the menu button in the rail (FAB, etc.). */
  header?: React.ReactNode;
  /** Alignment of items within the rail. */
  alignItems?: 'top' | 'center';
  /** Width of the expanded rail. Clamped to 220-360dp. */
  expandedWidth?: number;
  /** Composable app bar rendered above the content area. Use RailAppbar. */
  appbar?: React.ReactElement<RailAppbarProps>;
};

type RailContentProps = NavigatorContentProps<RailScreenOptions, RailNavigationEventMap, RailNavigatorProps>;

function RailContent({
  state,
  descriptors,
  actions,
  emitter,
  mode,
  header,
  alignItems,
  expandedWidth,
  appbar,
}: RailContentProps) {
  const focusedRoute = state.routes[state.index]!;
  const screens = state.routes.map((route) => ({ key: route.key, render: descriptors[route.key]!.render }));

  const items = state.routes.map((route) => {
    const { options } = descriptors[route.key]!;
    return {
      key: route.key,
      name: route.name,
      icon: options.railIcon,
      label: options.railLabel ?? route.name,
      section: options.railSection,
    };
  });

  const handleExpandedChange = (expanded: boolean) => {
    emitter.emit({
      type: expanded ? 'railOpen' : 'railClose',
      target: focusedRoute.key,
    });
  };

  const handleSelect = (name: string) => {
    const target = state.routes.find((r) => r.name === name)?.key;

    const event = emitter.emit({
      type: 'railItemPress',
      target,
      canPreventDefault: true,
    });

    if (event.defaultPrevented) return false;
    if (name !== focusedRoute.name) actions.navigate(name);
    return true;
  };

  return (
    <RailView
      items={items}
      value={focusedRoute.name}
      screens={screens}
      focusedKey={focusedRoute.key}
      mode={mode}
      alignItems={alignItems}
      expandedWidth={expandedWidth}
      appbar={appbar}
      onSelect={handleSelect}
      onExpandedChange={handleExpandedChange}
    >
      {header}
    </RailView>
  );
}

RailContent.displayName = 'RailContent';

const Rail = createStandardRouterNavigator(RailContent, TabRouter, {
  // expo-router's router state only holds visited routes; without placeholders for the rest,
  // entries would not show up until navigated to. Same options expo-router's own navigators use.
  processDescriptors: appendMissingPlaceholderTabDescriptors,
  processState: appendMissingPlaceholderTabRoutes,
});

export type {
  RailAppbarProps,
  RailAppbarTitleProps,
  RailContextValue,
  RailNavigationEventMap,
  RailNavigatorProps,
  RailScreenOptions,
};
export { Rail, RailAppbar, RailAppbarTitle, useRail };
