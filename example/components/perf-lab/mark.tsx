import { useEffect, useLayoutEffect } from 'react';

import type { SectionId } from '@/data/perf-lab-sections';
import { stamp } from '@/utilities/perf-timeline';

/**
 * Stamps once from a layout effect and once from a passive effect, and renders nothing. Effects run child first and
 * siblings in order, so the start and end marks of a section bracket every effect of the section between them.
 */
export function Mark({ id, edge }: { id: SectionId; edge: 'start' | 'end' }) {
  useLayoutEffect(() => {
    stamp(`${id}:${edge}:layout`);
  }, [id, edge]);
  useEffect(() => {
    stamp(`${id}:${edge}:passive`);
  }, [id, edge]);
  return null;
}
