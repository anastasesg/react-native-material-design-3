import { createStandardRouterNavigator, type NavigatorContentProps, TabRouter } from 'expo-router';
import {
  appendMissingPlaceholderTabDescriptors,
  appendMissingPlaceholderTabRoutes,
} from 'expo-router/build/standard-navigation/appendMissingPlaceholderTabRoutes';

import {
  type TopTabsNavigationEventMap,
  type TopTabsScreenOptions,
  TopTabsView,
} from '@/components/custom/top-tabs-view';
import type { TabVariant } from '@/components/ui/tabs';

type TopTabsNavigatorProps = {
  /** Tab bar variant: 'primary' or 'secondary'. */
  variant?: TabVariant;
  /** Whether the tab bar is horizontally scrollable. */
  scrollable?: boolean;
};

type TopTabsContentProps = NavigatorContentProps<
  TopTabsScreenOptions,
  TopTabsNavigationEventMap,
  TopTabsNavigatorProps
>;

function TopTabsContent({ state, descriptors, actions, emitter, variant, scrollable }: TopTabsContentProps) {
  const focusedRoute = state.routes[state.index]!;
  const screens = state.routes.map((route) => ({ key: route.key, render: descriptors[route.key]!.render }));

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

    // The focused tab emits too, so a listener can act on a repeat press.
    if (name !== focusedRoute.name && !event.defaultPrevented) {
      actions.navigate(name);
    }
  };

  const handleLongPress = (name: string) => {
    const target = state.routes.find((r) => r.name === name)?.key;

    emitter.emit({ type: 'tabLongPress', target });
  };

  return (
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
  );
}

TopTabsContent.displayName = 'TopTabsContent';

const TopTabs = createStandardRouterNavigator(TopTabsContent, TabRouter, {
  // expo-router's router state only holds visited routes; without placeholders for the rest,
  // entries would not show up until navigated to. Same options expo-router's own navigators use.
  processDescriptors: appendMissingPlaceholderTabDescriptors,
  processState: appendMissingPlaceholderTabRoutes,
});

export type { TopTabsNavigationEventMap, TopTabsNavigatorProps, TopTabsScreenOptions };
export { TopTabs };
