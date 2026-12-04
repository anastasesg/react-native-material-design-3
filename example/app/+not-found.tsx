import { Link } from 'expo-router';
import { View } from 'react-native';
import { Button } from 'react-native-material-design/ui/button';
import { Icon } from 'react-native-material-design/ui/icon';
import { Text } from 'react-native-material-design/ui/text';
import { StyleSheet } from 'react-native-unistyles';

export default function NotFoundScreen() {
  return (
    <View style={styles.screen}>
      <Text variant="headline" size="medium">
        Page not found
      </Text>
      <Text variant="body" size="large" style={styles.body}>
        This route does not exist in the example app.
      </Text>
      <Link href="/components" asChild>
        <Button>
          <Icon name="widgets" />
          <Text>Go to Components</Text>
        </Button>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing[200],
    padding: theme.spacing[300],
    backgroundColor: theme.scheme.surface,
  },
  body: {
    color: theme.scheme.onSurfaceVariant,
    textAlign: 'center',
  },
}));
