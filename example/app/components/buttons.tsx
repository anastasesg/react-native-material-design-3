import React from 'react';
import type { ElevationLevel } from 'react-native-material-design';
import { Button, ButtonIcon, ButtonLabel } from 'react-native-material-design/ui/button';

import { DemoPage } from '../../components/demo/demo-page';
import type { ConfigSchema } from '../../components/demo/types';
import { useConfig } from '../../components/demo/use-config';

const schema = {
  variant: {
    type: 'select',
    label: 'Variant',
    options: ['filled', 'elevated', 'tonal', 'outlined', 'text'],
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
  disabled: { type: 'switch', label: 'Disabled', default: false },
  toggle: { type: 'switch', label: 'Toggle mode', default: false },
  icon: {
    type: 'select',
    label: 'Icon',
    options: ['leading', 'icon-only', 'none'],
    default: 'leading',
  },
  iconName: { type: 'symbol', label: 'Icon name', placeholder: 'Search icons...', default: 'stars' },
  selectedIconName: {
    type: 'symbol',
    label: 'Selected icon (toggle)',
    placeholder: 'Search selected icon...',
    default: '',
    optional: true,
  },
  label: { type: 'text', label: 'Label', default: 'Label' },
  elevation: {
    type: 'number',
    label: 'Elevation',
    min: 0,
    max: 5,
    step: 1,
    default: -1,
  },
  shapeMorph: { type: 'switch', label: 'Shape morph on press', default: true },
} as const satisfies ConfigSchema;

const NO_SHAPE_MORPH = {} as const;

/** The schema's number field uses -1 for "variant default"; anything else must be a level 0-5. */
function toElevationLevel(n: number): ElevationLevel | undefined {
  switch (n) {
    case 0:
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
      return n;
    default:
      return undefined;
  }
}

export default function ButtonsScreen() {
  const config = useConfig(schema);

  return (
    <DemoPage
      title="Buttons"
      description="Prompt most actions in a UI"
      schema={schema}
      config={config}
      renderPreview={(v) => {
        const showIcon = v.icon !== 'none';
        const iconOnly = v.icon === 'icon-only';
        const elevation = toElevationLevel(v.elevation);
        const interactionShapes = v.shapeMorph ? undefined : NO_SHAPE_MORPH;

        return (
          <Button
            variant={v.variant}
            size={v.size}
            shape={v.shape}
            disabled={v.disabled}
            toggle={v.toggle}
            defaultSelected={false}
            elevation={elevation}
            interactionShapes={interactionShapes}
            accessibilityLabel={iconOnly ? v.iconName : undefined}
          >
            {showIcon && (
              <ButtonIcon name={v.iconName} selectedName={v.selectedIconName || undefined} variant="outlined" />
            )}
            {!iconOnly && <ButtonLabel>{v.label}</ButtonLabel>}
          </Button>
        );
      }}
    />
  );
}
