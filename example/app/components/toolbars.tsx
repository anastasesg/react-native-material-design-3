import React from 'react';
import { FAB } from 'react-native-material-design/ui/fab';
import { Icon } from 'react-native-material-design/ui/icon';
import { IconButton } from 'react-native-material-design/ui/icon-button';
import { Toolbar, ToolbarContainer, ToolbarFab } from 'react-native-material-design/ui/toolbars';

import { DemoPage } from '../../components/demo/demo-page';
import type { ConfigSchema } from '../../components/demo/types';
import { useConfig } from '../../components/demo/use-config';

const schema = {
  variant: {
    type: 'select',
    label: 'Variant',
    options: ['docked', 'floating'],
    default: 'docked',
  },
  colorStyle: {
    type: 'select',
    label: 'Color style',
    options: ['standard', 'vibrant'],
    default: 'standard',
  },
  layout: {
    type: 'select',
    label: 'Layout (floating only)',
    options: ['horizontal', 'vertical'],
    default: 'horizontal',
  },
  elevated: { type: 'switch', label: 'Elevated (floating only)', default: true },
  fab: { type: 'switch', label: 'With FAB (floating only)', default: false },
} as const satisfies ConfigSchema;

const TOOLBAR_ICONS = [
  { name: 'format_bold', label: 'Bold' },
  { name: 'format_italic', label: 'Italic' },
  { name: 'format_underlined', label: 'Underline' },
  { name: 'link', label: 'Link' },
] as const;

export default function ToolbarsScreen() {
  const config = useConfig(schema);

  return (
    <DemoPage
      schema={schema}
      config={config}
      renderPreview={(v) => {
        const floating = v.variant === 'floating';

        return (
          <Toolbar
            variant={v.variant}
            colorStyle={v.colorStyle}
            // A docked toolbar is always horizontal, so the vertical option only goes to a floating one.
            layout={floating ? v.layout : 'horizontal'}
            elevated={v.elevated}
          >
            <ToolbarContainer>
              {TOOLBAR_ICONS.map(({ name, label }) => (
                <IconButton key={name} accessibilityLabel={label}>
                  <Icon name={name} />
                </IconButton>
              ))}
            </ToolbarContainer>
            {floating && v.fab && (
              <ToolbarFab>
                <FAB accessibilityLabel="Add">
                  <Icon name="add" />
                </FAB>
              </ToolbarFab>
            )}
          </Toolbar>
        );
      }}
    />
  );
}
