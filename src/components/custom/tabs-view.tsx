import type { ReactNode } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import type { MaterialSymbol } from '@/components/ui/icon';
import {
  NavigationBar,
  NavigationBarIcon,
  NavigationBarItem,
  type NavigationBarItemLayout,
  NavigationBarLabel,
} from '@/components/ui/navigation-bar';

// =============================================================================
// Shared Tabs view
// =============================================================================
// Navigation-runtime-agnostic UI for the Tabs navigator. It takes plain props only,
// so the React Navigation adapter (`navigation/tabs`) and the Expo Router adapter
// (`navigation/expo/tabs`) can both render it without sharing any navigation types.

type TabsNavigationEventMap = {
  /** Fires when the user taps a tab in the navigation bar. */
  tabPress: { data: undefined; canPreventDefault: true };
  /** Fires when the user long-presses a tab in the navigation bar. */
  tabLongPress: { data: undefined; canPreventDefault: false };
};

type TabsScreenOptions = {
  /** Material Symbol icon name for the tab. */
  tabIcon?: MaterialSymbol;
  /** Label text for the tab. Falls back to screen name if omitted. */
  tabLabel?: string;
};

type TabsViewItem = {
  key: string;
  /** Route name — the value reported through `onSelect`. */
  name: string;
  icon: MaterialSymbol | undefined;
  label: string;
};

type TabsViewProps = {
  items: TabsViewItem[];
  /** Route name of the focused tab. */
  value: string;
  /** Rendered screen of the focused route. */
  content: ReactNode;
  itemLayout?: NavigationBarItemLayout;
  onSelect: (name: string) => void;
};

function TabsView({ items, value, content, itemLayout = 'vertical', onSelect }: TabsViewProps) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>{content}</View>
      <NavigationBar value={value} onValueChange={onSelect} itemLayout={itemLayout}>
        {items.map((item) => (
          <NavigationBarItem key={item.key} value={item.name}>
            {item.icon && <NavigationBarIcon name={item.icon} />}
            <NavigationBarLabel>{item.label}</NavigationBarLabel>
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
}));

export type { TabsNavigationEventMap, TabsScreenOptions, TabsViewItem, TabsViewProps };
export { TabsView };
