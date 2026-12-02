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

import {
  type TopTabsNavigationEventMap,
  type TopTabsScreenOptions,
  TopTabsView,
} from '@/components/custom/top-tabs-view';
import type { TabVariant } from '@/components/ui/tabs';

// =============================================================================
// Types
// =============================================================================

type TopTabsNavigationHelpers = NavigationHelpers<ParamListBase, TopTabsNavigationEventMap> &
  TabActionHelpers<ParamListBase>;

type TopTabsNavigationProp<
  ParamList extends ParamListBase,
  RouteName extends keyof ParamList = keyof ParamList,
  NavigatorID extends string | undefined = undefined,
> = NavigationProp<
  ParamList,
  RouteName,
  NavigatorID,
  TabNavigationState<ParamList>,
  TopTabsScreenOptions,
  TopTabsNavigationEventMap
> &
  TabActionHelpers<ParamList>;

type TopTabsScreenProps<
  ParamList extends ParamListBase,
  RouteName extends keyof ParamList = keyof ParamList,
  NavigatorID extends string | undefined = undefined,
> = {
  navigation: TopTabsNavigationProp<ParamList, RouteName, NavigatorID>;
  route: RouteProp<ParamList, RouteName>;
};

type TopTabsNavigatorProps = DefaultNavigatorOptions<
  ParamListBase,
  string | undefined,
  TabNavigationState<ParamListBase>,
  TopTabsScreenOptions,
  TopTabsNavigationEventMap,
  TopTabsNavigationProp<ParamListBase>
> &
  TabRouterOptions & {
    /** Tab bar variant: 'primary' or 'secondary'. */
    variant?: TabVariant;
    /** Whether the tab bar is horizontally scrollable. */
    scrollable?: boolean;
  };

// =============================================================================
// Navigator
// =============================================================================

function TopTabsNavigator({
  id,
  initialRouteName,
  backBehavior,
  children,
  layout,
  screenListeners,
  screenOptions,
  variant = 'primary',
  scrollable = false,
}: TopTabsNavigatorProps) {
  const { state, descriptors, navigation, NavigationContent } = useNavigationBuilder<
    TabNavigationState<ParamListBase>,
    TabRouterOptions,
    TabActionHelpers<ParamListBase>,
    TopTabsScreenOptions,
    TopTabsNavigationEventMap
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

  const items = state.routes.map((route) => {
    const { options } = descriptors[route.key]!;
    return { key: route.key, name: route.name, icon: options.tabIcon, label: options.tabLabel ?? route.name };
  });

  const handleSelect = (name: string) => {
    const target = state.routes.find((r) => r.name === name)?.key;

    const event = navigation.emit({
      type: 'tabPress',
      target,
      canPreventDefault: true,
    });

    // The focused tab emits too, so a listener can act on a repeat press.
    if (name !== focusedRoute.name && !event.defaultPrevented) {
      navigation.navigate(name);
    }
  };

  const handleLongPress = (name: string) => {
    const target = state.routes.find((r) => r.name === name)?.key;

    navigation.emit({ type: 'tabLongPress', target });
  };

  return (
    <NavigationContent>
      <TopTabsView
        items={items}
        value={focusedRoute.name}
        screens={screens}
        focusedKey={focusedRoute.key}
        variant={variant}
        scrollable={scrollable}
        onSelect={handleSelect}
        onLongPress={handleLongPress}
      />
    </NavigationContent>
  );
}

// =============================================================================
// Factory
// =============================================================================

const _createTopTabs = createNavigatorFactory(TopTabsNavigator);
const { Navigator, Screen, Group } = _createTopTabs();
const TopTabs = Object.assign(Navigator, { Screen, Group });

// =============================================================================
// Exports
// =============================================================================

export type {
  TopTabsNavigationEventMap,
  TopTabsNavigationHelpers,
  TopTabsNavigationProp,
  TopTabsNavigatorProps,
  TopTabsScreenOptions,
  TopTabsScreenProps,
};
export { TopTabs, TopTabsNavigator };
