import React from 'react';
import { IconButton, IconButtonIcon } from 'react-native-material-design/ui/icon-button';
import {
  TextField,
  TextFieldContainer,
  TextFieldInput,
  TextFieldLabel,
  TextFieldLeadingIcon,
  TextFieldPrefix,
  TextFieldSuffix,
  TextFieldSupportingText,
  TextFieldTrailingIcon,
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
      title="Text Fields"
      description="Text fields let users enter text into a UI"
      schema={schema}
      config={config}
      renderPreview={(v) => (
        <TextField variant={v.variant} error={v.error} disabled={v.disabled}>
          <TextFieldContainer>
            {v.leadingIcon && <TextFieldLeadingIcon name="search" />}
            {v.prefix !== '' && <TextFieldPrefix>{v.prefix}</TextFieldPrefix>}
            <TextFieldInput placeholder={v.placeholder} multiline={v.multiline} />
            {v.suffix !== '' && <TextFieldSuffix>{v.suffix}</TextFieldSuffix>}
            {v.trailingIcon === 'icon' && <TextFieldTrailingIcon name="error" />}
            {v.trailingIcon === 'button' && (
              <IconButton accessibilityLabel="Clear">
                <IconButtonIcon name="cancel" />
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
