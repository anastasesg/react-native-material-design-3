import { usePathname } from 'expo-router';
import React, { useCallback, useRef } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { markFirstLayout, markRouteChange } from '@/hooks/use-frame-stats';

// ---------------------------------------------------------------------------
// Navigation timing (development builds, for the frame HUD)
// ---------------------------------------------------------------------------

/**
 * Tells the HUD that the route changed. It renders nothing, and sits ahead of the navigators so that it renders
 * first in the pass that mounts the new screen. Only it re-renders on a route change, not the layout. The
 * destinations stay mounted while another is open, so it ignores a path outside `/components`, whose screens
 * are the only ones the probes wrap.
 */
export function NavigationTimer() {
  const pathname = usePathname();
  if (pathname === '/components' || pathname.startsWith('/components/')) {
    markRouteChange(pathname.split('/')[2] ?? 'index');
  }
  return null;
}

/** Reports the first layout of one screen to the HUD. */
function FirstLayoutProbe({ route, children }: { route: string; children: React.ReactNode }) {
  const reported = useRef(false);
  const onLayout = useCallback(() => {
    if (reported.current) return;
    reported.current = true;
    markFirstLayout(route);
  }, [route]);

  return (
    <View style={styles.screen} onLayout={onLayout}>
      {children}
    </View>
  );
}

/** Wraps every screen of both navigators. A release build passes nothing, so the screens are not wrapped. */
export const screenLayout = __DEV__
  ? ({ route, children }: { route: { name: string }; children: React.ReactElement }) => (
      <FirstLayoutProbe route={route.name}>{children}</FirstLayoutProbe>
    )
  : undefined;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
});
