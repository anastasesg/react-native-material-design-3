import React from 'react';
import { Button, ButtonLabel } from 'react-native-material-design/ui/button';
import {
  ButtonGroup,
  ButtonGroupItem,
  type ButtonGroupSelectionMode,
  type ButtonGroupShape,
  type ButtonGroupSize,
  type ButtonGroupVariant,
} from 'react-native-material-design/ui/button-group';
import { IconButton, IconButtonIcon } from 'react-native-material-design/ui/icon-button';

import { DemoPage } from '../../components/demo/demo-page';
import type { ConfigSchema } from '../../components/demo/types';
import { useConfig } from '../../components/demo/use-config';

const schema = {
  variant: {
    type: 'select',
    label: 'Variant',
    options: ['standard', 'connected'],
    default: 'standard',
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
  content: {
    type: 'select',
    label: 'Content',
    options: ['label', 'icon'],
    default: 'label',
  },
  disabled: { type: 'switch', label: 'Disabled', default: false },
  selectionMode: {
    type: 'select',
    label: 'Selection mode',
    options: ['none', 'single', 'multi'],
    default: 'none',
  },
  required: { type: 'switch', label: 'Selection required', default: false },
  toggle: { type: 'switch', label: 'Toggle buttons (no selection mode)', default: false },
  buttonCount: { type: 'number', label: 'Button count', min: 2, max: 6, default: 3 },
} as const satisfies ConfigSchema;

const LABELS = ['Day', 'Week', 'Month', 'Year', 'Decade', 'Century'] as const;

const ICONS = [
  'format_align_left',
  'format_align_center',
  'format_align_right',
  'format_align_justify',
  'format_indent_increase',
  'format_indent_decrease',
] as const;

/** Standard groups mix colors, as the spec allows. Connected groups keep one, because mixing hides the selection. */
const STANDARD_VARIANTS = ['filled', 'tonal', 'outlined'] as const;

type GroupPreviewProps = {
  variant: ButtonGroupVariant;
  size: ButtonGroupSize;
  shape: ButtonGroupShape;
  content: 'label' | 'icon';
  disabled: boolean;
  selectionMode: 'none' | ButtonGroupSelectionMode;
  required: boolean;
  toggle: boolean;
  buttonCount: number;
};

/**
 * The group the way a consumer writes it: one `ButtonGroupItem` per bare button. With a selection mode no
 * button carries a `toggle`, because the group makes each one a toggle. Selection is controlled here so the
 * demo shows the value the group reports.
 */
function GroupPreview({ selectionMode, required, toggle, buttonCount, content, ...group }: GroupPreviewProps) {
  const [single, setSingle] = React.useState<string | null>('item-0');
  const [multi, setMulti] = React.useState<string[]>([]);

  const ids = Array.from({ length: buttonCount }, (_, i) => `item-${i}`);
  // A shrinking count can remove the selected item, so the group only ever sees items that exist.
  const singleValue = single !== null && ids.includes(single) ? single : null;
  const multiValue = multi.filter((id) => ids.includes(id));

  // An explicit `toggle` wins over the group, so it is only passed when the group manages nothing.
  const ownToggle = selectionMode === 'none' ? toggle : undefined;

  const items = ids.map((id, i) => {
    const variant = group.variant === 'connected' ? 'tonal' : STANDARD_VARIANTS[i % STANDARD_VARIANTS.length];
    return (
      <ButtonGroupItem key={id} value={id}>
        {content === 'icon' ? (
          <IconButton
            variant={variant}
            toggle={ownToggle}
            tooltip={LABELS[i % LABELS.length]}
            accessibilityLabel={LABELS[i % LABELS.length]}
          >
            <IconButtonIcon name={ICONS[i % ICONS.length]} selectedName={ICONS[i % ICONS.length]} />
          </IconButton>
        ) : (
          <Button variant={variant} toggle={ownToggle}>
            <ButtonLabel>{LABELS[i % LABELS.length]}</ButtonLabel>
          </Button>
        )}
      </ButtonGroupItem>
    );
  });

  if (selectionMode === 'single') {
    return (
      <ButtonGroup {...group} selectionMode="single" required={required} value={singleValue} onValueChange={setSingle}>
        {items}
      </ButtonGroup>
    );
  }
  if (selectionMode === 'multi') {
    return (
      <ButtonGroup {...group} selectionMode="multi" required={required} value={multiValue} onValueChange={setMulti}>
        {items}
      </ButtonGroup>
    );
  }
  return <ButtonGroup {...group}>{items}</ButtonGroup>;
}

export default function ButtonGroupsScreen() {
  const config = useConfig(schema);

  return (
    <DemoPage
      title="Button groups"
      description="Organize buttons and add interactions between them"
      schema={schema}
      config={config}
      renderPreview={(v) => (
        <GroupPreview
          variant={v.variant}
          size={v.size}
          shape={v.shape}
          content={v.content}
          disabled={v.disabled}
          selectionMode={v.selectionMode}
          required={v.required}
          toggle={v.toggle}
          buttonCount={v.buttonCount}
        />
      )}
    />
  );
}
