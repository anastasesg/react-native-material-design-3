import { View } from 'react-native';
import {
  Appbar,
  AppbarActions,
  AppbarContent,
  AppbarLeading,
  AppbarRow,
  AppbarSearch,
  AppbarSubtitle,
  AppbarTitle,
} from 'react-native-material-design/ui/app-bar';
import type { MaterialSymbol } from 'react-native-material-design/ui/icon';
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

const TRAILING_ACTIONS: { icon: MaterialSymbol; label: string }[] = [
  { icon: 'attach_file', label: 'Attach file' },
  { icon: 'today', label: 'Calendar' },
  { icon: 'more_vert', label: 'More options' },
];

const schema = {
  variant: {
    type: 'select',
    label: 'Variant',
    options: ['small', 'medium-flexible', 'large-flexible', 'search'],
    default: 'small',
  },
  elevation: {
    type: 'select',
    label: 'Elevation',
    options: ['flat', 'on-scroll'],
    default: 'flat',
  },
  textAlignment: {
    type: 'select',
    label: 'Text alignment',
    options: ['leading', 'centered'],
    default: 'leading',
  },
  title: { type: 'text', label: 'Title', default: 'Page title' },
  subtitle: { type: 'text', label: 'Subtitle', default: '' },
  leadingIcon: { type: 'switch', label: 'Leading icon', default: true },
  trailingCount: {
    type: 'number',
    label: 'Trailing actions',
    min: 0,
    max: 3,
    default: 2,
  },
} as const satisfies ConfigSchema;

export default function AppBarsScreen() {
  const config = useConfig(schema);

  return (
    <DemoPage
      title="App Bars"
      description="Display labels and navigation controls at the top of the page"
      schema={schema}
      config={config}
      renderPreview={(v) => {
        const leading = v.leadingIcon && (
          <AppbarLeading>
            <IconButton accessibilityLabel="Back">
              <IconButtonIcon name="arrow_back" />
            </IconButton>
          </AppbarLeading>
        );

        const actions = v.trailingCount > 0 && (
          <AppbarActions>
            {TRAILING_ACTIONS.slice(0, v.trailingCount).map(({ icon, label }) => (
              <IconButton key={icon} accessibilityLabel={label}>
                <IconButtonIcon name={icon} />
              </IconButton>
            ))}
          </AppbarActions>
        );

        // In `small` the title block sits in the row, in the flexible variants it sits below it.
        const titleBlock = (
          <AppbarContent>
            <AppbarTitle>{v.title}</AppbarTitle>
            {v.subtitle !== '' && <AppbarSubtitle>{v.subtitle}</AppbarSubtitle>}
          </AppbarContent>
        );

        return (
          <View style={styles.mockScreen}>
            {v.variant === 'search' ? (
              <Appbar variant="search" elevation={v.elevation}>
                <AppbarRow>
                  {leading}
                  <AppbarSearch>
                    <Search layout="docked" style={styles.searchBar}>
                      <SearchBar>
                        <SearchLeadingIcon name="search" />
                        <SearchInput placeholder="Search" />
                        <IconButton accessibilityLabel="Voice search">
                          <IconButtonIcon name="mic" />
                        </IconButton>
                      </SearchBar>
                      <SearchView>
                        <SearchHeader>
                          <SearchBack />
                          <SearchInput placeholder="Search" />
                          <IconButton accessibilityLabel="Voice search">
                            <IconButtonIcon name="mic" />
                          </IconButton>
                        </SearchHeader>
                        <SearchContent>
                          <View style={styles.searchPlaceholder}>
                            <Text variant="body" size="medium" style={styles.muted}>
                              Search suggestions appear here
                            </Text>
                          </View>
                        </SearchContent>
                      </SearchView>
                    </Search>
                  </AppbarSearch>
                  {actions}
                </AppbarRow>
              </Appbar>
            ) : (
              // `Appbar`, not `AppbarHeader`: the header adds the device's top inset, which does not belong in a mock card.
              <Appbar variant={v.variant} elevation={v.elevation} textAlignment={v.textAlignment}>
                <AppbarRow>
                  {leading}
                  {v.variant === 'small' && titleBlock}
                  {actions}
                </AppbarRow>
                {v.variant !== 'small' && titleBlock}
              </Appbar>
            )}

            <View style={styles.mockBody} />
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create((theme) => ({
  mockScreen: {
    alignSelf: 'stretch',
    height: 360,
    backgroundColor: theme.scheme.surface,
    borderRadius: theme.shape.large,
    overflow: 'hidden',
  },
  mockBody: {
    flex: 1,
  },
  muted: {
    color: theme.scheme.onSurfaceVariant,
  },
  searchPlaceholder: {
    padding: 16,
  },
  // Search keeps an animated margin of its own; the app bar row sets the spacing. This replaces that animation.
  searchBar: {
    marginHorizontal: 0,
  },
}));
