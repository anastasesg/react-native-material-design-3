import { memo, Profiler, useContext, useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { Button } from 'react-native-material-design-3/ui/button';
import { Icon } from 'react-native-material-design-3/ui/icon';
import {
  List,
  ListItem,
  ListItemContent,
  ListItemLabel,
  ListItemLeading,
} from 'react-native-material-design-3/ui/lists';
import { Text } from 'react-native-material-design-3/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import { ACTION_GAP_MS, LIST_COUNT, listMode } from '@/data/perf-lab-sections';
import { ProfileContext } from '@/hooks/use-section-stats';
import { noop } from '@/utilities/noop';
import { sleep } from '@/utilities/sleep';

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

export function ListSection() {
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

/**
 * The same rows as `ListSection`, outside a `List`: a `ListItem` with no scope mounts its body in the first
 * commit, with nothing to register with (B10). Its corners are the standard list's, not the segmented list's.
 */
export function PlainListSection() {
  return (
    <View style={styles.stretch}>
      {Array.from({ length: LIST_COUNT }, (_, i) => (
        <RowContent key={i} id={i} memoize={false} />
      ))}
    </View>
  );
}

/** A segmented list of rows with a label and no leading icon, to tell the rows' contents from the item itself (B10). */
export function BareListSection() {
  return (
    <List variant="segmented" style={styles.stretch}>
      {Array.from({ length: LIST_COUNT }, (_, i) => (
        <ListItem key={i} onPress={noop}>
          <ListItemContent>
            <ListItemLabel>{`Item ${i}`}</ListItemLabel>
          </ListItemContent>
        </ListItem>
      ))}
    </List>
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
  stretch: {
    alignSelf: 'stretch',
  },
}));
