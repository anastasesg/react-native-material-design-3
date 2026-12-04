import React from 'react';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { IconButton } from 'react-native-material-design-3/ui/icon-button';

import { DemoPage } from '@/components/demo/demo-page';
import type { ConfigSchema } from '@/data/config-types';
import { useConfig } from '@/hooks/use-config';

const schema = {
  variant: {
    type: 'select',
    label: 'Variant',
    options: ['filled', 'tonal', 'outlined', 'standard'],
    default: 'filled',
  },
  size: {
    type: 'slider',
    label: 'Size',
    stops: ['xsmall', 'small', 'medium', 'large', 'xlarge'],
    default: 'medium',
  },
  shape: {
    type: 'select',
    label: 'Shape',
    options: ['rounded', 'square'],
    default: 'rounded',
  },
  width: {
    type: 'select',
    label: 'Width',
    options: ['narrow', 'regular', 'wide'],
    default: 'regular',
  },
  disabled: { type: 'switch', label: 'Disabled', default: false },
  toggle: { type: 'switch', label: 'Toggle mode', default: false },
  iconName: { type: 'symbol', label: 'Icon name', placeholder: 'Search icons...', default: 'stars' },
  selectedIconName: {
    type: 'symbol',
    label: 'Selected icon (toggle)',
    placeholder: 'Search selected icon...',
    default: '',
    optional: true,
  },
  tooltip: { type: 'text', label: 'Tooltip', default: '' },
} as const satisfies ConfigSchema;

export default function IconButtonsScreen() {
  const config = useConfig(schema);

  return (
    <DemoPage
      schema={schema}
      config={config}
      renderPreview={(v) => (
        <IconButton
          variant={v.variant}
          size={v.size}
          shape={v.shape}
          width={v.width}
          disabled={v.disabled}
          toggle={v.toggle}
          defaultSelected={false}
          accessibilityLabel={v.iconName}
          tooltip={v.tooltip || undefined}
        >
          <Icon name={v.iconName} selectedName={v.selectedIconName || undefined} />
        </IconButton>
      )}
    />
  );
}
