import { type ProfilerOnRenderCallback, type RefObject, useCallback, useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { Text } from 'react-native-material-design/ui/text';
import { StyleSheet } from 'react-native-unistyles';

// ---------------------------------------------------------------------------
// Stats
// ---------------------------------------------------------------------------

/** What the Profiler reported since the config values last changed. Times are in ms. */
type RenderStats = { commits: number; last: number; total: number };

const emptyStats = (): RenderStats => ({ commits: 0, last: 0, total: 0 });

/** How often the strip looks at the stats. It sets state only when they changed, so an idle screen does not render. */
const POLL_MS = 250;

/**
 * The `onRender` of the `<Profiler>` around a preview, and the stats it fills. `onRender` closes over the screen's
 * config values: the first commit with values it has not seen clears the tally and is counted in the new one, so the
 * reset does not depend on the order in which effects of siblings run. The stats are read only in callbacks and timers.
 */
export function useRenderProfile(values: unknown) {
  const stats = useRef<RenderStats>(emptyStats());
  const seen = useRef<unknown>(null);

  const onRender = useCallback<ProfilerOnRenderCallback>(
    (_id, _phase, actualDuration) => {
      if (seen.current !== values) {
        seen.current = values;
        stats.current = emptyStats();
      }
      const current = stats.current;
      current.commits += 1;
      current.last = actualDuration;
      current.total += actualDuration;
    },
    [values],
  );

  return { stats, onRender };
}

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
  const [shown, setShown] = useState<RenderStats>(emptyStats);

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
