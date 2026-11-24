import React from 'react';
import { View } from 'react-native';
import { IconButton, IconButtonIcon } from 'react-native-material-design/ui/icon-button';
import {
  Search,
  SearchBack,
  SearchBar,
  SearchContent,
  SearchHeader,
  SearchInput,
  SearchLeadingIcon,
  SearchView,
} from 'react-native-material-design/ui/search';
import { Text } from 'react-native-material-design/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import { DemoPage } from '../../components/demo/demo-page';
import type { ConfigSchema } from '../../components/demo/types';
import { useConfig } from '../../components/demo/use-config';

const SUGGESTIONS = ['Suggested result 1', 'Suggested result 2', 'Suggested result 3'];

const schema = {
  layout: {
    type: 'select',
    label: 'Layout',
    options: ['full-screen', 'docked'],
    default: 'full-screen',
  },
  open: { type: 'switch', label: 'Open', default: false },
  disabled: { type: 'switch', label: 'Disabled', default: false },
  autoFocus: { type: 'switch', label: 'Autofocus input', default: true },
  leadingIcon: { type: 'switch', label: 'Leading icon', default: true },
  trailingAction: { type: 'switch', label: 'Trailing action', default: true },
} as const satisfies ConfigSchema;

export default function SearchScreen() {
  const config = useConfig(schema);
  const [query, setQuery] = React.useState('');

  return (
    <DemoPage
      title="Search"
      description="Search allows users to enter a keyword or phrase to find relevant content"
      schema={schema}
      config={config}
      renderPreview={(v) => (
        <View style={styles.stretch}>
          <Search
            layout={v.layout}
            open={v.open}
            onOpenChange={(open) => config.set('open', open)}
            disabled={v.disabled}
          >
            <SearchBar>
              {v.leadingIcon && <SearchLeadingIcon name="search" />}
              <SearchInput placeholder="Search" value={query} />
              {v.trailingAction && (
                <IconButton accessibilityLabel="Voice search">
                  <IconButtonIcon name="mic" />
                </IconButton>
              )}
            </SearchBar>
            <SearchView>
              <SearchHeader>
                <SearchBack />
                <SearchInput placeholder="Search" value={query} onChangeText={setQuery} autoFocus={v.autoFocus} />
                {v.trailingAction && (
                  <IconButton accessibilityLabel="Voice search">
                    <IconButtonIcon name="mic" />
                  </IconButton>
                )}
              </SearchHeader>
              <SearchContent>
                <View style={styles.suggestions}>
                  {SUGGESTIONS.map((item) => (
                    <View key={item} style={styles.suggestionItem}>
                      <Text variant="body" size="large">
                        {item}
                      </Text>
                    </View>
                  ))}
                </View>
              </SearchContent>
            </SearchView>
          </Search>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create(() => ({
  stretch: {
    alignSelf: 'stretch',
  },
  suggestions: {
    paddingVertical: 8,
  },
  suggestionItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
}));
