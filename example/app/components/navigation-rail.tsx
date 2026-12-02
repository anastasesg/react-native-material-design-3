import React from 'react';
import { ScrollView, useWindowDimensions, View } from 'react-native';
import { ExtendedFAB } from 'react-native-material-design/ui/extended-fab';
import { FAB } from 'react-native-material-design/ui/fab';
import { Icon, type MaterialSymbol } from 'react-native-material-design/ui/icon';
import { IconButton, type IconButtonProps } from 'react-native-material-design/ui/icon-button';
import {
  NavigationRail,
  NavigationRailBadge,
  NavigationRailHeader,
  NavigationRailItem,
  NavigationRailItems,
  NavigationRailSectionLabel,
  NavigationRailTrigger,
  useNavigationRail,
} from 'react-native-material-design/ui/navigation-rail';
import { Text } from 'react-native-material-design/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import { ConfigPanel } from '../../components/demo/config-panel';
import type { ConfigSchema } from '../../components/demo/types';
import { useConfig } from '../../components/demo/use-config';

type Destination = {
  value: string;
  label: string;
  icon: MaterialSymbol;
  selectedIcon?: MaterialSymbol;
  /** `''` is a dot. */
  badge?: string;
};

const ITEMS: Destination[] = [
  { value: 'home', label: 'Home', icon: 'home' },
  { value: 'explore', label: 'Explore', icon: 'explore', badge: '' },
  { value: 'saved', label: 'Saved', icon: 'bookmark', selectedIcon: 'bookmark_added', badge: '24' },
  { value: 'profile', label: 'Profile', icon: 'person' },
];

const SECONDARY_ITEMS: Destination[] = [
  { value: 'archive', label: 'Archive', icon: 'archive' },
  { value: 'trash', label: 'Trash', icon: 'delete', selectedIcon: 'delete_forever' },
];

const schema = {
  mode: {
    type: 'select',
    label: 'Mode',
    options: ['standard', 'modal'],
    default: 'standard',
  },
  open: { type: 'switch', label: 'Open', default: false },
  hideWhenCollapsed: { type: 'switch', label: 'Hide when collapsed', default: false },
  narrow: { type: 'switch', label: 'Narrow', default: false },
  expandedWidth: { type: 'slider', label: 'Expanded width', stops: ['220', '280', '360'], default: '280' },
  expandedIndicator: {
    type: 'select',
    label: 'Expanded indicator',
    options: ['hug', 'full'],
    default: 'hug',
  },
  dismissOnSelect: { type: 'switch', label: 'Dismiss on select (modal)', default: true },
  alignItems: {
    type: 'select',
    label: 'Align items',
    options: ['top', 'center'],
    default: 'top',
  },
  menuButton: { type: 'switch', label: 'Menu button', default: true },
  fab: { type: 'switch', label: 'FAB', default: false },
  badges: { type: 'switch', label: 'Badges', default: false },
  sections: { type: 'switch', label: 'Secondary section', default: false },
} as const satisfies ConfigSchema;

function MenuButton(props: Omit<IconButtonProps, 'children'>) {
  const { expanded } = useNavigationRail();

  return (
    <IconButton accessibilityLabel={expanded ? 'Collapse navigation rail' : 'Expand navigation rail'} {...props}>
      <Icon name={expanded ? 'menu_open' : 'menu'} />
    </IconButton>
  );
}

/** An extended FAB takes the FAB's place while the rail is expanded. */
function ComposeButton() {
  const { expanded } = useNavigationRail();

  if (expanded) {
    return (
      <ExtendedFAB elevation={0}>
        <Icon name="edit" />
        <Text>Compose</Text>
      </ExtendedFAB>
    );
  }

  return (
    <FAB elevation={0} accessibilityLabel="Compose">
      <Icon name="edit" />
    </FAB>
  );
}

function renderItem(item: Destination, badges: boolean) {
  return (
    <NavigationRailItem key={item.value} value={item.value}>
      <Icon name={item.icon} selectedName={item.selectedIcon} />
      <Text>{item.label}</Text>
      {badges && item.badge !== undefined ? <NavigationRailBadge>{item.badge}</NavigationRailBadge> : null}
    </NavigationRailItem>
  );
}

/** Destinations that only an expanded rail has room to name. */
function SecondaryDestinations() {
  const { expanded } = useNavigationRail();

  if (!expanded) return null;

  return (
    <>
      <NavigationRailSectionLabel>More</NavigationRailSectionLabel>
      {SECONDARY_ITEMS.map((item) => renderItem(item, false))}
    </>
  );
}

export default function NavigationRailScreen() {
  const config = useConfig(schema);
  const v = config.values;
  const [active, setActive] = React.useState('home');
  const { width: windowWidth } = useWindowDimensions();

  return (
    <View style={styles.container}>
      <NavigationRail
        mode={v.mode}
        open={v.open}
        onOpenChange={(open) => config.set('open', open)}
        value={active}
        onValueChange={setActive}
        hideWhenCollapsed={v.hideWhenCollapsed}
        narrow={v.narrow}
        // At most half the window while it is beside the controls, so they stay usable on a phone.
        expandedWidth={
          v.mode === 'standard' ? Math.min(Number(v.expandedWidth), windowWidth / 2) : Number(v.expandedWidth)
        }
        expandedIndicator={v.expandedIndicator}
        dismissOnSelect={v.dismissOnSelect}
      >
        {v.menuButton || v.fab ? (
          <NavigationRailHeader>
            {v.menuButton ? (
              <NavigationRailTrigger asChild>
                <MenuButton />
              </NavigationRailTrigger>
            ) : null}
            {v.fab ? <ComposeButton /> : null}
          </NavigationRailHeader>
        ) : null}
        <NavigationRailItems alignItems={v.alignItems}>
          {ITEMS.map((item) => renderItem(item, v.badges))}
          {v.sections ? <SecondaryDestinations /> : null}
        </NavigationRailItems>
      </NavigationRail>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {v.hideWhenCollapsed ? (
          <IconButton
            accessibilityLabel="Open navigation rail"
            aria-expanded={v.open}
            onPress={() => config.set('open', !v.open)}
          >
            <Icon name="menu" />
          </IconButton>
        ) : null}
        <ConfigPanel schema={schema} config={config} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: theme.scheme.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
}));
