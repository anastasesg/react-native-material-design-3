import { createContext, type ProfilerOnRenderCallback, useCallback, useRef } from 'react';

import { emptyStats, FIRST_COMMITS, isStatId, type Stats } from '@/data/perf-lab-stats';

/** The Profiler callback of the lab, for a section that profiles parts of itself. */
export const ProfileContext = createContext<ProfilerOnRenderCallback>(() => {});

/**
 * The lab's totals and the Profiler callback that sums into them. The totals live in a ref, never in state, so
 * recording a commit does not cause another one.
 */
export function useSectionStats() {
  const stats = useRef<Stats>(emptyStats());

  const onRender = useCallback<ProfilerOnRenderCallback>((
    id,
    phase,
    actualDuration,
    baseDuration,
    startTime,
    commitTime,
  ) => {
    if (!isStatId(id)) return;
    const section = stats.current[id];
    const p = section[phase === 'mount' ? 'mount' : 'update'];
    p.commits += 1;
    p.total += actualDuration;
    p.max = Math.max(p.max, actualDuration);
    if (section.first.length < FIRST_COMMITS) {
      section.first.push({ phase, duration: actualDuration, base: baseDuration, start: startTime, commit: commitTime });
    }
  }, []);

  return { stats, onRender };
}
