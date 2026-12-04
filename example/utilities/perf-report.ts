import { Platform } from 'react-native';

/** One commit as the Profiler reports it, with the times as `performance.now()` values. */
type Commit = { phase: string; duration: number; base: number; start: number; commit: number };
type Phase = { commits: number; total: number; max: number };
/** What the report reads of one section's totals. The lab's `Stats` fits it. */
type SectionTotals = { mount: Phase; update: Phase; first: readonly Commit[] };
/** A stamp as the lab's timeline holds it: `<section>:<start|end>:<layout|passive>` or `<section>:onLayout`, with a time. */
type StampEvent = { key: string; t: number };

const ms = (n: number) => n.toFixed(2);

export function formatStats<Id extends string>(
  stats: Record<Id, SectionTotals>,
  remounts: number,
  statIds: readonly Id[],
  memoizedRows: boolean,
): string {
  const lines = [
    'host-frame perf',
    `platform: ${Platform.OS} ${String(Platform.Version)} | dev: ${String(__DEV__)} | remounts: ${remounts} | memoized rows: ${String(memoizedRows)} | at: ${new Date().toISOString()}`,
    'section       phase   commits  total_ms  mean_ms  max_ms',
  ];
  for (const id of statIds) {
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

  // The first commits of each section, in ms from the earliest start among them. `dur` is `actualDuration`
  // (render only, no layout effects) and `base` the cost of rendering the whole subtree without memoization.
  // The gap between one commit's `commit` and the next one's `start` holds the layout effects, for every
  // section that committed in the same pass, so it bounds a section's own effects from above.
  const records = statIds.flatMap((id) => stats[id].first);
  if (records.length > 0) {
    const origin = Math.min(...records.map((r) => r.start));
    lines.push(
      '',
      'first commits (ms from the earliest start)',
      'section       #  phase         start  commit     dur    base',
    );
    for (const id of statIds) {
      stats[id].first.forEach((r, i) => {
        lines.push(
          [
            id.padEnd(13),
            String(i + 1).padStart(1),
            r.phase.padEnd(13),
            ms(r.start - origin).padStart(7),
            ms(r.commit - origin).padStart(7),
            ms(r.duration).padStart(7),
            ms(r.base).padStart(7),
          ].join(' '),
        );
      });
    }
  }
  return lines.join('\n');
}

function defined(values: readonly (number | undefined)[]): number[] {
  return values.filter((v): v is number => v !== undefined);
}

function earliest(values: readonly (number | undefined)[]): number | undefined {
  const present = defined(values);
  return present.length === 0 ? undefined : Math.min(...present);
}

function latest(values: readonly (number | undefined)[]): number | undefined {
  const present = defined(values);
  return present.length === 0 ? undefined : Math.max(...present);
}

/** The time of the first and the last stamp with this key, or `undefined` when there is none. */
function stampsOf(events: readonly StampEvent[], key: string) {
  const times = events.filter((e) => e.key === key).map((e) => e.t);
  return times.length === 0 ? undefined : { first: Math.min(...times), last: Math.max(...times) };
}

const gap = (from: number | undefined, to: number | undefined) =>
  from === undefined || to === undefined ? '-' : ms(to - from);

/**
 * One mount, read from the stamps and the first commits: what the commit spends between the end of render and the
 * nested render, split into the phase before the first layout effect (mutations and the unmount of a previous
 * tree), the layout effects, the passive effects, and the time until the native side laid the screen out. Every
 * time is in ms. `commitTime` is the Profiler's; the end of render (`startTime + actualDuration`) does not depend on it.
 */
export function formatRun<Id extends string, Sec extends Id>(
  label: string,
  stats: Record<Id, SectionTotals>,
  events: readonly StampEvent[],
  scope: { stats: readonly Id[]; sections: readonly Sec[] },
): string {
  const ids = scope.sections.filter((id) => stampsOf(events, `${id}:start:layout`) !== undefined);
  const at = (id: Sec, edge: 'start' | 'end', kind: 'layout' | 'passive') =>
    stampsOf(events, `${id}:${edge}:${kind}`)?.first;
  const mountOf = (id: Sec) => stats[id].first.find((r) => r.phase === 'mount');

  const mounts = defined(ids.map((id) => mountOf(id)?.commit));
  const commitTime = earliest(mounts);
  const renderEnd = latest(
    ids.map((id) => {
      const r = mountOf(id);
      return r === undefined ? undefined : r.start + r.duration;
    }),
  );
  const layoutFirst = earliest(ids.map((id) => at(id, 'start', 'layout')));
  const layoutLast = latest(ids.map((id) => at(id, 'end', 'layout')));
  const passiveFirst = earliest(ids.map((id) => at(id, 'start', 'passive')));
  const passiveLast = latest(ids.map((id) => at(id, 'end', 'passive')));
  const nestedStart = earliest(
    scope.stats.flatMap((id) =>
      stats[id].first
        .filter((r) => r.phase !== 'mount' && layoutFirst !== undefined && r.start > layoutFirst)
        .map((r) => r.start)),
  );
  const nativeFirst = earliest(ids.map((id) => stampsOf(events, `${id}:onLayout`)?.first));
  const nativeLast = latest(ids.map((id) => stampsOf(events, `${id}:onLayout`)?.last));

  const lines = [
    `run: ${label}`,
    `  render end -> first layout effect: ${gap(renderEnd, layoutFirst)}   (commitTime -> first layout effect: ${gap(commitTime, layoutFirst)})`,
    `  layout effects, first to last: ${gap(layoutFirst, layoutLast)}`,
    `  last layout effect -> first passive effect: ${gap(layoutLast, passiveFirst)}`,
    `  passive effects, first to last: ${gap(passiveFirst, passiveLast)}`,
    `  last passive effect -> nested render start: ${gap(passiveLast, nestedStart)}`,
    `  first layout effect -> first onLayout: ${gap(layoutFirst, nativeFirst)}   -> last onLayout: ${gap(layoutFirst, nativeLast)}`,
    '  section       layout  passive  render  nested',
  ];
  for (const id of ids) {
    const nested = stats[id].first.filter((r) => r.phase !== 'mount').reduce((sum, r) => sum + r.duration, 0);
    lines.push(
      [
        `  ${id.padEnd(13)}`,
        gap(at(id, 'start', 'layout'), at(id, 'end', 'layout')).padStart(6),
        gap(at(id, 'start', 'passive'), at(id, 'end', 'passive')).padStart(7),
        ms(mountOf(id)?.duration ?? 0).padStart(7),
        ms(nested).padStart(7),
      ].join(' '),
    );
  }
  return lines.join('\n');
}
