import React, { useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Icon, Icons, MaterialSymbol } from 'react-native-material-design/ui/icon';
import {
  Menu,
  MenuItem,
  MenuItemLabel,
  MenuItemLeadingIcon,
  MenuTrigger,
  MenuView,
} from 'react-native-material-design/ui/menus';
import { Text } from 'react-native-material-design/ui/text';
import {
  TextField,
  TextFieldContainer,
  TextFieldInput,
  TextFieldLabel,
} from 'react-native-material-design/ui/text-field';
import { StyleSheet } from 'react-native-unistyles';

type IconPickerProps = {
  /** The chosen symbol, or `''` when none is chosen. */
  value: MaterialSymbol | '';
  /** Called with the chosen symbol, or `''` when the person picks "None" (only offered when `clearable`). */
  onChange: (name: MaterialSymbol | '') => void;
  /** Adds a "None" entry at the top of the list so a chosen symbol can be cleared. */
  clearable?: boolean;
  /** Placeholder text for the search field. */
  placeholder?: string;
};

const MAX_RESULTS = 30;

export function IconPicker({ value, onChange, clearable = false, placeholder = 'Search icons...' }: IconPickerProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const filtered: MaterialSymbol[] = useMemo(() => {
    if (!query) return Icons.slice(0, MAX_RESULTS);
    const q = query.toLowerCase().replace(/\s+/g, '_');
    const results: MaterialSymbol[] = [];
    for (const name of Icons) {
      if (name.includes(q)) results.push(name);
      if (results.length >= MAX_RESULTS) break;
    }
    return results;
  }, [query]);

  const handleSelect = (name: MaterialSymbol | '') => {
    onChange(name);
    setOpen(false);
    setQuery('');
  };

  return (
    <Menu open={open} onOpenChange={setOpen}>
      <MenuTrigger style={styles.anchor}>
        {value !== '' && <Icon name={value} size={24} style={styles.anchorIcon} />}
        <Text variant="body" size="medium" style={styles.anchorName} numberOfLines={1}>
          {value || 'none'}
        </Text>
        <Icon name="arrow_drop_down" size={20} style={styles.anchorChevron} />
      </MenuTrigger>
      {/* The search field stays put while the list below it scrolls, so the menu itself does not. */}
      <MenuView style={styles.menu} scrollable={false}>
        <View style={styles.searchContainer}>
          <TextField variant="outlined">
            <TextFieldContainer>
              <TextFieldInput value={query} onChangeText={setQuery} autoCapitalize="none" />
              <TextFieldLabel>{placeholder}</TextFieldLabel>
            </TextFieldContainer>
          </TextField>
        </View>
        <ScrollView style={styles.list} keyboardShouldPersistTaps="handled">
          {clearable && !query && (
            <MenuItem selected={value === ''} onPress={() => handleSelect('')}>
              <MenuItemLabel>None</MenuItemLabel>
            </MenuItem>
          )}
          {filtered.map((name) => (
            <MenuItem key={name} selected={name === value} onPress={() => handleSelect(name)}>
              <MenuItemLeadingIcon name={name} />
              <MenuItemLabel>{name.replace(/_/g, ' ')}</MenuItemLabel>
            </MenuItem>
          ))}
          {filtered.length === 0 && (
            <View style={styles.empty}>
              <Text variant="body" size="medium" style={styles.emptyText}>
                No icons match "{query}"
              </Text>
            </View>
          )}
        </ScrollView>
      </MenuView>
    </Menu>
  );
}

const styles = StyleSheet.create((theme) => ({
  anchor: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: theme.shape.medium,
    backgroundColor: theme.scheme.surfaceContainerHigh,
  },
  anchorIcon: {
    color: theme.scheme.primary,
  },
  anchorName: {
    flex: 1,
    color: theme.scheme.onSurface,
  },
  anchorChevron: {
    color: theme.scheme.onSurfaceVariant,
  },
  menu: {
    width: 280,
  },
  searchContainer: {
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 4,
  },
  list: {
    maxHeight: 300,
  },
  empty: {
    padding: 16,
    alignItems: 'center',
  },
  emptyText: {
    color: theme.scheme.onSurfaceVariant,
  },
}));
