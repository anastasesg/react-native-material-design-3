/**
 * Dev-only stress screen for the host frame plan (docs/HOST_FRAME_PLAN.md, D1).
 *
 * Each section renders inside a React `<Profiler>` that sums `actualDuration` per commit,
 * split into mount and update. The list section also profiles its control buttons and its `List`
 * on their own, and can memoize its rows and run each press series on a timer (A5). The totals live in a
 * ref, never in state, so recording a commit does not cause another one. "Log baseline" prints one block to paste into the log.
 *
 * Two more list sections explain the commit right after the list mounts (B10): `list-plain` renders the same
 * rows outside a `List`, so no scope and no registration gate, and `list-bare` renders segmented rows with a
 * label only. "Log baseline" also prints the first commits of each section, with their start and commit times.
 *
 * Effect timing explains what a commit spends outside render (B11). A `Mark` probe sits at the start and the end of
 * every section and stamps `performance.now()` from a layout effect and from a passive effect, in tree order, so the
 * two stamps bracket that section's own effects. `onLayout` on each section's wrapper stamps when the native side laid
 * it out. The stamps go to a module-level list, never to state, so they cause no commit. The view buttons mount all
 * sections or one, and "Measure sections" runs every view in turn (unmounting between runs, so a run holds no
 * previous unmount) and prints one block per run. "Log baseline" prints the stamps of what is mounted now; "Reset" and
 * "Remount all" clear them, so Reset before a Remount all to keep the stats and the stamps from the same mount.
 *
 * Profiler timings exist only in development builds: compare runs on the same build and device.
 */
import { useRouter } from 'expo-router';
import { Profiler, useState } from 'react';
import { ScrollView, View } from 'react-native';
import {
  AppbarContent,
  AppbarHeader,
  AppbarLeading,
  AppbarRow,
  AppbarTitle,
} from 'react-native-material-design-3/ui/app-bar';
import { Button } from 'react-native-material-design-3/ui/button';
import { Divider } from 'react-native-material-design-3/ui/divider';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { IconButton } from 'react-native-material-design-3/ui/icon-button';
import { Text } from 'react-native-material-design-3/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import { Mark } from '@/components/perf-lab/mark';
import { Results } from '@/components/perf-lab/results';
import { SECTION_VIEWS } from '@/components/perf-lab/section-views';
import { SECTIONS, type ViewId, VIEWS } from '@/data/perf-lab-sections';
import { ProfileContext, useSectionStats } from '@/hooks/use-section-stats';
import { clearTimeline, stamp } from '@/utilities/perf-timeline';

// ---------------------------------------------------------------------------
// Screen
// ---------------------------------------------------------------------------

export default function PerfScreen() {
  const router = useRouter();
  const { stats, onRender } = useSectionStats();
  const [remounts, setRemounts] = useState(0);
  const [view, setView] = useState<ViewId>('all');

  return (
    <View style={styles.screen}>
      <AppbarHeader variant="small">
        <AppbarRow>
          <AppbarLeading>
            <IconButton accessibilityLabel="Back" tooltip="Back" onPress={() => router.back()}>
              <Icon name="arrow_back" />
            </IconButton>
          </AppbarLeading>
          <AppbarContent>
            <AppbarTitle>Performance lab</AppbarTitle>
          </AppbarContent>
        </AppbarRow>
      </AppbarHeader>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text variant="body" size="medium" style={styles.hint}>
          Development builds only. Compare runs on the same build and device.
        </Text>
        <View style={styles.row}>
          <Button
            variant="tonal"
            onPress={() => {
              clearTimeline();
              setRemounts((n) => n + 1);
            }}
          >
            <Text>Remount all</Text>
          </Button>
        </View>
        <View style={styles.row}>
          <Text variant="label" size="large">
            Mount
          </Text>
          {VIEWS.map((v) => (
            <Button key={v} variant={view === v ? 'filled' : 'outlined'} size="small" onPress={() => setView(v)}>
              <Text>{v}</Text>
            </Button>
          ))}
        </View>

        <Results stats={stats} remounts={remounts} onView={setView} />

        {SECTIONS.filter((id) => view === 'all' || view === id).map((id) => {
          const { title, Component } = SECTION_VIEWS[id];
          return (
            <View key={id} style={styles.section} onLayout={() => stamp(`${id}:onLayout`)}>
              <Divider />
              <Text variant="title" size="small">
                {title}
              </Text>
              <ProfileContext value={onRender}>
                <Profiler key={`${id}-${remounts}`} id={id} onRender={onRender}>
                  <Mark id={id} edge="start" />
                  <Component />
                  <Mark id={id} edge="end" />
                </Profiler>
              </ProfileContext>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create((theme, rt) => ({
  screen: {
    flex: 1,
    backgroundColor: theme.scheme.surface,
  },
  scroll: {
    flex: 1,
  },
  content: {
    gap: theme.spacing[200],
    paddingTop: theme.spacing[100],
    paddingBottom: rt.insets.bottom + theme.spacing[300],
    paddingHorizontal: theme.spacing[200],
  },
  section: {
    gap: theme.spacing[150],
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: theme.spacing[100],
  },
  hint: {
    color: theme.scheme.onSurfaceVariant,
  },
}));
