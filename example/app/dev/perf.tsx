/**
 * Dev-only stress screen for the host frame plan (docs/HOST_FRAME_PLAN.md, D1).
 *
 * Each section renders inside a React `<Profiler>` that sums `actualDuration` per commit,
 * split into mount and update. The list section also profiles its control buttons and its `List`
 * on their own, and can memoize its rows and run each press series on a timer (A5). The totals live in a
 * ref, never in state, so recording a commit does not cause another one. "Log baseline" prints one block to paste into the log.
 *
 * Profiler timings exist only in development builds: compare runs on the same build and device.
 */
import { useRouter } from 'expo-router';
import React, {
  createContext,
  memo,
  Profiler,
  type ProfilerOnRenderCallback,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { Platform, ScrollView, View } from 'react-native';
import { Button } from 'react-native-material-design/ui/button';
import { ButtonGroup } from 'react-native-material-design/ui/button-group';
import { Divider } from 'react-native-material-design/ui/divider';
import { Icon } from 'react-native-material-design/ui/icon';
import { IconButton } from 'react-native-material-design/ui/icon-button';
import { List, ListItem, ListItemContent, ListItemLabel, ListItemLeading } from 'react-native-material-design/ui/lists';
import { Menu, MenuItem, MenuItemLabel, MenuTrigger, MenuView } from 'react-native-material-design/ui/menus';
import { SplitButton, SplitButtonTrailing } from 'react-native-material-design/ui/split-button';
import { Text } from 'react-native-material-design/ui/text';
import { StyleSheet } from 'react-native-unistyles';

const SECTIONS = ['buttons', 'list', 'groups', 'split', 'menu'] as const;
type SectionId = (typeof SECTIONS)[number];

// `list-controls` and `list-items` nest inside `list`: they split the list's cost into the control buttons
// and the `List` with its items (A5). Their numbers are part of the `list` row, not additional to it.
const STAT_IDS = ['buttons', 'list', 'list-controls', 'list-items', 'groups', 'split', 'menu'] as const;
type StatId = (typeof STAT_IDS)[number];

type PhaseStats = { commits: number; total: number; max: number };
type SectionStats = { mount: PhaseStats; update: PhaseStats };
type Stats = Record<StatId, SectionStats>;

const emptyPhase = (): PhaseStats => ({ commits: 0, total: 0, max: 0 });

function emptyStats(): Stats {
  return {
    buttons: { mount: emptyPhase(), update: emptyPhase() },
    list: { mount: emptyPhase(), update: emptyPhase() },
    'list-controls': { mount: emptyPhase(), update: emptyPhase() },
    'list-items': { mount: emptyPhase(), update: emptyPhase() },
    groups: { mount: emptyPhase(), update: emptyPhase() },
    split: { mount: emptyPhase(), update: emptyPhase() },
    menu: { mount: emptyPhase(), update: emptyPhase() },
  };
}

function isStatId(id: string): id is StatId {
  return STAT_IDS.some((s) => s === id);
}

const BUTTON_COUNT = 100;
const LIST_COUNT = 50;
const GROUP_LABELS = ['Day', 'Week', 'Month', 'Year', 'Decade'] as const;
const MENU_LABELS = [
  'Cut',
  'Copy',
  'Paste',
  'Share',
  'Rename',
  'Duplicate',
  'Move',
  'Archive',
  'Delete',
  'Info',
] as const;

/** Printed with the numbers: the memoized and the plain list are two different cases. Set by the list section. */
const listMode = { memoizedRows: false };

/** Gap between two presses of "Run list actions", long enough for the layout effects and `onLayout` to settle. */
const ACTION_GAP_MS = 150;

const ProfileContext = createContext<ProfilerOnRenderCallback>(() => {});

const ms = (n: number) => n.toFixed(2);

function formatStats(stats: Stats, remounts: number): string {
  const lines = [
    'host-frame perf',
    `platform: ${Platform.OS} ${String(Platform.Version)} | dev: ${String(__DEV__)} | remounts: ${remounts} | memoized rows: ${String(listMode.memoizedRows)} | at: ${new Date().toISOString()}`,
    'section       phase   commits  total_ms  mean_ms  max_ms',
  ];
  for (const id of STAT_IDS) {
    for (const phase of ['mount', 'update'] as const) {
      const p = stats[id][phase];
      const mean = p.commits === 0 ? 0 : p.total / p.commits;
      lines.push(
        [
          id.padEnd(13),
          phase.padEnd(7),
          String(p.commits).padStart(7),
          ms(p.total).padStart(9),
          ms(mean).padStart(8),
          ms(p.max).padStart(7),
        ].join(' '),
      );
    }
  }
  return lines.join('\n');
}

// ---------------------------------------------------------------------------
// Sections
// ---------------------------------------------------------------------------

function noop() {}

function ButtonsSection() {
  return (
    <View style={styles.wrap}>
      {Array.from({ length: BUTTON_COUNT }, (_, i) => (
        <Button key={i} size="small" onPress={noop}>
          {i % 2 === 0 && <Icon name="star" />}
          <Text>{`B${i}`}</Text>
        </Button>
      ))}
    </View>
  );
}

type RowProps = { id: number; memoize: boolean };

function RowContent({ id }: RowProps) {
  return (
    <ListItem onPress={noop}>
      <ListItemLeading>
        <Icon name="person" />
      </ListItemLeading>
      <ListItemContent>
        <ListItemLabel>{`Item ${id}`}</ListItemLabel>
      </ListItemContent>
    </ListItem>
  );
}

/**
 * One row component for both modes, so switching the mode re-renders the rows instead of remounting them. With
 * `memoize` on, a press that keeps an item's id re-renders nothing of it from above; with it off, the row
 * re-renders with its parent as a plain component does.
 */
const Row = memo(RowContent, (prev, next) => next.memoize && prev.memoize && prev.id === next.id);

const sleep = (time: number) => new Promise<void>((resolve) => setTimeout(resolve, time));

function ListSection() {
  const onRender = useContext(ProfileContext);
  const [ids, setIds] = useState(() => Array.from({ length: LIST_COUNT }, (_, i) => i));
  const [memoizedRows, setMemoizedRows] = useState(listMode.memoizedRows);
  const nextId = useRef(LIST_COUNT);
  const running = useRef(false);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const add = () => {
    const id = nextId.current;
    nextId.current += 1;
    setIds((prev) => [...prev, id]);
  };
  const removeFirst = () => setIds((prev) => prev.slice(1));
  const reverse = () => setIds((prev) => [...prev].reverse());

  // One action repeated, as the baseline's hand-driven run did it (Add x10, Remove first x10, Reverse x5), so
  // each action's commits and time read on their own after a Reset. A ref guards a second start, because a
  // state flag would add commits to the numbers.
  const runSeries = async (step: () => void, times: number) => {
    if (running.current) return;
    running.current = true;
    for (let i = 0; i < times; i += 1) {
      if (!mounted.current) break;
      step();
      await sleep(ACTION_GAP_MS);
    }
    running.current = false;
  };

  const toggleMemoized = () => {
    listMode.memoizedRows = !listMode.memoizedRows;
    setMemoizedRows(listMode.memoizedRows);
  };

  return (
    <View style={styles.section}>
      <Profiler id="list-controls" onRender={onRender}>
        <View style={styles.row}>
          <Button variant="tonal" size="small" onPress={add}>
            <Text>Add</Text>
          </Button>
          <Button variant="tonal" size="small" onPress={removeFirst}>
            <Text>Remove first</Text>
          </Button>
          <Button variant="tonal" size="small" onPress={reverse}>
            <Text>Reverse</Text>
          </Button>
          <Button variant="outlined" size="small" onPress={() => runSeries(add, 10)}>
            <Text>Run adds x10</Text>
          </Button>
          <Button variant="outlined" size="small" onPress={() => runSeries(removeFirst, 10)}>
            <Text>Run removes x10</Text>
          </Button>
          <Button variant="outlined" size="small" onPress={() => runSeries(reverse, 5)}>
            <Text>Run reverses x5</Text>
          </Button>
          <Button variant="outlined" size="small" toggle selected={memoizedRows} onSelectedChange={toggleMemoized}>
            <Text>Memoize rows</Text>
          </Button>
          <Text variant="body" size="small">{`${ids.length} items`}</Text>
        </View>
      </Profiler>
      <Profiler id="list-items" onRender={onRender}>
        <List variant="segmented" style={styles.stretch}>
          {ids.map((id) => (
            <Row key={id} id={id} memoize={memoizedRows} />
          ))}
        </List>
      </Profiler>
    </View>
  );
}

function GroupsSection() {
  const [single, setSingle] = useState<string | null>(GROUP_LABELS[0]);
  const [multi, setMulti] = useState<string[]>([]);

  return (
    <View style={styles.section}>
      <ButtonGroup variant="connected" selectionMode="single" value={single} onValueChange={setSingle}>
        {GROUP_LABELS.map((label) => (
          <Button key={label} value={label} variant="tonal">
            <Text>{label}</Text>
          </Button>
        ))}
      </ButtonGroup>
      <ButtonGroup variant="standard" selectionMode="multi" value={multi} onValueChange={setMulti}>
        {GROUP_LABELS.map((label) => (
          <Button key={label} value={label} variant="tonal">
            <Text>{label}</Text>
          </Button>
        ))}
      </ButtonGroup>
    </View>
  );
}

function SplitSection() {
  return (
    <SplitButton>
      <Button onPress={noop}>
        <Icon name="add" />
        <Text>Create</Text>
      </Button>
      <SplitButtonTrailing accessibilityLabel="More create options" />
    </SplitButton>
  );
}

function MenuSection() {
  return (
    <Menu>
      <MenuTrigger asChild>
        <IconButton accessibilityLabel="More options">
          <Icon name="more_vert" />
        </IconButton>
      </MenuTrigger>
      <MenuView>
        {MENU_LABELS.map((label) => (
          <MenuItem key={label}>
            <Icon name="label" />
            <MenuItemLabel>{label}</MenuItemLabel>
          </MenuItem>
        ))}
      </MenuView>
    </Menu>
  );
}

const SECTION_VIEWS: Record<SectionId, { title: string; Component: () => React.JSX.Element }> = {
  buttons: { title: `${BUTTON_COUNT} buttons, half with icons`, Component: ButtonsSection },
  list: { title: `Segmented list, ${LIST_COUNT} items`, Component: ListSection },
  groups: { title: 'Connected and standard button groups', Component: GroupsSection },
  split: { title: 'Split button', Component: SplitSection },
  menu: { title: 'Menu', Component: MenuSection },
};

// ---------------------------------------------------------------------------
// Results: its own state, so showing the numbers re-renders no profiled section.
// ---------------------------------------------------------------------------

type ResultsProps = { stats: React.RefObject<Stats>; remounts: number };

function Results({ stats, remounts }: ResultsProps) {
  const [text, setText] = useState('');

  const log = () => {
    const block = formatStats(stats.current, remounts);
    console.log(`\n${block}\n`);
    setText(block);
  };
  const reset = () => {
    stats.current = emptyStats();
    setText('');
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
      </View>
      {text !== '' && (
        <Text variant="body" size="small" style={styles.mono} selectable>
          {text}
        </Text>
      )}
    </View>
  );
}

// ---------------------------------------------------------------------------
// Screen
// ---------------------------------------------------------------------------

export default function PerfScreen() {
  const router = useRouter();
  const stats = useRef<Stats>(emptyStats());
  const [remounts, setRemounts] = useState(0);

  const onRender = useCallback<ProfilerOnRenderCallback>((id, phase, actualDuration) => {
    if (!isStatId(id)) return;
    const p = stats.current[id][phase === 'mount' ? 'mount' : 'update'];
    p.commits += 1;
    p.total += actualDuration;
    p.max = Math.max(p.max, actualDuration);
  }, []);

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <View style={styles.row}>
        <Button variant="text" onPress={() => router.back()}>
          <Icon name="arrow_back" />
          <Text>Back</Text>
        </Button>
        <Text variant="title" size="large">
          Performance lab
        </Text>
      </View>
      <Text variant="body" size="medium" style={styles.hint}>
        Development builds only. Compare runs on the same build and device.
      </Text>
      <View style={styles.row}>
        <Button variant="tonal" onPress={() => setRemounts((n) => n + 1)}>
          <Text>Remount all</Text>
        </Button>
      </View>

      <Results stats={stats} remounts={remounts} />

      {SECTIONS.map((id) => {
        const { title, Component } = SECTION_VIEWS[id];
        return (
          <View key={id} style={styles.section}>
            <Divider />
            <Text variant="title" size="small">
              {title}
            </Text>
            <ProfileContext value={onRender}>
              <Profiler key={`${id}-${remounts}`} id={id} onRender={onRender}>
                <Component />
              </Profiler>
            </ProfileContext>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create((theme, rt) => ({
  root: {
    flex: 1,
    backgroundColor: theme.scheme.surface,
  },
  content: {
    gap: 16,
    paddingTop: rt.insets.top + 8,
    paddingBottom: rt.insets.bottom + 24,
    paddingHorizontal: 16,
  },
  section: {
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  stretch: {
    alignSelf: 'stretch',
  },
  hint: {
    color: theme.scheme.onSurfaceVariant,
  },
  mono: {
    fontFamily: Platform.select({ ios: 'Menlo', default: 'monospace' }),
  },
}));
