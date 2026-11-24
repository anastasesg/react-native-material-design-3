import { createStandardRouterNavigator, type NavigatorContentProps, TabRouter } from 'expo-router';
import {
  appendMissingPlaceholderTabDescriptors,
  appendMissingPlaceholderTabRoutes,
} from 'expo-router/build/standard-navigation/appendMissingPlaceholderTabRoutes';

import { type TabsNavigationEventMap, type TabsScreenOptions, TabsView } from '../../components/custom/tabs-view';
import type { NavigationBarItemLayout } from '../../components/ui/navigation-bar';

type TabsNavigatorProps = {
  /** Item layout direction passed to NavigationBar. */
  itemLayout?: NavigationBarItemLayout;
};

type TabsContentProps = NavigatorContentProps<TabsScreenOptions, TabsNavigationEventMap, TabsNavigatorProps>;

function TabsContent({ state, descriptors, actions, emitter, itemLayout }: TabsContentProps) {
  const focusedRoute = state.routes[state.index]!;
  const focusedDescriptor = descriptors[focusedRoute.key]!;

  const items = state.routes.map((route) => {
    const { options } = descriptors[route.key]!;
    return { key: route.key, name: route.name, icon: options.tabIcon, label: options.tabLabel ?? route.name };
  });

  const handleSelect = (name: string) => {
    const target = state.routes.find((r) => r.name === name)?.key;

    const event = emitter.emit({
      type: 'tabPress',
      target,
      canPreventDefault: true,
    });

    if (!event.defaultPrevented) {
      actions.navigate(name);
    }
  };

  return (
    <TabsView
      items={items}
      value={focusedRoute.name}
      content={focusedDescriptor.render()}
      itemLayout={itemLayout}
      onSelect={handleSelect}
    />
  );
}

TabsContent.displayName = 'TabsContent';

const Tabs = createStandardRouterNavigator(TabsContent, TabRouter, {
  // expo-router's router state only holds visited routes; without placeholders for the rest,
  // entries would not show up until navigated to. Same options expo-router's own navigators use.
  processDescriptors: appendMissingPlaceholderTabDescriptors,
  processState: appendMissingPlaceholderTabRoutes,
});

export type { TabsNavigationEventMap, TabsNavigatorProps, TabsScreenOptions };
export { Tabs };
