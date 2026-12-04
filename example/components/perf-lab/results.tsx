import { type RefObject, useEffect, useRef, useState } from 'react';
import { Platform, View } from 'react-native';
import { Button } from 'react-native-material-design-3/ui/button';
import { Text } from 'react-native-material-design-3/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import {
  listMode,
  MEASURE_ROUNDS,
  MEASURE_VIEWS,
  SECTIONS,
  SETTLE_ALL_MS,
  SETTLE_MS,
  UNMOUNT_WAIT_MS,
  type ViewId,
} from '@/data/perf-lab-sections';
import { emptyStats, STAT_IDS, type Stats } from '@/data/perf-lab-stats';
import { formatRun, formatStats } from '@/utilities/perf-report';
import { clearTimeline, timeline } from '@/utilities/perf-timeline';
import { sleep } from '@/utilities/sleep';

const scope = { stats: STAT_IDS, sections: SECTIONS };

type ResultsProps = { stats: RefObject<Stats>; remounts: number; onView: (view: ViewId) => void };

/** Its own state, so showing the numbers re-renders no profiled section. */
export function Results({ stats, remounts, onView }: ResultsProps) {
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const running = useRef(false);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const log = () => {
    const block = `${formatStats(stats.current, remounts, STAT_IDS, listMode.memoizedRows)}\n\n${formatRun('what is mounted now', stats.current, timeline, scope)}`;
    console.log(`\n${block}\n`);
    setText(block);
  };
  const reset = () => {
    stats.current = emptyStats();
    clearTimeline();
    setText('');
  };

  // Each run unmounts everything first, so the unmount of the previous tree is not in the next mount's commit, then
  // clears the stats and the stamps and mounts one view. The state it sets is this component's own and the screen's
  // view; no section re-renders for the report.
  const measure = async () => {
    if (running.current) return;
    running.current = true;
    setBusy(true);
    setText('');
    const blocks = [
      'host-frame perf: effect timing',
      `platform: ${Platform.OS} ${String(Platform.Version)} | dev: ${String(__DEV__)} | rounds: ${MEASURE_ROUNDS} | at: ${new Date().toISOString()}`,
    ];
    for (let round = 1; round <= MEASURE_ROUNDS; round += 1) {
      for (const view of MEASURE_VIEWS) {
        if (!mounted.current) break;
        onView('none');
        await sleep(UNMOUNT_WAIT_MS);
        stats.current = emptyStats();
        clearTimeline();
        onView(view);
        await sleep(view === 'all' ? SETTLE_ALL_MS : SETTLE_MS);
        blocks.push('', formatRun(`round ${round}, view ${view}`, stats.current, timeline, scope));
      }
    }
    running.current = false;
    if (!mounted.current) return;
    const report = blocks.join('\n');
    console.log(`\n${report}\n`);
    setText(report);
    setBusy(false);
  };

  return (
    <View style={styles.section}>
      <View style={styles.row}>
        <Button onPress={log}>
          <Text>Log baseline</Text>
        </Button>
        <Button variant="outlined" onPress={reset}>
          <Text>Reset</Text>
        </Button>
        <Button variant="tonal" disabled={busy} onPress={measure}>
          <Text>{busy ? 'Measuring…' : 'Measure sections'}</Text>
        </Button>
      </View>
      {text !== '' && (
        <Text variant="body" size="small" style={styles.mono} selectable>
          {text}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  section: {
    gap: theme.spacing[150],
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: theme.spacing[100],
  },
  mono: {
    fontFamily: Platform.select({ ios: 'Menlo', default: 'monospace' }),
  },
}));
