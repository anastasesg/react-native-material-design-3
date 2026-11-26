import React from 'react';
import { Button } from 'react-native-material-design/ui/button';
import { Icon } from 'react-native-material-design/ui/icon';
import { SplitButton, SplitButtonTrailing } from 'react-native-material-design/ui/split-button';
import { Text } from 'react-native-material-design/ui/text';

import { DemoPage } from '../../components/demo/demo-page';
import type { ConfigSchema } from '../../components/demo/types';
import { useConfig } from '../../components/demo/use-config';

const schema = {
  variant: {
    type: 'select',
    label: 'Variant',
    options: ['filled', 'elevated', 'tonal', 'outlined'],
    default: 'filled',
  },
  size: {
    type: 'slider',
    label: 'Size',
    stops: ['xsmall', 'small', 'medium', 'large', 'xlarge'],
    default: 'medium',
  },
  disabled: { type: 'switch', label: 'Disabled', default: false },
  icon: {
    type: 'select',
    label: 'Icon',
    options: ['leading', 'icon-only', 'none'],
    default: 'leading',
  },
  iconName: { type: 'symbol', label: 'Icon name', placeholder: 'Search icons...', default: 'add' },
  label: { type: 'text', label: 'Label', default: 'Create' },
  open: { type: 'switch', label: 'Controlled open (trailing)', default: false },
  shapeMorph: { type: 'switch', label: 'Shape morph on press', default: true },
} as const satisfies ConfigSchema;

const NO_SHAPE_MORPH = {} as const;

export default function SplitButtonsScreen() {
  const config = useConfig(schema);

  return (
    <DemoPage
      schema={schema}
      config={config}
      renderPreview={(v) => {
        const showIcon = v.icon !== 'none';
        const iconOnly = v.icon === 'icon-only';
        const interactionShapes = v.shapeMorph ? undefined : NO_SHAPE_MORPH;

        return (
          <SplitButton variant={v.variant} size={v.size} disabled={v.disabled} open={v.open || undefined}>
            <Button interactionShapes={interactionShapes} accessibilityLabel={iconOnly ? v.iconName : undefined}>
              {showIcon && <Icon name={v.iconName} />}
              {!iconOnly && <Text>{v.label}</Text>}
            </Button>
            <SplitButtonTrailing
              interactionShapes={interactionShapes}
              accessibilityLabel={`More ${v.label.toLowerCase()} options`}
            />
          </SplitButton>
        );
      }}
    />
  );
}
