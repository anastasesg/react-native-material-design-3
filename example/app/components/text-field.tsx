import React from 'react';
import { Icon } from 'react-native-material-design/ui/icon';
import { IconButton } from 'react-native-material-design/ui/icon-button';
import {
  TextField,
  TextFieldContainer,
  TextFieldInput,
  TextFieldLabel,
  TextFieldLeading,
  TextFieldPrefix,
  TextFieldSuffix,
  TextFieldSupportingText,
  TextFieldTrailing,
} from 'react-native-material-design/ui/text-field';

import { DemoPage } from '../../components/demo/demo-page';
import type { ConfigSchema } from '../../components/demo/types';
import { useConfig } from '../../components/demo/use-config';

const schema = {
  variant: {
    type: 'select',
    label: 'Variant',
    options: ['filled', 'outlined'],
    default: 'filled',
  },
  error: { type: 'switch', label: 'Error', default: false },
  disabled: { type: 'switch', label: 'Disabled', default: false },
  leadingIcon: { type: 'switch', label: 'Leading icon', default: false },
  trailingIcon: {
    type: 'select',
    label: 'Trailing',
    options: ['none', 'icon', 'button'],
    default: 'none',
  },
  supportingText: { type: 'text', label: 'Supporting text', default: '' },
  multiline: { type: 'switch', label: 'Multiline', default: false },
  label: { type: 'text', label: 'Label', default: 'Label' },
  placeholder: { type: 'text', label: 'Placeholder', default: 'Placeholder' },
  prefix: { type: 'text', label: 'Prefix', default: '' },
  suffix: { type: 'text', label: 'Suffix', default: '' },
} as const satisfies ConfigSchema;

export default function TextFieldScreen() {
  const config = useConfig(schema);

  return (
    <DemoPage
      schema={schema}
      config={config}
      renderPreview={(v) => (
        <TextField variant={v.variant} error={v.error} disabled={v.disabled}>
          <TextFieldContainer>
            {v.leadingIcon && (
              <TextFieldLeading>
                <Icon name="search" />
              </TextFieldLeading>
            )}
            {v.prefix !== '' && <TextFieldPrefix>{v.prefix}</TextFieldPrefix>}
            <TextFieldInput placeholder={v.placeholder} multiline={v.multiline} />
            {v.suffix !== '' && <TextFieldSuffix>{v.suffix}</TextFieldSuffix>}
            {v.trailingIcon === 'icon' && (
              <TextFieldTrailing>
                <Icon name="error" />
              </TextFieldTrailing>
            )}
            {v.trailingIcon === 'button' && (
              <IconButton accessibilityLabel="Clear">
                <Icon name="cancel" />
              </IconButton>
            )}
            <TextFieldLabel>{v.label}</TextFieldLabel>
          </TextFieldContainer>
          {v.supportingText !== '' && <TextFieldSupportingText>{v.supportingText}</TextFieldSupportingText>}
        </TextField>
      )}
    />
  );
}
