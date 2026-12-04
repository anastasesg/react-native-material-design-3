import { View } from 'react-native';
import { Button } from 'react-native-material-design-3/ui/button';
import { ButtonGroup } from 'react-native-material-design-3/ui/button-group';
import { ExtendedFAB } from 'react-native-material-design-3/ui/extended-fab';
import { FAB } from 'react-native-material-design-3/ui/fab';
import {
  FABMenu,
  FABMenuClose,
  FABMenuItem,
  FABMenuItems,
  FABMenuTrigger,
  FABMenuView,
} from 'react-native-material-design-3/ui/fab-menu';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { IconButton } from 'react-native-material-design-3/ui/icon-button';
import { SplitButton, SplitButtonTrailing } from 'react-native-material-design-3/ui/split-button';
import { Text } from 'react-native-material-design-3/ui/text';
import { StyleSheet } from 'react-native-unistyles';

// ---------------------------------------------------------------------------
// Previews for the Buttons section of the home
// ---------------------------------------------------------------------------

/** Each preview is the component the way a consumer writes it, inside a `PreviewFrame` that makes it non-interactive. */

export function ButtonGroupPreview() {
  return (
    <ButtonGroup variant="connected">
      <Button value="day" variant="tonal">
        <Text>Day</Text>
      </Button>
      <Button value="week" variant="tonal">
        <Text>Week</Text>
      </Button>
      <Button value="month" variant="tonal">
        <Text>Month</Text>
      </Button>
    </ButtonGroup>
  );
}

export function ButtonPreview() {
  return (
    <View style={styles.row}>
      <Button variant="filled">
        <Text>Filled</Text>
      </Button>
      <Button variant="tonal">
        <Text>Tonal</Text>
      </Button>
      <Button variant="outlined">
        <Text>Outlined</Text>
      </Button>
    </View>
  );
}

export function ExtendedFABPreview() {
  return (
    <ExtendedFAB>
      <Icon name="edit" />
      <Text>Compose</Text>
    </ExtendedFAB>
  );
}

/** Closed: the open menu is a window-anchored overlay, which a card cannot hold. */
export function FABMenuPreview() {
  return (
    <FABMenu>
      <FABMenuTrigger asChild>
        <FAB accessibilityLabel="Open menu">
          <Icon name="add" />
        </FAB>
      </FABMenuTrigger>
      <FABMenuView>
        <FABMenuItems>
          <FABMenuItem>
            <Icon name="photo_camera" />
            <Text>Photo</Text>
          </FABMenuItem>
          <FABMenuItem>
            <Icon name="description" />
            <Text>Document</Text>
          </FABMenuItem>
        </FABMenuItems>
        <FABMenuClose />
      </FABMenuView>
    </FABMenu>
  );
}

export function FABPreview() {
  return (
    <FAB accessibilityLabel="Create">
      <Icon name="add" />
    </FAB>
  );
}

export function IconButtonPreview() {
  return (
    <View style={styles.row}>
      <IconButton variant="filled" accessibilityLabel="Favourite">
        <Icon name="favorite" />
      </IconButton>
      <IconButton variant="tonal" accessibilityLabel="Share">
        <Icon name="share" />
      </IconButton>
      <IconButton variant="outlined" accessibilityLabel="Bookmark">
        <Icon name="bookmark" />
      </IconButton>
      <IconButton variant="standard" accessibilityLabel="More">
        <Icon name="more_vert" />
      </IconButton>
    </View>
  );
}

export function SplitButtonPreview() {
  return (
    <SplitButton>
      <Button>
        <Icon name="send" />
        <Text>Send</Text>
      </Button>
      <SplitButtonTrailing accessibilityLabel="More send options" />
    </SplitButton>
  );
}

const styles = StyleSheet.create((theme) => ({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[100],
  },
}));
