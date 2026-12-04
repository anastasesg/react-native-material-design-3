import { View } from 'react-native';
import {
  Appbar,
  AppbarActions,
  AppbarContent,
  AppbarLeading,
  AppbarRow,
  AppbarTitle,
} from 'react-native-material-design-3/ui/app-bar';
import { FAB } from 'react-native-material-design-3/ui/fab';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { IconButton } from 'react-native-material-design-3/ui/icon-button';
import { Menu, MenuTrigger } from 'react-native-material-design-3/ui/menus';
import { Search, SearchBar, SearchInput, SearchLeading } from 'react-native-material-design-3/ui/search';
import { Tab, Tabs } from 'react-native-material-design-3/ui/tabs';
import { Text } from 'react-native-material-design-3/ui/text';
import {
  TextField,
  TextFieldContainer,
  TextFieldInput,
  TextFieldLabel,
  TextFieldSupportingText,
} from 'react-native-material-design-3/ui/text-field';
import { Toolbar, ToolbarContainer, ToolbarFab } from 'react-native-material-design-3/ui/toolbars';
import { StyleSheet } from 'react-native-unistyles';

// Previews of the Navigation and input components for the All other components section of the home.
// Each is the component the way a consumer writes it, inside a `PreviewFrame` that makes it non-interactive.

export function AppBarPreview() {
  return (
    <View style={styles.stretchRounded}>
      <Appbar variant="small">
        <AppbarRow>
          <AppbarLeading>
            <IconButton accessibilityLabel="Back">
              <Icon name="arrow_back" />
            </IconButton>
          </AppbarLeading>
          <AppbarContent>
            <AppbarTitle>Inbox</AppbarTitle>
          </AppbarContent>
          <AppbarActions>
            <IconButton accessibilityLabel="Search">
              <Icon name="search" />
            </IconButton>
            <IconButton accessibilityLabel="More">
              <Icon name="more_vert" />
            </IconButton>
          </AppbarActions>
        </AppbarRow>
      </Appbar>
    </View>
  );
}

/** Closed: an open menu is anchored to the window, which a card cannot hold, so the card shows its trigger. */
export function MenuPreview() {
  return (
    <Menu>
      <MenuTrigger asChild>
        <IconButton variant="tonal" accessibilityLabel="More options">
          <Icon name="more_vert" />
        </IconButton>
      </MenuTrigger>
    </Menu>
  );
}

export function SearchPreview() {
  return (
    <View style={styles.stretch}>
      <Search layout="docked">
        <SearchBar>
          <SearchLeading>
            <Icon name="search" />
          </SearchLeading>
          <SearchInput placeholder="Search" />
        </SearchBar>
      </Search>
    </View>
  );
}

export function TabsPreview() {
  return (
    <View style={styles.stretch}>
      <Tabs defaultValue="photos">
        <Tab value="photos">
          <Icon name="photo" />
          <Text>Photos</Text>
        </Tab>
        <Tab value="videos">
          <Icon name="movie" />
          <Text>Videos</Text>
        </Tab>
        <Tab value="albums">
          <Icon name="photo_album" />
          <Text>Albums</Text>
        </Tab>
      </Tabs>
    </View>
  );
}

export function TextFieldPreview() {
  return (
    <View style={styles.stretch}>
      <TextField variant="outlined">
        <TextFieldContainer>
          <TextFieldInput />
          <TextFieldLabel>Label</TextFieldLabel>
        </TextFieldContainer>
        <TextFieldSupportingText>Supporting text</TextFieldSupportingText>
      </TextField>
    </View>
  );
}

export function ToolbarPreview() {
  return (
    <Toolbar variant="floating" colorStyle="vibrant">
      <ToolbarContainer>
        <IconButton accessibilityLabel="Bold">
          <Icon name="format_bold" />
        </IconButton>
        <IconButton accessibilityLabel="Italic">
          <Icon name="format_italic" />
        </IconButton>
        <IconButton accessibilityLabel="Underline">
          <Icon name="format_underlined" />
        </IconButton>
      </ToolbarContainer>
      <ToolbarFab>
        <FAB accessibilityLabel="Add">
          <Icon name="add" />
        </FAB>
      </ToolbarFab>
    </Toolbar>
  );
}

const styles = StyleSheet.create((theme) => ({
  stretch: {
    alignSelf: 'stretch',
  },
  stretchRounded: {
    alignSelf: 'stretch',
    borderRadius: theme.shape.medium,
    overflow: 'hidden',
  },
}));
