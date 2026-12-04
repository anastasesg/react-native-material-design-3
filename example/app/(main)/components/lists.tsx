import React, { useState } from 'react';
import { Divider } from 'react-native-material-design-3/ui/divider';
import { Icon } from 'react-native-material-design-3/ui/icon';
import {
  List,
  ListItem,
  ListItemContent,
  ListItemLabel,
  ListItemLeading,
  ListItemLeadingAvatar,
  ListItemLeadingImage,
  ListItemOverline,
  ListItemSupportingText,
  ListItemTrailing,
  ListItemTrailingText,
} from 'react-native-material-design-3/ui/lists';
import { StyleSheet } from 'react-native-unistyles';

import { DemoPage } from '@/components/demo/demo-page';
import type { ConfigSchema, ConfigValues } from '@/data/config-types';
import { useConfig } from '@/hooks/use-config';
import { noop } from '@/utilities/noop';

const ITEMS = [
  {
    icon: 'person',
    label: 'Alice Johnson',
    overline: 'Contact',
    support: 'Product designer at Acme',
    avatar: 'A',
    trailing: 'Mar 8',
  },
  {
    icon: 'call',
    label: 'Bob Smith',
    overline: 'Recent',
    support: 'Called you 2 hours ago',
    avatar: 'B',
    trailing: 'Mar 7',
  },
  {
    icon: 'mail',
    label: 'Carol Lee',
    overline: 'Message',
    support: 'Sent you a new proposal',
    avatar: 'C',
    trailing: 'Mar 6',
  },
] as const;

const schema = {
  variant: {
    type: 'select',
    label: 'Variant',
    options: ['standard', 'segmented'],
    default: 'standard',
  },
  selectionMode: {
    type: 'select',
    label: 'Selection mode',
    options: ['none', 'single', 'multi'],
    default: 'none',
  },
  required: { type: 'switch', label: 'Required', default: false },
  lines: {
    type: 'select',
    label: 'Lines',
    options: ['1', '2', '3'],
    default: '1',
  },
  leading: {
    type: 'select',
    label: 'Leading',
    options: ['none', 'icon', 'avatar', 'image'],
    default: 'none',
  },
  trailing: {
    type: 'select',
    label: 'Trailing',
    options: ['none', 'icon', 'text'],
    default: 'none',
  },
  overline: { type: 'switch', label: 'Overline', default: false },
  interactive: { type: 'switch', label: 'Interactive', default: true },
  selected: { type: 'switch', label: 'Selected', default: false },
  disabled: { type: 'switch', label: 'Disabled', default: false },
  divider: {
    type: 'select',
    label: 'Divider',
    options: ['none', 'fullWidth', 'inset', 'middleInset'],
    default: 'none',
  },
} as const satisfies ConfigSchema;

type Values = ConfigValues<typeof schema>;

function toLines(value: string): 1 | 2 | 3 {
  if (value === '3') return 3;
  if (value === '2') return 2;
  return 1;
}

export default function ListsScreen() {
  const config = useConfig(schema);
  const [single, setSingle] = useState<string | null>(null);
  const [multi, setMulti] = useState<string[]>([]);

  return (
    <DemoPage
      schema={schema}
      config={config}
      renderPreview={(v) => {
        const items = renderItems(v);
        if (v.selectionMode === 'single') {
          return (
            <List
              style={styles.stretch}
              variant={v.variant}
              accessibilityLabel="Contacts"
              selectionMode="single"
              required={v.required}
              value={single}
              onValueChange={setSingle}
            >
              {items}
            </List>
          );
        }
        if (v.selectionMode === 'multi') {
          return (
            <List
              style={styles.stretch}
              variant={v.variant}
              accessibilityLabel="Contacts"
              selectionMode="multi"
              required={v.required}
              value={multi}
              onValueChange={setMulti}
            >
              {items}
            </List>
          );
        }
        return (
          <List style={styles.stretch} variant={v.variant}>
            {items}
          </List>
        );
      }}
    />
  );
}

function renderItems(v: Values) {
  return ITEMS.map((item, i) => (
    <React.Fragment key={item.label}>
      {i > 0 && v.divider !== 'none' && <Divider variant={v.divider} />}
      <ListItem
        value={v.selectionMode === 'none' ? undefined : item.label}
        lines={toLines(v.lines)}
        selected={v.selectionMode === 'none' ? v.selected : undefined}
        disabled={v.disabled}
        onPress={v.interactive ? noop : undefined}
      >
        {v.leading === 'icon' && (
          <ListItemLeading>
            <Icon name={item.icon} />
          </ListItemLeading>
        )}
        {v.leading === 'avatar' && (
          <ListItemLeading>
            <ListItemLeadingAvatar>{item.avatar}</ListItemLeadingAvatar>
          </ListItemLeading>
        )}
        {v.leading === 'image' && (
          <ListItemLeading>
            <ListItemLeadingImage source={{ uri: `https://picsum.photos/seed/list${i}/56/56` }} />
          </ListItemLeading>
        )}
        <ListItemContent>
          {(v.lines === '3' || v.overline) && <ListItemOverline>{item.overline}</ListItemOverline>}
          <ListItemLabel>{item.label}</ListItemLabel>
          {v.lines !== '1' && <ListItemSupportingText>{item.support}</ListItemSupportingText>}
        </ListItemContent>
        {v.trailing === 'icon' && (
          <ListItemTrailing>
            <Icon name="chevron_right" />
          </ListItemTrailing>
        )}
        {v.trailing === 'text' && (
          <ListItemTrailing>
            <ListItemTrailingText>{item.trailing}</ListItemTrailingText>
          </ListItemTrailing>
        )}
      </ListItem>
    </React.Fragment>
  ));
}

const styles = StyleSheet.create({
  stretch: {
    alignSelf: 'stretch',
  },
});
