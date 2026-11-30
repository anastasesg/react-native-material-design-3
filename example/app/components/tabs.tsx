import React from 'react';
import { Badge } from 'react-native-material-design/ui/badge';
import { Icon, type MaterialSymbol } from 'react-native-material-design/ui/icon';
import { Tab, Tabs } from 'react-native-material-design/ui/tabs';
import { Text } from 'react-native-material-design/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import { DemoPage } from '../../components/demo/demo-page';
import type { ConfigSchema } from '../../components/demo/types';
import { useConfig } from '../../components/demo/use-config';

const TABS: { icon: MaterialSymbol; label: string }[] = [
  { icon: 'stars', label: 'Stars' },
  { icon: 'favorite', label: 'Favorites' },
  { icon: 'settings', label: 'Settings' },
  { icon: 'home', label: 'Home' },
  { icon: 'search', label: 'Search' },
  { icon: 'person', label: 'Profile' },
];

/** M3 spec: fixed tabs hold at most four. */
const MAX_FIXED_TABS = 4;

const schema = {
  variant: {
    type: 'select',
    label: 'Variant',
    options: ['primary', 'secondary'],
    default: 'primary',
  },
  scrollable: { type: 'switch', label: 'Scrollable', default: false },
  tabCount: {
    type: 'number',
    label: 'Tab count (fixed shows at most 4)',
    min: 2,
    max: 6,
    default: 3,
  },
  content: {
    type: 'select',
    label: 'Content',
    options: ['label', 'icon-and-label', 'icon'],
    default: 'label',
  },
  selectedIcon: {
    type: 'symbol',
    label: 'Selected icon (active tab)',
    placeholder: 'Search selected icon...',
    default: '',
    optional: true,
  },
  badge: { type: 'switch', label: 'Badge on the second icon', default: false },
  uncontrolled: { type: 'switch', label: 'Uncontrolled', default: false },
} as const satisfies ConfigSchema;

export default function TabsScreen() {
  const config = useConfig(schema);
  const [activeTab, setActiveTab] = React.useState('tab-0');

  const { scrollable, tabCount } = config.values;
  const count = scrollable ? tabCount : Math.min(tabCount, MAX_FIXED_TABS);

  // Reset the active tab when the tab count drops below it
  React.useEffect(() => {
    const index = Number(activeTab.split('-')[1]);
    if (index >= count) {
      setActiveTab('tab-0');
    }
  }, [count, activeTab]);

  return (
    <DemoPage
      schema={schema}
      config={config}
      renderPreview={(v) => {
        const showIcon = v.content !== 'label';
        const iconOnly = v.content === 'icon';

        return (
          <Tabs
            // Remounts only to switch between controlled and uncontrolled.
            key={v.uncontrolled ? 'uncontrolled' : 'controlled'}
            variant={v.variant}
            scrollable={v.scrollable}
            value={v.uncontrolled ? undefined : activeTab}
            defaultValue={v.uncontrolled ? 'tab-0' : undefined}
            onValueChange={setActiveTab}
            style={styles.tabs}
          >
            {TABS.slice(0, count).map((tab, index) => {
              const icon = <Icon name={tab.icon} selectedName={v.selectedIcon || undefined} />;

              return (
                <Tab key={tab.label} value={`tab-${index}`} accessibilityLabel={iconOnly ? tab.label : undefined}>
                  {showIcon && (v.badge && index === 1 ? <Badge>{icon}</Badge> : icon)}
                  {!iconOnly && <Text>{tab.label}</Text>}
                </Tab>
              );
            })}
          </Tabs>
        );
      }}
    />
  );
}

const styles = StyleSheet.create(() => ({
  // The preview centers its child, and tabs span the width they are given.
  tabs: {
    alignSelf: 'stretch',
  },
}));
