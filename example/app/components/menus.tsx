import React from 'react';
import { ScrollView, View } from 'react-native';
import { Icon } from 'react-native-material-design/ui/icon';
import { IconButton } from 'react-native-material-design/ui/icon-button';
import {
  Menu,
  MenuDivider,
  MenuGroup,
  MenuItem,
  MenuItemCheck,
  MenuItemContent,
  MenuItemLabel,
  MenuItemLeadingIcon,
  MenuItemSupportingText,
  MenuItemTrailingIcon,
  MenuItemTrailingText,
  MenuSectionLabel,
  MenuTrigger,
  MenuView,
} from 'react-native-material-design/ui/menus';
import { Text } from 'react-native-material-design/ui/text';
import type { SelectionGroupInput } from 'react-native-material-design/utilities/selection';
import { StyleSheet } from 'react-native-unistyles';

import { ConfigPanel } from '../../components/demo/config-panel';
import type { ConfigSchema } from '../../components/demo/types';
import { useConfig } from '../../components/demo/use-config';

const ITEMS = [
  { icon: 'content_cut', label: 'Cut', shortcut: 'Ctrl+X', description: 'Move to the clipboard' },
  { icon: 'content_copy', label: 'Copy', shortcut: 'Ctrl+C', description: 'Copy to the clipboard' },
  { icon: 'content_paste', label: 'Paste', shortcut: 'Ctrl+V', description: 'Insert the clipboard' },
  { icon: 'select_all', label: 'Select all', shortcut: 'Ctrl+A', description: 'Select everything' },
  { icon: 'delete', label: 'Delete', shortcut: 'Del', description: 'Remove the selection' },
  { icon: 'share', label: 'Share', shortcut: '', description: 'Send a link' },
  { icon: 'edit', label: 'Rename', shortcut: 'F2', description: 'Change the name' },
  { icon: 'info', label: 'Properties', shortcut: '', description: 'See the details' },
  { icon: 'download', label: 'Download', shortcut: '', description: 'Save a copy' },
  { icon: 'bookmark', label: 'Bookmark', shortcut: 'Ctrl+D', description: 'Keep for later' },
  { icon: 'print', label: 'Print', shortcut: 'Ctrl+P', description: 'Send to a printer' },
  { icon: 'help', label: 'Help', shortcut: 'F1', description: 'Open the guide' },
] as const;

const schema = {
  // First, so the trigger above the panel is still on screen when it is flipped.
  open: { type: 'switch', label: 'Open', default: false },
  variant: {
    type: 'select',
    label: 'Variant',
    options: ['vertical', 'baseline'],
    default: 'vertical',
  },
  colorStyle: {
    type: 'select',
    label: 'Color style (vertical)',
    options: ['standard', 'vibrant'],
    default: 'standard',
  },
  selectionMode: {
    type: 'select',
    label: 'Selection mode',
    options: ['none', 'single', 'multi'],
    default: 'none',
  },
  required: { type: 'switch', label: 'Selection required', default: false },
  itemCount: { type: 'number', label: 'Item count', min: 2, max: 12, default: 4 },
  groups: { type: 'switch', label: 'Groups with section labels', default: false },
  layout: {
    type: 'select',
    label: 'Layout (vertical, grouped needs groups)',
    options: ['standard', 'grouped'],
    default: 'standard',
  },
  dividers: { type: 'switch', label: 'Dividers', default: false },
  icons: { type: 'switch', label: 'Leading icons', default: true },
  trailing: {
    type: 'select',
    label: 'Trailing',
    options: ['none', 'icon', 'text'],
    default: 'none',
  },
  supportingText: { type: 'switch', label: 'Supporting text', default: false },
  selected: { type: 'switch', label: 'Select first item (no selection mode)', default: false },
  check: { type: 'switch', label: 'Checkmark on selected', default: true },
  closeOnPress: {
    type: 'select',
    label: 'Close on item press',
    options: ['default', 'close', 'stay open'],
    default: 'default',
  },
  disabledItem: { type: 'switch', label: 'Disable the last item', default: false },
  scrollable: { type: 'switch', label: 'Scrollable (standard layout)', default: true },
} as const satisfies ConfigSchema;

