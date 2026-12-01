import React from 'react';
import { View } from 'react-native';
import { Button } from 'react-native-material-design/ui/button';
import { Divider } from 'react-native-material-design/ui/divider';
import { Icon, type MaterialSymbol } from 'react-native-material-design/ui/icon';
import {
  NavigationDrawer,
  NavigationDrawerBadge,
  NavigationDrawerItem,
  NavigationDrawerSection,
  NavigationDrawerTrigger,
  NavigationDrawerView,
} from 'react-native-material-design/ui/navigation-drawer';
import { Text } from 'react-native-material-design/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import { DemoPage } from '../../components/demo/demo-page';
import type { ConfigSchema } from '../../components/demo/types';
import { useConfig } from '../../components/demo/use-config';

const schema = {
  variant: {
    type: 'select',
    label: 'Variant',
    options: ['standard', 'modal'],
    default: 'modal',
  },
  open: { type: 'switch', label: 'Open', default: false },
  value: {
    type: 'select',
    label: 'Active destination',
    options: ['inbox', 'outbox', 'favorites', 'trash'],
    default: 'inbox',
  },
  dismissOnSelect: { type: 'switch', label: 'Dismiss on select (modal)', default: true },
  accessibilityLabel: { type: 'text', label: 'Accessibility label', default: 'Navigation drawer' },
  scrimLabel: { type: 'text', label: 'Scrim label (modal)', default: 'Close navigation drawer' },
  icons: { type: 'switch', label: 'Icons', default: true },
  selectedIcons: { type: 'switch', label: 'Swap the active icon', default: false },
  badges: { type: 'switch', label: 'Badge', default: true },
  sections: { type: 'switch', label: 'Sections and divider', default: true },
} as const satisfies ConfigSchema;

type Destination = (typeof schema)['value']['options'][number];

type DestinationItem = {
  value: Destination;
  label: string;
  icon: MaterialSymbol;
  selectedIcon: MaterialSymbol;
  badge?: string;
};

const MAIL: DestinationItem[] = [
  { value: 'inbox', label: 'Inbox', icon: 'inbox', selectedIcon: 'move_to_inbox', badge: '24' },
  { value: 'outbox', label: 'Outbox', icon: 'send', selectedIcon: 'forward_to_inbox' },
];

const FOLDERS: DestinationItem[] = [
  { value: 'favorites', label: 'Favorites', icon: 'favorite', selectedIcon: 'heart_check' },
  { value: 'trash', label: 'Trash', icon: 'delete', selectedIcon: 'delete_forever' },
];

function isDestination(value: string): value is Destination {
  return schema.value.options.some((option) => option === value);
}

export default function NavigationDrawerScreen() {
  const config = useConfig(schema);
  const v = config.values;
  const isModal = v.variant === 'modal';

  const renderItem = (item: DestinationItem) => (
    <NavigationDrawerItem key={item.value} value={item.value}>
      {v.icons ? <Icon name={item.icon} selectedName={v.selectedIcons ? item.selectedIcon : undefined} /> : null}
      <Text>{item.label}</Text>
      {v.badges && item.badge ? <NavigationDrawerBadge>{item.badge}</NavigationDrawerBadge> : null}
    </NavigationDrawerItem>
  );

  return (
    <NavigationDrawer
      open={v.open}
      onOpenChange={(open) => config.set('open', open)}
      value={v.value}
      onValueChange={(value) => {
        if (isDestination(value)) config.set('value', value);
      }}
    >
      {/* A row, so a standard drawer narrows the page beside it. */}
      <View style={styles.screen}>
        <NavigationDrawerView
          variant={v.variant}
          style={isModal ? undefined : styles.standardDrawer}
          dismissOnSelect={v.dismissOnSelect}
          accessibilityLabel={v.accessibilityLabel || undefined}
          scrimLabel={isModal ? v.scrimLabel || undefined : undefined}
        >
          {v.sections ? (
            <>
              <NavigationDrawerSection>
                <Text accessibilityRole="header">Mail</Text>
                {MAIL.map(renderItem)}
              </NavigationDrawerSection>
              <Divider />
              <NavigationDrawerSection>
                <Text accessibilityRole="header">Folders</Text>
                {FOLDERS.map(renderItem)}
              </NavigationDrawerSection>
            </>
          ) : (
            [...MAIL, ...FOLDERS].map(renderItem)
          )}
        </NavigationDrawerView>
        <DemoPage
          schema={schema}
          config={config}
          renderPreview={() => (
            <NavigationDrawerTrigger asChild>
              <Button>
                <Text>Toggle navigation drawer</Text>
              </Button>
            </NavigationDrawerTrigger>
          )}
        />
      </View>
    </NavigationDrawer>
  );
}

const styles = StyleSheet.create((_theme, rt) => ({
  screen: {
    flex: 1,
    flexDirection: 'row',
  },
  // At most half the window, so the controls beside a standard drawer stay usable on a phone.
  standardDrawer: {
    width: Math.min(360, rt.screen.width / 2),
  },
}));
