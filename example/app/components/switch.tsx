import React from 'react';
import { Switch, SwitchToggle } from 'react-native-material-design/ui/switch';
import { Text } from 'react-native-material-design/ui/text';

import { DemoPage } from '../../components/demo/demo-page';
import type { ConfigSchema } from '../../components/demo/types';
import { useConfig } from '../../components/demo/use-config';

const schema = {
  icon: {
    type: 'select',
    label: 'Icon',
    options: ['none', 'selected', 'both'],
    default: 'none',
  },
  disabled: { type: 'switch', label: 'Disabled', default: false },
  label: { type: 'text', label: 'Label', default: 'Wi-Fi' },
} as const satisfies ConfigSchema;

export default function SwitchScreen() {
  const config = useConfig(schema);

  return (
    <DemoPage
      schema={schema}
      config={config}
      renderPreview={(v) => (
        <Switch defaultSelected={false} icon={v.icon} disabled={v.disabled}>
          <SwitchToggle />
          <Text>{v.label}</Text>
        </Switch>
      )}
    />
  );
}
