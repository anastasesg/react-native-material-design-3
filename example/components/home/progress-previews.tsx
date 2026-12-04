import { View } from 'react-native';
import { LoadingIndicator } from 'react-native-material-design-3/ui/loading-indicator';
import {
  CircularProgressIndicator,
  LinearProgressIndicator,
} from 'react-native-material-design-3/ui/progress-indicator';
import { StyleSheet } from 'react-native-unistyles';

// ---------------------------------------------------------------------------
// Previews for the Loading & progress section of the home
// ---------------------------------------------------------------------------

export function LoadingIndicatorPreview() {
  return <LoadingIndicator contained />;
}

/** Determinate, so a card holds still and costs no frames. */
export function ProgressIndicatorPreview() {
  return (
    <View style={styles.stack}>
      <CircularProgressIndicator progress={0.6} />
      <View style={styles.linear}>
        <LinearProgressIndicator progress={0.6} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  stack: {
    alignSelf: 'stretch',
    alignItems: 'center',
    gap: theme.spacing[300],
  },
  linear: {
    alignSelf: 'stretch',
    paddingHorizontal: theme.spacing[300],
  },
}));
