import React from 'react';
import { View } from 'react-native';
import { Badge } from 'react-native-material-design-3/ui/badge';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { IconButton } from 'react-native-material-design-3/ui/icon-button';
import { StyleSheet } from 'react-native-unistyles';

import { DemoPage } from '@/components/demo/demo-page';
import type { ConfigSchema } from '@/data/config-types';
import { useConfig } from '@/hooks/use-config';

const schema = {
  size: {
    type: 'select',
    label: 'Size',
    options: ['small', 'large'],
    default: 'large',
  },
  count: { type: 'number', label: 'Count', min: 0, max: 9999, default: 3 },
  visible: { type: 'switch', label: 'Visible', default: true },
} as const satisfies ConfigSchema;

export default function BadgesScreen() {
  const config = useConfig(schema);

  return (
    <DemoPage
      schema={schema}
      config={config}
      renderPreview={(v) => (
        <View style={styles.container}>
          <Badge size={v.size} count={v.size === 'large' ? v.count : undefined} visible={v.visible}>
            <IconButton variant="standard" accessibilityLabel="Notifications">
              <Icon name="notifications" />
            </IconButton>
          </Badge>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'visible',
    padding: 12,
  },
});
