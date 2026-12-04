import { type RefObject, useEffect, useState } from 'react';
import { View } from 'react-native';
import { Text } from 'react-native-material-design-3/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import { emptyRenderStats, type RenderStats } from '@/hooks/use-render-profile';

/** How often the strip looks at the stats. It sets state only when they changed, so an idle screen does not render. */
const POLL_MS = 250;

// ---------------------------------------------------------------------------
// ProfileStrip
// ---------------------------------------------------------------------------

type ProfileStripProps = {
  stats: RefObject<RenderStats>;
};

/**
 * Commit count, last commit time and the time summed since the last config change. It sits outside the profiled
 * subtree and updates only its own state, so showing the numbers adds no commit to the tree they measure.
 */
export function ProfileStrip({ stats }: ProfileStripProps) {
  const [shown, setShown] = useState<RenderStats>(emptyRenderStats);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = stats.current;
      setShown((prev) =>
        prev.commits === now.commits && prev.last === now.last && prev.total === now.total ? prev : { ...now });
    }, POLL_MS);
    return () => clearInterval(timer);
  }, [stats]);

  const noun = shown.commits === 1 ? 'commit' : 'commits';

  return (
    <View style={styles.container}>
      <Text variant="label" size="medium" style={styles.text}>
        {`${shown.commits} ${noun} · last ${shown.last.toFixed(1)} ms · ${shown.total.toFixed(1)} ms since change`}
      </Text>
    </View>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create((theme) => ({
  container: {
    backgroundColor: theme.scheme.surfaceContainerLow,
    paddingHorizontal: theme.spacing[200],
    paddingVertical: theme.spacing[100],
  },
  text: {
    color: theme.scheme.onSurfaceVariant,
  },
}));
