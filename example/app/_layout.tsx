import { Slot } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet } from 'react-native-unistyles';

import { FrameHudHost } from '../components/perf/hud';
import { AppShell } from '../components/shell/app-shell';

export default function Layout() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <AppShell>
        <Slot />
      </AppShell>
      {__DEV__ && <FrameHudHost />}
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
