import React from 'react';
import { ScrollView, View } from 'react-native';
import { ExtendedFAB } from 'react-native-material-design-3/ui/extended-fab';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { Text } from 'react-native-material-design-3/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import { ConfigPanel } from '@/components/demo/config-panel';
import type { ConfigSchema } from '@/data/config-types';
import { useConfig } from '@/hooks/use-config';
import { NO_SHAPE_MORPH } from '@/utilities/no-shape-morph';

const schema = {
  size: {
    type: 'slider',
    label: 'Size',
    stops: ['small', 'medium', 'large'],
    default: 'medium',
  },
  color: {
    type: 'color',
    label: 'Color style',
    options: [
      'primaryContainer',
      'secondaryContainer',
      'tertiaryContainer',
      'primary',
      'secondary',
      'tertiary',
      'surface',
    ],
    default: 'primaryContainer',
  },
  disabled: { type: 'switch', label: 'Disabled', default: false },
  toggle: { type: 'switch', label: 'Toggle mode', default: false },
  showIcon: { type: 'switch', label: 'Show icon', default: true },
  iconName: { type: 'symbol', label: 'Icon name', placeholder: 'Search icons...', default: 'add' },
  selectedIconName: {
    type: 'symbol',
    label: 'Selected icon (toggle)',
    placeholder: 'Search selected icon...',
    default: '',
    optional: true,
  },
  label: { type: 'text', label: 'Label', default: 'Create' },
  tooltip: { type: 'text', label: 'Tooltip', default: '' },
  shapeMorph: { type: 'switch', label: 'Shape morph on press', default: true },
} as const satisfies ConfigSchema;

export default function ExtendedFABsScreen() {
  const config = useConfig(schema);
  const v = config.values;

  const interactionShapes = v.shapeMorph ? undefined : NO_SHAPE_MORPH;

  return (
    <View style={styles.root}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <ConfigPanel schema={schema} config={config} />
      </ScrollView>

      <ExtendedFAB
        style={styles.fab}
        size={v.size}
        colorStyle={v.color}
        disabled={v.disabled}
        toggle={v.toggle}
        defaultSelected={false}
        interactionShapes={interactionShapes}
        tooltip={v.tooltip || undefined}
      >
        {v.showIcon && <Icon name={v.iconName} selectedName={v.selectedIconName || undefined} variant="outlined" />}
        <Text>{v.label}</Text>
      </ExtendedFAB>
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
    paddingBottom: rt.insets.bottom + 120,
  },
  fab: {
    position: 'absolute',
    bottom: rt.insets.bottom + 16,
    right: rt.insets.right + 16,
  },
}));
