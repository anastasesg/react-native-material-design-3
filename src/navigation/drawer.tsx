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
  DrawerAppbar,
  type DrawerAppbarProps,
  DrawerAppbarTitle,
  type DrawerAppbarTitleProps,
  type DrawerContextValue,
  type DrawerNavigationEventMap,
  type DrawerScreenOptions,
  DrawerTrigger,
  type DrawerTriggerProps,
  DrawerView,
  useDrawer,
} from '@/components/custom/drawer-view';
import type { NavigationDrawerVariant } from '@/components/ui/navigation-drawer';

// =============================================================================
// Types
// =============================================================================

type DrawerNavigationHelpers = NavigationHelpers<ParamListBase, DrawerNavigationEventMap> &
  TabActionHelpers<ParamListBase>;

type DrawerNavigationProp<
  ParamList extends ParamListBase,
  RouteName extends keyof ParamList = keyof ParamList,
  NavigatorID extends string | undefined = undefined,
> = NavigationProp<
  ParamList,
  RouteName,
  NavigatorID,
  TabNavigationState<ParamList>,
  DrawerScreenOptions,
  DrawerNavigationEventMap
> &
  TabActionHelpers<ParamList>;

type DrawerScreenProps<
  ParamList extends ParamListBase,
  RouteName extends keyof ParamList = keyof ParamList,
  NavigatorID extends string | undefined = undefined,
> = {
  navigation: DrawerNavigationProp<ParamList, RouteName, NavigatorID>;
  route: RouteProp<ParamList, RouteName>;
};

type DrawerNavigatorProps = DefaultNavigatorOptions<
  ParamListBase,
  string | undefined,
  TabNavigationState<ParamListBase>,
  DrawerScreenOptions,
  DrawerNavigationEventMap,
  DrawerNavigationProp<ParamListBase>
> &
  TabRouterOptions & {
    /** Drawer variant. Default: 'modal'. */
    variant?: NavigationDrawerVariant;
    /** Composable app bar rendered above the content area. Use DrawerAppbar. */
    appbar?: React.ReactElement<DrawerAppbarProps>;
  };

// =============================================================================
// Navigator
// =============================================================================

function DrawerNavigator({
  id,
  initialRouteName,
  backBehavior,
  children,
  layout,
  screenListeners,
  screenOptions,
  variant,
  appbar,
}: DrawerNavigatorProps) {
  const { state, descriptors, navigation, NavigationContent } = useNavigationBuilder<
    TabNavigationState<ParamListBase>,
    TabRouterOptions,
    TabActionHelpers<ParamListBase>,
    DrawerScreenOptions,
    DrawerNavigationEventMap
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
          icon: options.drawerIcon,
          label: options.drawerLabel ?? route.name,
          section: options.drawerSection,
        };
      }),
    [state.routes, descriptors],
  );

  const handleOpenChange = React.useCallback((open: boolean) => {
    navigation.emit({
      type: open ? 'drawerOpen' : 'drawerClose',
      target: state.routes[state.index]?.key,
    });
  }, [navigation, state.routes, state.index]);

  const handleSelect = React.useCallback((name: string) => {
    const target = state.routes.find((r) => r.name === name)?.key;

    const event = navigation.emit({
      type: 'drawerItemPress',
      target,
      canPreventDefault: true,
    });

    if (event.defaultPrevented) return false;

    // Navigating to the focused screen would replace its params.
    if (target !== state.routes[state.index]?.key) navigation.navigate(name);
    return true;
  }, [state.routes, state.index, navigation]);

  return (
    <NavigationContent>
      <DrawerView
        items={items}
        value={focusedRoute.name}
        screens={screens}
        focusedKey={focusedRoute.key}
        variant={variant}
        appbar={appbar}
        onSelect={handleSelect}
        onOpenChange={handleOpenChange}
      />
    </NavigationContent>
  );
}

// =============================================================================
// Factory
// =============================================================================

const _createDrawer = createNavigatorFactory(DrawerNavigator);
const { Navigator, Screen, Group } = _createDrawer();
const Drawer = Object.assign(Navigator, { Screen, Group });

// =============================================================================
// Exports
// =============================================================================

export type {
  DrawerAppbarProps,
  DrawerAppbarTitleProps,
  DrawerContextValue,
  DrawerNavigationEventMap,
  DrawerNavigationHelpers,
  DrawerNavigationProp,
  DrawerNavigatorProps,
  DrawerScreenOptions,
  DrawerScreenProps,
  DrawerTriggerProps,
};
export { Drawer, DrawerAppbar, DrawerAppbarTitle, DrawerNavigator, DrawerTrigger, useDrawer };
