import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { type KeptScreen, KeptScreens } from '@/components/custom/kept-screens';
import { Icon, type MaterialSymbol } from '@/components/ui/icon';
import { NavigationBar, NavigationBarItem, type NavigationBarItemLayout } from '@/components/ui/navigation-bar';
import { Text } from '@/components/ui/text';

/** The bar's icon size (md.comp.nav-bar.item.icon.size). */
const ICON_SIZE = 24;

// =============================================================================
// Shared Tabs view
// =============================================================================
// Navigation-runtime-agnostic UI for the Tabs navigator. It takes plain props only,
// so the React Navigation adapter (`navigation/tabs`) and the Expo Router adapter
// (`navigation/expo/tabs`) can both render it without sharing any navigation types.

type TabsNavigationEventMap = {
  /** Fires on every press of a tab in the navigation bar, the focused one included. */
  tabPress: { data: undefined; canPreventDefault: true };
  /** Fires when the user long-presses a tab in the navigation bar. */
  tabLongPress: { data: undefined; canPreventDefault: false };
};

type TabsScreenOptions = {
  /** Material Symbol icon name for the tab. */
  tabIcon?: MaterialSymbol;
  /** Material Symbol icon name shown in place of `tabIcon` while the tab is focused. */
  tabSelectedIcon?: MaterialSymbol;
  /** Label text for the tab. Falls back to screen name if omitted. */
  tabLabel?: string;
};

type TabsViewItem = {
  key: string;
  /** Route name — the value reported through `onPress` and `onLongPress`. */
  name: string;
  icon: MaterialSymbol | undefined;
  selectedIcon: MaterialSymbol | undefined;
  label: string;
};

type TabsViewProps = {
  items: TabsViewItem[];
  /** Route name of the focused tab. */
  value: string;
  /** Every route's screen, in route order. A screen mounts the first time its route is focused and stays mounted. */
  screens: KeptScreen[];
  /** Key of the focused route. */
  focusedKey: string;
  itemLayout?: NavigationBarItemLayout;
  /** Called on every press of a tab, the focused one included. */
  onPress: (name: string) => void;
  onLongPress: (name: string) => void;
};

function TabsView({ items, value, screens, focusedKey, itemLayout = 'vertical', onPress, onLongPress }: TabsViewProps) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <KeptScreens screens={screens} focusedKey={focusedKey} />
      </View>
      <NavigationBar value={value} itemLayout={itemLayout}>
        {items.map((item) => (
          <NavigationBarItem
            key={item.key}
            value={item.name}
            onPress={() => onPress(item.name)}
            onLongPress={() => onLongPress(item.name)}
          >
            {item.icon ? (
              <Icon name={item.icon} selectedName={item.selectedIcon} />
            ) : (
              // A vertical item places its text under an icon, so a screen without one keeps the room empty.
              itemLayout === 'vertical' && <View style={styles.iconPlaceholder} />
            )}
            <Text>{item.label}</Text>
          </NavigationBarItem>
        ))}
      </NavigationBar>
    </View>
  );
}

TabsView.displayName = 'TabsView';

const styles = StyleSheet.create(() => ({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  iconPlaceholder: {
    width: ICON_SIZE,
    height: ICON_SIZE,
  },
}));

export type { TabsNavigationEventMap, TabsScreenOptions, TabsViewItem, TabsViewProps };
export { TabsView };
