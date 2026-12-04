import { ScrollView, View } from 'react-native';
import {
  AppbarActions,
  AppbarContent,
  AppbarHeader,
  AppbarRow,
  AppbarSubtitle,
  AppbarTitle,
} from 'react-native-material-design/ui/app-bar';
import { Icon } from 'react-native-material-design/ui/icon';
import { IconButton } from 'react-native-material-design/ui/icon-button';
import { StyleSheet } from 'react-native-unistyles';

import { useOpenSettings } from '../../components/shell/app-shell';
import { ShowcaseCard } from '../../components/showcase/showcase-card';

export default function ShowcaseScreen() {
  const openSettings = useOpenSettings();

  return (
    <View style={styles.screen}>
      <AppbarHeader variant="medium-flexible">
        <AppbarRow>
          <AppbarActions>
            <IconButton accessibilityLabel="Settings" onPress={openSettings}>
              <Icon name="settings" />
            </IconButton>
          </AppbarActions>
        </AppbarRow>
        <AppbarContent>
          <AppbarTitle>Showcase</AppbarTitle>
          <AppbarSubtitle>Canonical layouts built from the library</AppbarSubtitle>
        </AppbarContent>
      </AppbarHeader>
      <ScrollView contentContainerStyle={styles.cards}>
        <ShowcaseCard
          title="Inbox"
          layout="List-detail"
          description="Browse a list and read one item beside it, or in place of it on a small window."
          icon="mail"
          tone="primary"
          route="/showcase/inbox"
        />
        <ShowcaseCard
          title="Discover"
          layout="Feed"
          description="A feed of cards that reflows from one to four columns."
          icon="explore"
          tone="secondary"
          route="/showcase/discover"
        />
        <ShowcaseCard
          title="Plan a trip"
          layout="Supporting pane"
          description="A form with a live summary that follows the window size."
          icon="flight"
          tone="tertiary"
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: {
    flex: 1,
    backgroundColor: theme.scheme.surface,
  },
  cards: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing[200],
    padding: {
      compact: theme.spacing[200],
      medium: theme.spacing[300],
    },
  },
}));
