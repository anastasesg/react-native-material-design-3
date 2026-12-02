import { createStandardRouterNavigator, type NavigatorContentProps, TabRouter } from 'expo-router';
import {
  appendMissingPlaceholderTabDescriptors,
  appendMissingPlaceholderTabRoutes,
} from 'expo-router/build/standard-navigation/appendMissingPlaceholderTabRoutes';
import type React from 'react';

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

type DrawerNavigatorProps = {
  /** Drawer variant. Default: 'modal'. */
  variant?: NavigationDrawerVariant;
  /** Composable app bar rendered above the content area. Use DrawerAppbar. */
  appbar?: React.ReactElement<DrawerAppbarProps>;
};

type DrawerContentProps = NavigatorContentProps<DrawerScreenOptions, DrawerNavigationEventMap, DrawerNavigatorProps>;

function DrawerContent({ state, descriptors, actions, emitter, variant, appbar }: DrawerContentProps) {
  const focusedRoute = state.routes[state.index]!;
  const screens = state.routes.map((route) => ({ key: route.key, render: descriptors[route.key]!.render }));

  const items = state.routes.map((route) => {
    const { options } = descriptors[route.key]!;
    return {
      key: route.key,
      name: route.name,
      icon: options.drawerIcon,
      label: options.drawerLabel ?? route.name,
      section: options.drawerSection,
    };
  });

  const handleOpenChange = (open: boolean) => {
    emitter.emit({
      type: open ? 'drawerOpen' : 'drawerClose',
      target: focusedRoute.key,
    });
  };

  const handleSelect = (name: string) => {
    const target = state.routes.find((r) => r.name === name)?.key;

    const event = emitter.emit({
      type: 'drawerItemPress',
      target,
      canPreventDefault: true,
    });

    if (event.defaultPrevented) return false;

    // Navigating to the focused screen would replace its params.
    if (target !== focusedRoute.key) actions.navigate(name);
    return true;
  };

  return (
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
  );
}

DrawerContent.displayName = 'DrawerContent';

const Drawer = createStandardRouterNavigator(DrawerContent, TabRouter, {
  // expo-router's router state only holds visited routes; without placeholders for the rest,
  // entries would not show up until navigated to. Same options expo-router's own navigators use.
  processDescriptors: appendMissingPlaceholderTabDescriptors,
  processState: appendMissingPlaceholderTabRoutes,
});

export type {
  DrawerAppbarProps,
  DrawerAppbarTitleProps,
  DrawerContextValue,
  DrawerNavigationEventMap,
  DrawerNavigatorProps,
  DrawerScreenOptions,
  DrawerTriggerProps,
};
export { Drawer, DrawerAppbar, DrawerAppbarTitle, DrawerTrigger, useDrawer };
