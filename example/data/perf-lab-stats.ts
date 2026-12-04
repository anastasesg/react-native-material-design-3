// `list-controls` and `list-items` nest inside `list`: they split the list's cost into the control buttons
// and the `List` with its items (A5). Their numbers are part of the `list` row, not additional to it.
export const STAT_IDS = [
  'buttons',
  'list',
  'list-controls',
  'list-items',
  'list-plain',
  'list-bare',
  'groups',
  'split',
  'menu',
] as const;
export type StatId = (typeof STAT_IDS)[number];

/** One commit as the Profiler reports it, with the times as `performance.now()` values. */
export type CommitRecord = { phase: string; duration: number; base: number; start: number; commit: number };

/** How many commits per section `first` keeps: the mount and the settle after it (B10). */
export const FIRST_COMMITS = 3;

export type PhaseStats = { commits: number; total: number; max: number };
export type SectionStats = { mount: PhaseStats; update: PhaseStats; first: CommitRecord[] };
export type Stats = Record<StatId, SectionStats>;

const emptyPhase = (): PhaseStats => ({ commits: 0, total: 0, max: 0 });
const emptySection = (): SectionStats => ({ mount: emptyPhase(), update: emptyPhase(), first: [] });

export function emptyStats(): Stats {
  return {
    buttons: emptySection(),
    list: emptySection(),
    'list-controls': emptySection(),
    'list-items': emptySection(),
    'list-plain': emptySection(),
    'list-bare': emptySection(),
    groups: emptySection(),
    split: emptySection(),
    menu: emptySection(),
  };
}

export function isStatId(id: string): id is StatId {
  return STAT_IDS.some((s) => s === id);
}
