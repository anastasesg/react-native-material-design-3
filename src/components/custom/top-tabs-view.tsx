import type { ReactNode } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import type { MaterialSymbol } from '@/components/ui/icon';
import { Tab, TabIcon, TabLabel, Tabs as TabsComponent, type TabVariant } from '@/components/ui/tabs';

// =============================================================================
// Shared TopTabs view
// =============================================================================
// Navigation-runtime-agnostic UI for the TopTabs navigator. It takes plain props only,
// so the React Navigation adapter (`navigation/top-tabs`) and the Expo Router adapter
// (`navigation/expo/top-tabs`) can both render it without sharing any navigation types.

type TopTabsNavigationEventMap = {
  /** Fires when the user taps a tab. */
  tabPress: { data: undefined; canPreventDefault: true };
  /** Fires when the user long-presses a tab. */
  tabLongPress: { data: undefined; canPreventDefault: false };
};

type TopTabsScreenOptions = {
  /** Material Symbol icon name for the tab. */
  tabIcon?: MaterialSymbol;
  /** Label text for the tab. Falls back to screen name if omitted. */
  tabLabel?: string;
};

type TopTabsViewItem = {
  key: string;
  /** Route name — the value reported through `onSelect`. */
  name: string;
  icon: MaterialSymbol | undefined;
  label: string;
};

type TopTabsViewProps = {
  items: TopTabsViewItem[];
  /** Route name of the focused tab. */
  value: string;
  /** Rendered screen of the focused route. */
  content: ReactNode;
  /** Tab bar variant: 'primary' or 'secondary'. */
  variant?: TabVariant;
  /** Whether the tab bar is horizontally scrollable. */
  scrollable?: boolean;
  onSelect: (name: string) => void;
};

function TopTabsView({ items, value, content, variant = 'primary', scrollable = false, onSelect }: TopTabsViewProps) {
  return (
    <View style={styles.container}>
      <TabsComponent variant={variant} scrollable={scrollable} value={value} onValueChange={onSelect}>
        {items.map((item) => (
          <Tab key={item.key} value={item.name}>
            {item.icon && <TabIcon name={item.icon} />}
            <TabLabel>{item.label}</TabLabel>
          </Tab>
        ))}
      </TabsComponent>
      <View style={styles.content}>{content}</View>
    </View>
  );
}

TopTabsView.displayName = 'TopTabsView';

const styles = StyleSheet.create(() => ({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
}));

export type { TopTabsNavigationEventMap, TopTabsScreenOptions, TopTabsViewItem, TopTabsViewProps };
export { TopTabsView };
