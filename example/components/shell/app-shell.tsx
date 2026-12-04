import { usePathname, useRouter } from 'expo-router';
import React, { createContext, useCallback, useContext, useState } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { Icon, type MaterialSymbol } from 'react-native-material-design/ui/icon';
import { NavigationBar, NavigationBarItem } from 'react-native-material-design/ui/navigation-bar';
import {
  NavigationRail,
  NavigationRailItem,
  NavigationRailItems,
} from 'react-native-material-design/ui/navigation-rail';
import { Text } from 'react-native-material-design/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import { MEDIUM_BREAKPOINT } from '../../constants/breakpoints';
import { SettingsPanel } from '../settings-panel';

type Destination = {
  value: 'components' | 'showcase' | 'styles';
  label: string;
  icon: MaterialSymbol;
};

const DESTINATIONS: Destination[] = [
  { value: 'components', label: 'Components', icon: 'widgets' },
  { value: 'showcase', label: 'Showcase', icon: 'dashboard' },
  { value: 'styles', label: 'Styles', icon: 'palette' },
];

/** The destination a path belongs to, or undefined for a route outside the shell such as `/dev/perf`. */
function destinationOf(pathname: string): Destination['value'] | undefined {
  const segment = pathname.split('/')[1];
  return DESTINATIONS.find((d) => d.value === segment)?.value;
}

const SettingsContext = createContext<(() => void) | null>(null);

/** Opens the settings panel, which the shell mounts once for every destination. */
export function useOpenSettings(): () => void {
  const open = useContext(SettingsContext);
  if (!open) throw new Error('useOpenSettings must be used within AppShell');
  return open;
}

type AppShellProps = {
  children: React.ReactNode;
};

/**
 * The top-level destinations around the routed content: a navigation bar under the medium breakpoint and a
 * collapsed navigation rail from it. No library navigator switches the two by width, so the shell reads the
 * path and navigates itself (gap G2). Switching destinations unmounts the one left, and choosing one opens its
 * top, so the position, scroll and local state of the one left are lost.
 */
export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const openSettings = useCallback(() => setSettingsOpen(true), []);

  const active = destinationOf(pathname);
  const wide = width >= MEDIUM_BREAKPOINT;

  // Every choice opens the destination's top, the active one included.
  const go = (value: Destination['value']) => router.navigate(`/${value}`);

  return (
    <SettingsContext.Provider value={openSettings}>
      <View style={[styles.root, wide && styles.row]}>
        {active && wide && (
          <NavigationRail value={active}>
            <NavigationRailItems>
              {DESTINATIONS.map((d) => (
                <NavigationRailItem key={d.value} value={d.value} onPress={() => go(d.value)}>
                  <Icon name={d.icon} />
                  <Text>{d.label}</Text>
                </NavigationRailItem>
              ))}
            </NavigationRailItems>
          </NavigationRail>
        )}
        <View style={styles.content}>{children}</View>
        {active && !wide && (
          <NavigationBar value={active}>
            {DESTINATIONS.map((d) => (
              <NavigationBarItem key={d.value} value={d.value} onPress={() => go(d.value)}>
                <Icon name={d.icon} />
                <Text>{d.label}</Text>
              </NavigationBarItem>
            ))}
          </NavigationBar>
        )}
      </View>
      <SettingsPanel open={settingsOpen} onOpenChange={setSettingsOpen} />
    </SettingsContext.Provider>
  );
}

const styles = StyleSheet.create(() => ({
  root: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
  },
  content: {
    flex: 1,
  },
}));
