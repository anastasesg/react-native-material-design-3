import React from 'react';
import { Chip, ChipAvatar, ChipGroup, ChipTrailing } from 'react-native-material-design/ui/chips';
import { Icon } from 'react-native-material-design/ui/icon';
import { Text } from 'react-native-material-design/ui/text';

import { DemoPage } from '../../components/demo/demo-page';
import type { ConfigSchema, ConfigValues } from '../../components/demo/types';
import { useConfig } from '../../components/demo/use-config';

const schema = {
  type: {
    type: 'select',
    label: 'Type',
    options: ['assist', 'filter', 'input', 'suggestion'],
    default: 'assist',
  },
  elevation: {
    type: 'select',
    label: 'Elevation',
    options: ['flat', 'elevated'],
    default: 'flat',
  },
  disabled: { type: 'switch', label: 'Disabled', default: false },
  selected: { type: 'switch', label: 'Selected (filter and input, single chip)', default: false },
  label: { type: 'text', label: 'Label', default: 'Chip' },
  maxLines: { type: 'number', label: 'Label lines', min: 1, max: 3, step: 1, default: 1 },
  icon: { type: 'switch', label: 'Leading icon', default: false },
  checkmark: { type: 'switch', label: 'Checkmark when selected (filter)', default: true },
  avatar: { type: 'switch', label: 'Avatar (input)', default: false },
  trailing: { type: 'switch', label: 'Trailing icon (filter and input)', default: false },
  selectionMode: {
    type: 'select',
    label: 'Chip group',
    options: ['none', 'row', 'single', 'multi'],
    default: 'none',
  },
  required: { type: 'switch', label: 'Group: keep one selected (single, multi)', default: false },
} as const satisfies ConfigSchema;

type Values = ConfigValues<typeof schema>;

const GROUP_ITEMS = ['One', 'Two', 'Three'] as const;

/**
 * The parts of one chip, as an array of keyed elements so they are the chip's direct children: the
 * chip's DEV label check reads its children, and a wrapper component would hide the label from it.
 */
function chipParts(v: Values) {
  const selectable = v.type === 'filter' || v.type === 'input';
  const checkmark = v.checkmark && v.type === 'filter';
  return [
    v.avatar && v.type === 'input' ? (
      <ChipAvatar key="avatar" source={require('../../assets/images/react-logo.png')} />
    ) : null,
    v.icon || checkmark ? (
      <Icon
        key="icon"
        name={v.icon ? 'stars' : undefined}
        selectedName={checkmark ? 'check' : undefined}
        variant="outlined"
      />
    ) : null,
    <Text key="label" numberOfLines={v.maxLines}>
      {v.label}
    </Text>,
    v.trailing && selectable ? (
      <ChipTrailing key="trailing">
        <Icon name="close" />
      </ChipTrailing>
    ) : null,
  ];
}

export default function ChipsScreen() {
  const config = useConfig(schema);

  return (
    <DemoPage
      schema={schema}
      config={config}
      renderPreview={(v) => {
        const selectable = v.type === 'filter' || v.type === 'input';
        const groupProps = { type: v.type, elevation: v.elevation, disabled: v.disabled };

        if (v.selectionMode === 'row') {
          return (
            <ChipGroup {...groupProps}>
              {GROUP_ITEMS.map((item) => (
                <Chip key={item}>{chipParts({ ...v, label: item })}</Chip>
              ))}
            </ChipGroup>
          );
        }
        if (v.selectionMode === 'single') {
          return (
            <ChipGroup {...groupProps} selectionMode="single" required={v.required} defaultValue="One">
              {GROUP_ITEMS.map((item) => (
                <Chip key={item} value={item}>
                  {chipParts({ ...v, label: item })}
                </Chip>
              ))}
            </ChipGroup>
          );
        }
        if (v.selectionMode === 'multi') {
          return (
            <ChipGroup {...groupProps} selectionMode="multi" required={v.required} defaultValue={['One']}>
              {GROUP_ITEMS.map((item) => (
                <Chip key={item} value={item}>
                  {chipParts({ ...v, label: item })}
                </Chip>
              ))}
            </ChipGroup>
          );
        }
        return (
          <Chip
            {...groupProps}
            selected={selectable ? v.selected : undefined}
            onSelectedChange={selectable ? (next) => config.set('selected', next) : undefined}
          >
            {chipParts(v)}
          </Chip>
        );
      }}
    />
  );
}
