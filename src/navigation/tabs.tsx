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

import { type TabsNavigationEventMap, type TabsScreenOptions, TabsView } from '../components/custom/tabs-view';
import type { NavigationBarItemLayout } from '../components/ui/navigation-bar';

// =============================================================================
// Types
// =============================================================================

type TabsNavigationHelpers = NavigationHelpers<ParamListBase, TabsNavigationEventMap> & TabActionHelpers<ParamListBase>;

type TabsNavigationProp<
  ParamList extends ParamListBase,
  RouteName extends keyof ParamList = keyof ParamList,
  NavigatorID extends string | undefined = undefined,
> = NavigationProp<
  ParamList,
  RouteName,
  NavigatorID,
  TabNavigationState<ParamList>,
  TabsScreenOptions,
  TabsNavigationEventMap
> &
  TabActionHelpers<ParamList>;

type TabsScreenProps<
  ParamList extends ParamListBase,
  RouteName extends keyof ParamList = keyof ParamList,
  NavigatorID extends string | undefined = undefined,
> = {
  navigation: TabsNavigationProp<ParamList, RouteName, NavigatorID>;
  route: RouteProp<ParamList, RouteName>;
};

type TabsNavigatorProps = DefaultNavigatorOptions<
  ParamListBase,
  string | undefined,
  TabNavigationState<ParamListBase>,
  TabsScreenOptions,
  TabsNavigationEventMap,
  TabsNavigationProp<ParamListBase>
> &
  TabRouterOptions & {
    /** Item layout direction passed to NavigationBar. */
    itemLayout?: NavigationBarItemLayout;
  };

// =============================================================================
// Navigator
// =============================================================================

function TabsNavigator({
  id,
  initialRouteName,
  backBehavior,
  children,
  layout,
  screenListeners,
  screenOptions,
  itemLayout = 'vertical',
}: TabsNavigatorProps) {
  const { state, descriptors, navigation, NavigationContent } = useNavigationBuilder<
    TabNavigationState<ParamListBase>,
    TabRouterOptions,
    TabActionHelpers<ParamListBase>,
    TabsScreenOptions,
    TabsNavigationEventMap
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
  const focusedDescriptor = descriptors[focusedRoute.key]!;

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

    if (!event.defaultPrevented) {
      navigation.navigate(name);
    }
  };

  return (
    <NavigationContent>
      <TabsView
        items={items}
        value={focusedRoute.name}
        content={focusedDescriptor.render()}
        itemLayout={itemLayout}
        onSelect={handleSelect}
      />
    </NavigationContent>
  );
}

// =============================================================================
// Factory
// =============================================================================

const _createTabs = createNavigatorFactory(TabsNavigator);
const { Navigator, Screen, Group } = _createTabs();
const Tabs = Object.assign(Navigator, { Screen, Group });

// =============================================================================
// Exports
// =============================================================================

export type {
  TabsNavigationEventMap,
  TabsNavigationHelpers,
  TabsNavigationProp,
  TabsNavigatorProps,
  TabsScreenOptions,
  TabsScreenProps,
};
export { Tabs, TabsNavigator };
