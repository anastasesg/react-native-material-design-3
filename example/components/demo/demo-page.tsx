import React, { Profiler } from 'react';
import { ScrollView } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { ProfileStrip, useRenderProfile } from '../perf/profile-strip';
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
  const profile = useRenderProfile(config.values);
  const preview = renderPreview(config.values);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <DemoPreview>
        {/* Profiler timings exist only in development builds, so a release build renders the preview bare. */}
        {__DEV__ ? (
          <Profiler id="preview" onRender={profile.onRender}>
            {preview}
          </Profiler>
        ) : (
          preview
        )}
      </DemoPreview>
      {__DEV__ && <ProfileStrip stats={profile.stats} />}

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
