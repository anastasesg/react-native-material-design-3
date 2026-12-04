import { View } from 'react-native';
import {
  AppbarActions,
  AppbarContent,
  AppbarHeader,
  AppbarRow,
  AppbarSubtitle,
  AppbarTitle,
} from 'react-native-material-design-3/ui/app-bar';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { IconButton } from 'react-native-material-design-3/ui/icon-button';
import { Text } from 'react-native-material-design-3/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import { useOpenSettings } from '@/hooks/use-open-settings';

export default function StylesScreen() {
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
          <AppbarTitle>Styles</AppbarTitle>
          <AppbarSubtitle>Color, typography, shape, motion and elevation from the live theme</AppbarSubtitle>
        </AppbarContent>
      </AppbarHeader>
      <View style={styles.body}>
        <Text variant="body" size="large">
          The live style sections arrive here.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: {
    flex: 1,
    backgroundColor: theme.scheme.surface,
  },
  body: {
    padding: theme.spacing[200],
  },
}));
