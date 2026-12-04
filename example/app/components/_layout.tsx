import { usePathname } from 'expo-router';
import { useWindowDimensions } from 'react-native';
import {
  Drawer,
  DrawerAppbar,
  DrawerAppbarTitle,
  DrawerTrigger,
} from 'react-native-material-design/navigation/expo/drawer';
import { Rail, RailAppbar, RailAppbarTitle } from 'react-native-material-design/navigation/expo/rail';
import { AppbarSubtitle } from 'react-native-material-design/ui/app-bar';
import { Icon } from 'react-native-material-design/ui/icon';
import { IconButton } from 'react-native-material-design/ui/icon-button';

import { COMPONENTS } from '@/components/home/components';
import { NavigationTimer, screenLayout } from '@/components/perf/navigation-probes';
import { ComponentsAppbarBody } from '@/components/shell/components-appbar-body';
import { EXPANDED_BREAKPOINT } from '@/constants/breakpoints';
import { useOpenSettings } from '@/hooks/use-open-settings';

/** The navigators' title components know only the screen label, so the subtitle is looked up by route. */
function ScreenSubtitle() {
  const pathname = usePathname();
  const description = COMPONENTS.find((c) => pathname === `/components/${c.route}`)?.description;

  return description ? <AppbarSubtitle>{description}</AppbarSubtitle> : null;
}

function DrawerLayout({ onOpenSettings }: { onOpenSettings: () => void }) {
  return (
    <Drawer
      screenLayout={screenLayout}
      appbar={
        <DrawerAppbar variant="medium-flexible">
          <ComponentsAppbarBody
            leading={
              <DrawerTrigger asChild>
                <IconButton accessibilityLabel="Menu">
                  <Icon name="menu" />
                </IconButton>
              </DrawerTrigger>
            }
            title={<DrawerAppbarTitle />}
            subtitle={<ScreenSubtitle />}
            onOpenSettings={onOpenSettings}
          />
        </DrawerAppbar>
      }
    >
      <Drawer.Screen name="index" options={{ drawerLabel: 'Home', drawerIcon: 'home' }} />
      {COMPONENTS.map((c) => (
        <Drawer.Screen
          key={c.route}
          name={c.route}
          options={{ drawerLabel: c.label, drawerIcon: c.icon, drawerSection: c.section }}
        />
      ))}
    </Drawer>
  );
}

function RailLayout({ onOpenSettings }: { onOpenSettings: () => void }) {
  return (
    <Rail
      mode="standard"
      screenLayout={screenLayout}
      appbar={
        <RailAppbar variant="medium-flexible">
          <ComponentsAppbarBody
            title={<RailAppbarTitle />}
            subtitle={<ScreenSubtitle />}
            onOpenSettings={onOpenSettings}
          />
        </RailAppbar>
      }
    >
      <Rail.Screen name="index" options={{ railLabel: 'Home', railIcon: 'home' }} />
      {COMPONENTS.map((c) => (
        <Rail.Screen
          key={c.route}
          name={c.route}
          options={{ railLabel: c.label, railIcon: c.icon, railSection: c.section }}
        />
      ))}
    </Rail>
  );
}

export default function ComponentsLayout() {
  const { width } = useWindowDimensions();
  const useRailLayout = width >= EXPANDED_BREAKPOINT;
  const openSettings = useOpenSettings();

  return (
    <>
      {__DEV__ && <NavigationTimer />}
      {useRailLayout ? <RailLayout onOpenSettings={openSettings} /> : <DrawerLayout onOpenSettings={openSettings} />}
    </>
  );
}
