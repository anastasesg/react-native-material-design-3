import {
  createNavigatorFactory,
  type DefaultNavigatorOptions,
  type NavigationHelpers,
  type NavigationProp,
  type ParamListBase,
  type RouteProp,
  type TabActionHelpers,
  type TabNavigationState,
  TabRouter,
  type TabRouterOptions,
  useNavigationBuilder,
} from '@react-navigation/native';
import React from 'react';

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

// =============================================================================
// Types
// =============================================================================

type RailNavigationHelpers = NavigationHelpers<ParamListBase, RailNavigationEventMap> & TabActionHelpers<ParamListBase>;

type RailNavigationProp<
  ParamList extends ParamListBase,
  RouteName extends keyof ParamList = keyof ParamList,
  NavigatorID extends string | undefined = undefined,
> = NavigationProp<
  ParamList,
  RouteName,
  NavigatorID,
  TabNavigationState<ParamList>,
  RailScreenOptions,
  RailNavigationEventMap
> &
  TabActionHelpers<ParamList>;

type RailScreenProps<
  ParamList extends ParamListBase,
  RouteName extends keyof ParamList = keyof ParamList,
  NavigatorID extends string | undefined = undefined,
> = {
  navigation: RailNavigationProp<ParamList, RouteName, NavigatorID>;
  route: RouteProp<ParamList, RouteName>;
};

type RailNavigatorProps = DefaultNavigatorOptions<
  ParamListBase,
  string | undefined,
  TabNavigationState<ParamListBase>,
  RailScreenOptions,
  RailNavigationEventMap,
  RailNavigationProp<ParamListBase>
> &
  TabRouterOptions & {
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

// =============================================================================
// Navigator
// =============================================================================

function RailNavigator({
  id,
  initialRouteName,
  backBehavior,
  children,
  layout,
  screenListeners,
  screenOptions,
  mode,
  header,
  alignItems,
  expandedWidth,
  appbar,
}: RailNavigatorProps) {
  const { state, descriptors, navigation, NavigationContent } = useNavigationBuilder<
    TabNavigationState<ParamListBase>,
    TabRouterOptions,
    TabActionHelpers<ParamListBase>,
    RailScreenOptions,
    RailNavigationEventMap
  >(TabRouter, {
    id,
    initialRouteName,
    backBehavior,
    children,
    layout,
    screenListeners,
    screenOptions,
  });

  const focusedRoute = state.routes[state.index]!;
  const screens = state.routes.map((route) => ({ key: route.key, render: descriptors[route.key]!.render }));

  const items = React.useMemo(
    () =>
      state.routes.map((route) => {
        const { options } = descriptors[route.key]!;
        return {
          key: route.key,
          name: route.name,
          icon: options.railIcon,
          label: options.railLabel ?? route.name,
          section: options.railSection,
        };
      }),
    [state.routes, descriptors],
  );

  const handleExpandedChange = React.useCallback((expanded: boolean) => {
    navigation.emit({
      type: expanded ? 'railOpen' : 'railClose',
      target: state.routes[state.index]?.key,
    });
  }, [navigation, state.routes, state.index]);

  const handleSelect = React.useCallback((name: string) => {
    const target = state.routes.find((r) => r.name === name)?.key;

    const event = navigation.emit({
      type: 'railItemPress',
      target,
      canPreventDefault: true,
    });

    if (event.defaultPrevented) return false;
    if (name !== state.routes[state.index]?.name) navigation.navigate(name);
    return true;
  }, [state.routes, state.index, navigation]);

  return (
    <NavigationContent>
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
    </NavigationContent>
  );
}

// =============================================================================
// Factory
// =============================================================================

const _createRail = createNavigatorFactory(RailNavigator);
const { Navigator, Screen, Group } = _createRail();
const Rail = Object.assign(Navigator, { Screen, Group });

// =============================================================================
// Exports
// =============================================================================

export type {
  RailAppbarProps,
  RailAppbarTitleProps,
  RailContextValue,
  RailNavigationEventMap,
  RailNavigationHelpers,
  RailNavigationProp,
  RailNavigatorProps,
  RailScreenOptions,
  RailScreenProps,
};
export { Rail, RailAppbar, RailAppbarTitle, RailNavigator, useRail };
