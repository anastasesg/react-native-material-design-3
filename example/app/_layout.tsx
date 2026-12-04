import { Slot } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet } from 'react-native-unistyles';

import { FrameHudHost } from '@/components/perf/hud';
import { SettingsHost } from '@/components/settings/settings-host';

export default function Layout() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SettingsHost>
        <Slot />
      </SettingsHost>
      {__DEV__ && <FrameHudHost />}
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
