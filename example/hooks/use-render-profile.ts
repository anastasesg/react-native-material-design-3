import { type ProfilerOnRenderCallback, useCallback, useRef } from 'react';

/** What the Profiler reported since the config values last changed. Times are in ms. */
export type RenderStats = { commits: number; last: number; total: number };

export const emptyRenderStats = (): RenderStats => ({ commits: 0, last: 0, total: 0 });

/**
 * The `onRender` of the `<Profiler>` around a preview, and the stats it fills. `onRender` closes over the screen's
 * config values: the first commit with values it has not seen clears the tally and is counted in the new one, so the
 * reset does not depend on the order in which effects of siblings run. The stats are read only in callbacks and timers.
 */
export function useRenderProfile(values: unknown) {
  const stats = useRef<RenderStats>(emptyRenderStats());
  const seen = useRef<unknown>(null);

  const onRender = useCallback<ProfilerOnRenderCallback>(
    (_id, _phase, actualDuration) => {
      if (seen.current !== values) {
        seen.current = values;
        stats.current = emptyRenderStats();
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
