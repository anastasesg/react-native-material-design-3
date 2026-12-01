import React from 'react';
import { ScrollView, View } from 'react-native';
import { Badge } from 'react-native-material-design/ui/badge';
import { Icon, type MaterialSymbol } from 'react-native-material-design/ui/icon';
import { NavigationBar, NavigationBarItem } from 'react-native-material-design/ui/navigation-bar';
import { Text } from 'react-native-material-design/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import { ConfigPanel } from '../../components/demo/config-panel';
import type { ConfigSchema } from '../../components/demo/types';
import { useConfig } from '../../components/demo/use-config';

type Item = {
  value: string;
  icon: MaterialSymbol;
  selectedIcon?: MaterialSymbol;
  label: string;
  badge?: 'small' | 'large';
};

const ITEMS: Item[] = [
  { value: 'home', icon: 'home', label: 'Home' },
  { value: 'explore', icon: 'explore', label: 'Explore', badge: 'small' },
  { value: 'saved', icon: 'bookmark', selectedIcon: 'bookmark_added', label: 'Saved', badge: 'large' },
  { value: 'profile', icon: 'person', selectedIcon: 'person_filled', label: 'Profile' },
  { value: 'search', icon: 'search', label: 'Search' },
];

/** Replaces the third label, to show how a long one wraps. */
const LONG_LABEL = 'Saved for reading later';

const schema = {
  itemLayout: {
    type: 'select',
    label: 'Item layout',
    options: ['vertical', 'horizontal'],
    default: 'vertical',
  },
  itemCount: {
    type: 'number',
    label: 'Item count',
    min: 3,
    max: 5,
    default: 4,
  },
  selectedIcons: { type: 'switch', label: 'Selected icons', default: true },
  badges: { type: 'switch', label: 'Badges', default: false },
  longLabel: { type: 'switch', label: 'Long label', default: false },
} as const satisfies ConfigSchema;

function withBadge(icon: React.ReactNode, badge: Item['badge']) {
  if (badge === 'small') return <Badge>{icon}</Badge>;
  if (badge === 'large') {
    return (
      <Badge size="large" count={3}>
        {icon}
      </Badge>
    );
  }
  return icon;
}

export default function NavigationBarScreen() {
  const config = useConfig(schema);
  const v = config.values;
  const [active, setActive] = React.useState('home');
  const [lastPress, setLastPress] = React.useState('Nothing pressed yet');

  const items = ITEMS.slice(0, v.itemCount);

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.lastPress}>{lastPress}</Text>
        <ConfigPanel schema={schema} config={config} />
      </ScrollView>

      <NavigationBar value={active} onValueChange={setActive} itemLayout={v.itemLayout}>
        {items.map((item) => {
          const label = v.longLabel && item.value === 'saved' ? LONG_LABEL : item.label;
          const icon = <Icon name={item.icon} selectedName={v.selectedIcons ? item.selectedIcon : undefined} />;
          return (
            <NavigationBarItem
              key={item.value}
              value={item.value}
              // `active` is still the value from before this press.
              onPress={() => setLastPress(item.value === active ? `${label} pressed again` : `${label} pressed`)}
              onLongPress={() => setLastPress(`${label} long pressed`)}
            >
              {v.badges ? withBadge(icon, item.badge) : icon}
              <Text>{label}</Text>
            </NavigationBarItem>
          );
        })}
      </NavigationBar>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.scheme.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  lastPress: {
    paddingHorizontal: 16,
    paddingTop: 16,
    color: theme.scheme.onSurfaceVariant,
  },
}));
