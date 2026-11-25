import React from 'react';
import { Alert, ScrollView, View } from 'react-native';
import { FAB, FABIcon } from 'react-native-material-design/ui/fab';
import {
  FABMenu,
  FABMenuClose,
  FABMenuItem,
  FABMenuItemIcon,
  FABMenuItemLabel,
  FABMenuItems,
  FABMenuTrigger,
  FABMenuView,
} from 'react-native-material-design/ui/fab-menu';
import { Text } from 'react-native-material-design/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import { ConfigPanel } from '../../components/demo/config-panel';
import type { ConfigSchema } from '../../components/demo/types';
import { useConfig } from '../../components/demo/use-config';

const ITEMS = [
  { name: 'edit', label: 'Edit' },
  { name: 'share', label: 'Share' },
  { name: 'delete', label: 'Delete' },
  { name: 'content_copy', label: 'Copy' },
  { name: 'bookmark', label: 'Bookmark' },
  { name: 'download', label: 'Download' },
] as const;

const schema = {
  color: {
    type: 'color',
    label: 'Color',
    options: ['primary', 'secondary', 'tertiary'],
    default: 'primary',
  },
  size: {
    type: 'slider',
    label: 'FAB size',
    stops: ['regular', 'medium', 'large'],
    default: 'medium',
  },
  itemCount: {
    type: 'number',
    label: 'Item count',
    min: 2,
    max: 6,
    default: 3,
  },
  icons: {
    type: 'switch',
    label: 'Item icons',
    default: true,
  },
  open: {
    type: 'switch',
    label: 'Open',
    default: false,
  },
} as const satisfies ConfigSchema;

export default function FABMenuScreen() {
  const config = useConfig(schema);
  const v = config.values;

  const items = ITEMS.slice(0, v.itemCount);

  return (
    <View style={styles.root}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text variant="body" size="medium" style={styles.hint}>
          Tap the FAB in the bottom corner to open the menu
        </Text>

        <ConfigPanel schema={schema} config={config} />
      </ScrollView>

      <FABMenu color={v.color} open={v.open} onOpenChange={(next) => config.set('open', next)} style={styles.fab}>
        <FABMenuTrigger asChild>
          <FAB size={v.size} accessibilityLabel="Open menu">
            <FABIcon name="add" />
          </FAB>
        </FABMenuTrigger>
        <FABMenuView>
          <FABMenuItems>
            {items.map((item) => (
              <FABMenuItem key={item.name} onPress={() => Alert.alert(`${item.label} pressed`)}>
                {v.icons && <FABMenuItemIcon name={item.name} />}
                <FABMenuItemLabel>{item.label}</FABMenuItemLabel>
              </FABMenuItem>
            ))}
          </FABMenuItems>
          <FABMenuClose />
        </FABMenuView>
      </FABMenu>
    </View>
  );
}

const styles = StyleSheet.create((theme, rt) => ({
  root: {
    flex: 1,
    backgroundColor: theme.scheme.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingBottom: rt.insets.bottom + 128,
  },
  hint: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    color: theme.scheme.onSurfaceVariant,
  },
  // The menu is positioned here, not on the FAB: the close button is anchored to this view.
  fab: {
    position: 'absolute',
    bottom: rt.insets.bottom + 16,
    end: rt.insets.right + 16,
  },
}));
