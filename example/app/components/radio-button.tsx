import React from 'react';
import {
  RadioButton,
  RadioButtonGroup,
  RadioButtonLabel,
  RadioButtonToggle,
} from 'react-native-material-design/ui/radio-button';

import { DemoPage } from '../../components/demo/demo-page';
import type { ConfigSchema } from '../../components/demo/types';
import { useConfig } from '../../components/demo/use-config';

const schema = {
  standalone: { type: 'switch', label: 'Standalone (no group)', default: false },
  disabled: { type: 'switch', label: 'Disabled', default: false },
  optionCount: { type: 'number', label: 'Option count', min: 2, max: 5, default: 3 },
} as const satisfies ConfigSchema;

function renderOptions(count: number) {
  return Array.from({ length: count }, (_, i) => (
    <RadioButton key={i} value={`option-${i + 1}`}>
      <RadioButtonToggle />
      <RadioButtonLabel>{`Option ${i + 1}`}</RadioButtonLabel>
    </RadioButton>
  ));
}

export default function RadioButtonScreen() {
  const config = useConfig(schema);

  return (
    <DemoPage
      schema={schema}
      config={config}
      renderPreview={(v) =>
        v.standalone ? (
          // Outside a group each button owns its state: a press selects it and nothing deselects it.
          <RadioButton disabled={v.disabled}>
            <RadioButtonToggle />
            <RadioButtonLabel>Standalone</RadioButtonLabel>
          </RadioButton>
        ) : (
          <RadioButtonGroup defaultValue="option-1" disabled={v.disabled}>
            {renderOptions(v.optionCount)}
          </RadioButtonGroup>
        )
      }
    />
  );
}
