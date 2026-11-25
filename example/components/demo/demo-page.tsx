import React from 'react';
import { ScrollView } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { ConfigPanel } from './config-panel';
import { DemoPreview } from './demo-preview';
import type { ConfigSchema, ConfigValues, UseConfigReturn } from './types';

// ---------------------------------------------------------------------------
// DemoPage
// ---------------------------------------------------------------------------

type DemoPageProps<S extends ConfigSchema> = {
  schema: S;
  config: UseConfigReturn<S>;
  renderPreview: (values: ConfigValues<S>) => React.ReactNode;
};

export function DemoPage<S extends ConfigSchema>({ schema, config, renderPreview }: DemoPageProps<S>) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <DemoPreview>{renderPreview(config.values)}</DemoPreview>

      <ConfigPanel schema={schema} config={config} />
    </ScrollView>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create((theme, rt) => ({
  container: {
    flex: 1,
    backgroundColor: theme.scheme.background,
  },
  content: {
    paddingBottom: rt.insets.bottom + 24,
  },
}));