/** The schema's `'none'` is no `selectionMode` at all, and `required` belongs only to a mode. */
function toSelection(mode: 'none' | 'single' | 'multi', required: boolean): SelectionGroupInput {
  if (mode === 'single') return { selectionMode: 'single', required, defaultValue: ITEMS[0].label };
  if (mode === 'multi') return { selectionMode: 'multi', required, defaultValue: [ITEMS[0].label] };
  return {};
}

/** `'default'` leaves the prop out, so the menu's selection mode decides. */
function toCloseOnPress(choice: 'default' | 'close' | 'stay open'): boolean | undefined {
  if (choice === 'default') return undefined;
  return choice === 'close';
}

export default function MenusScreen() {
  const config = useConfig(schema);
  const v = config.values;

  const items = ITEMS.slice(0, v.itemCount);
  const half = Math.ceil(items.length / 2);
  const sections = [
    { title: 'Edit', items: items.slice(0, half) },
    { title: 'More', items: items.slice(half) },
  ];
  const lastLabel = items[items.length - 1]?.label;
  const grouped = v.groups && v.layout === 'grouped' && v.variant === 'vertical';

  const renderItems = (list: ReadonlyArray<(typeof ITEMS)[number]>) =>
    list.map((item, i) => (
      <React.Fragment key={item.label}>
        {i > 0 && v.dividers && <MenuDivider />}
        <MenuItem
          value={v.selectionMode === 'none' ? undefined : item.label}
          selected={v.selectionMode === 'none' && v.selected && item.label === ITEMS[0].label ? true : undefined}
          closeOnPress={toCloseOnPress(v.closeOnPress)}
          disabled={v.disabledItem && item.label === lastLabel}
        >
          {v.icons && <MenuItemLeadingIcon name={item.icon} />}
          {v.supportingText ? (
            <MenuItemContent>
              <MenuItemLabel>{item.label}</MenuItemLabel>
              <MenuItemSupportingText>{item.description}</MenuItemSupportingText>
            </MenuItemContent>
          ) : (
            <MenuItemLabel>{item.label}</MenuItemLabel>
          )}
          {v.trailing === 'icon' && <MenuItemTrailingIcon name="chevron_right" />}
          {v.trailing === 'text' && item.shortcut !== '' && (
            <MenuItemTrailingText>{item.shortcut}</MenuItemTrailingText>
          )}
          {v.check && <MenuItemCheck />}
        </MenuItem>
      </React.Fragment>
    ));

  return (
    <View style={styles.root}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text variant="body" size="medium" style={styles.hint}>
          Tap the button to open the menu
        </Text>

        <View style={styles.preview}>
          <Menu
            // A new mode starts with its own default selection.
            key={v.selectionMode}
            variant={v.variant}
            colorStyle={v.variant === 'vertical' ? v.colorStyle : undefined}
            open={v.open}
            onOpenChange={(next) => config.set('open', next)}
            {...toSelection(v.selectionMode, v.required)}
          >
            <MenuTrigger asChild>
              <IconButton accessibilityLabel="More options">
                <Icon name="more_vert" />
              </IconButton>
            </MenuTrigger>
            <MenuView layout={grouped ? 'grouped' : 'standard'} scrollable={grouped ? undefined : v.scrollable}>
              {v.groups
                ? sections.map((section, i) => (
                    <React.Fragment key={section.title}>
                      {/* A grouped menu splits its groups with gaps, so only a standard one takes a divider. */}
                      {i > 0 && v.dividers && !grouped && <MenuDivider />}
                      <MenuGroup>
                        <MenuSectionLabel>{section.title}</MenuSectionLabel>
                        {renderItems(section.items)}
                      </MenuGroup>
                    </React.Fragment>
                  ))
                : renderItems(items)}
            </MenuView>
          </Menu>
        </View>

        <ConfigPanel schema={schema} config={config} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create((theme, rt) => ({
  root: {
    flex: 1,
    backgroundColor: theme.scheme.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingBottom: rt.insets.bottom + 24,
  },
  hint: {
    paddingHorizontal: 20,
    paddingTop: 20,
    color: theme.scheme.onSurfaceVariant,
  },
  preview: {
    alignItems: 'center',
    paddingVertical: 24,
  },
}));
