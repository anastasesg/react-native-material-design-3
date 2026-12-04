import { View } from 'react-native';
import { Badge } from 'react-native-material-design-3/ui/badge';
import { Button } from 'react-native-material-design-3/ui/button';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { NavigationBar, NavigationBarItem } from 'react-native-material-design-3/ui/navigation-bar';
import { NavigationDrawer, NavigationDrawerTrigger } from 'react-native-material-design-3/ui/navigation-drawer';
import {
  NavigationRail,
  NavigationRailBadge,
  NavigationRailItem,
  NavigationRailItems,
} from 'react-native-material-design-3/ui/navigation-rail';
import { Text } from 'react-native-material-design-3/ui/text';
import { StyleSheet } from 'react-native-unistyles';

// ---------------------------------------------------------------------------
// Previews for the Navigation section of the home
// ---------------------------------------------------------------------------

export function NavigationBarPreview() {
  return (
    <View style={styles.bar}>
      <NavigationBar defaultValue="home">
        <NavigationBarItem value="home">
          <Icon name="home" />
          <Text>Home</Text>
        </NavigationBarItem>
        <NavigationBarItem value="saved">
          <Badge size="large" count={3}>
            <Icon name="bookmark" selectedName="bookmark_added" />
          </Badge>
          <Text>Saved</Text>
        </NavigationBarItem>
        <NavigationBarItem value="settings">
          <Icon name="settings" />
          <Text>Settings</Text>
        </NavigationBarItem>
      </NavigationBar>
    </View>
  );
}

/** Closed: an open drawer is anchored to the window, which a card cannot hold, so the card shows its trigger. */
export function NavigationDrawerPreview() {
  return (
    <NavigationDrawer>
      <NavigationDrawerTrigger asChild>
        <Button variant="tonal">
          <Icon name="menu" />
          <Text>Navigation</Text>
        </Button>
      </NavigationDrawerTrigger>
    </NavigationDrawer>
  );
}

export function NavigationRailPreview() {
  return (
    <View style={styles.rail}>
      <NavigationRail defaultValue="home">
        <NavigationRailItems>
          <NavigationRailItem value="home">
            <Icon name="home" />
            <Text>Home</Text>
          </NavigationRailItem>
          <NavigationRailItem value="chat">
            <Icon name="chat" />
            <Text>Chat</Text>
            <NavigationRailBadge>3</NavigationRailBadge>
          </NavigationRailItem>
          <NavigationRailItem value="settings">
            <Icon name="settings" />
            <Text>Settings</Text>
          </NavigationRailItem>
        </NavigationRailItems>
      </NavigationRail>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  bar: {
    alignSelf: 'stretch',
    borderRadius: theme.shape.medium,
    overflow: 'hidden',
  },
  rail: {
    alignSelf: 'stretch',
    height: 160,
    flexDirection: 'row',
    borderRadius: theme.shape.medium,
    overflow: 'hidden',
  },
}));
