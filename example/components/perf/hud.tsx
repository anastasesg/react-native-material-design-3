import { useRouter } from 'expo-router';
import { View } from 'react-native';
import { Button } from 'react-native-material-design-3/ui/button';
import { Card } from 'react-native-material-design-3/ui/card';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { IconButton } from 'react-native-material-design-3/ui/icon-button';
import { Text } from 'react-native-material-design-3/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import {
  type NavigationTiming,
  setFrameHudEnabled,
  useFrameHudEnabled,
  useFrameStats,
  useNavigationTiming,
} from '@/hooks/use-frame-stats';

// ---------------------------------------------------------------------------
// Navigation line
// ---------------------------------------------------------------------------

function navigationLabel(timing: NavigationTiming) {
  if (!timing) return 'nav —';
  return timing.ms === null ? `nav ${timing.route} cached` : `nav ${timing.route} ${timing.ms} ms`;
}

// ---------------------------------------------------------------------------
// FrameHud
// ---------------------------------------------------------------------------

/**
 * UI and JS frame rates and the slow-frame count, over every screen. It samples once a second, and the frame
 * callback and the timer exist only while it is mounted. The wrapper lets touches through everywhere but the card.
 */
function FrameHud() {
  const router = useRouter();
  const stats = useFrameStats();
  const navigation = useNavigationTiming();

  return (
    <View pointerEvents="box-none" style={styles.overlay}>
      <Card variant="elevated" style={styles.card}>
        <View style={styles.row}>
          <Text variant="label" size="medium" style={styles.text}>
            {`UI ${stats.ui} · JS ${stats.js} · slow ${stats.slow}`}
          </Text>
          <IconButton accessibilityLabel="Hide frame HUD" onPress={() => setFrameHudEnabled(false)}>
            <Icon name="close" />
          </IconButton>
        </View>
        <Text variant="label" size="medium" style={styles.text}>
          {navigationLabel(navigation)}
        </Text>
        <Button variant="tonal" onPress={() => router.push('/dev/perf')}>
          <Icon name="speed" />
          <Text>Performance lab</Text>
        </Button>
      </Card>
    </View>
  );
}

// ---------------------------------------------------------------------------
// FrameHudHost
// ---------------------------------------------------------------------------

/** Mounted by the root layout in development builds. Renders the HUD while the settings toggle is on. */
export function FrameHudHost() {
  const enabled = useFrameHudEnabled();
  return enabled ? <FrameHud /> : null;
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create((theme, rt) => ({
  overlay: {
    position: 'absolute',
    bottom: rt.insets.bottom + theme.spacing[100],
    start: theme.spacing[100],
    zIndex: 1000,
  },
  card: {
    padding: theme.spacing[200],
    gap: theme.spacing[100],
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing[100],
  },
  text: {
    color: theme.scheme.onSurface,
  },
}));
