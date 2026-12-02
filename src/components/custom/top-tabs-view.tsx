import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { type KeptScreen, KeptScreens } from '@/components/custom/kept-screens';
import { Icon, type MaterialSymbol } from '@/components/ui/icon';
import { Tab, Tabs as TabsComponent, type TabVariant } from '@/components/ui/tabs';
import { Text } from '@/components/ui/text';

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
  /** Every route's screen, in route order. A screen mounts the first time its route is focused and stays mounted. */
  screens: KeptScreen[];
  /** Key of the focused route. */
  focusedKey: string;
  /** Tab bar variant: 'primary' or 'secondary'. */
  variant?: TabVariant;
  /** Whether the tab bar is horizontally scrollable. */
  scrollable?: boolean;
  /** Called on every press of a tab, the focused one included. */
  onSelect: (name: string) => void;
  /** Called when a tab is long-pressed. */
  onLongPress: (name: string) => void;
};

function TopTabsView({
  items,
  value,
  screens,
  focusedKey,
  variant = 'primary',
  scrollable = false,
  onSelect,
  onLongPress,
}: TopTabsViewProps) {
  return (
    <View style={styles.container}>
      <TabsComponent variant={variant} scrollable={scrollable} value={value}>
        {items.map((item) => (
          <Tab
            key={item.key}
            value={item.name}
            onPress={() => onSelect(item.name)}
            onLongPress={() => onLongPress(item.name)}
          >
            {item.icon && <Icon name={item.icon} />}
            <Text>{item.label}</Text>
          </Tab>
        ))}
      </TabsComponent>
      <View style={styles.content}>
        {/* The spec pairs Tabs with a lateral slide, which is not built, so the screens swap without a transition. */}
        <KeptScreens screens={screens} focusedKey={focusedKey} transition="none" />
      </View>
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
