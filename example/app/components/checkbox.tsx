import React from 'react';
import { Checkbox, CheckboxToggle } from 'react-native-material-design/ui/checkbox';
import { Text } from 'react-native-material-design/ui/text';

import { DemoPage } from '../../components/demo/demo-page';
import type { ConfigSchema } from '../../components/demo/types';
import { useConfig } from '../../components/demo/use-config';

const schema = {
  value: {
    type: 'select',
    label: 'Value',
    options: ['unselected', 'selected', 'indeterminate'],
    default: 'unselected',
  },
  error: { type: 'switch', label: 'Error', default: false },
  disabled: { type: 'switch', label: 'Disabled', default: false },
  label: { type: 'text', label: 'Label', default: 'Option' },
} as const satisfies ConfigSchema;

export default function CheckboxScreen() {
  const config = useConfig(schema);

  return (
    <DemoPage
      schema={schema}
      config={config}
      renderPreview={(v) => (
        <Checkbox value={v.value} error={v.error} disabled={v.disabled}>
          <CheckboxToggle />
          <Text>{v.label}</Text>
        </Checkbox>
      )}
    />
  );
}
