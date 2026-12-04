/** `<section>:<start|end>:<layout|passive>` from a `Mark`, or `<section>:onLayout`, with a `performance.now()` time. */
export type MarkEvent = { key: string; t: number };

export const timeline: MarkEvent[] = [];

export function stamp(key: string) {
  timeline.push({ key, t: performance.now() });
}

export function clearTimeline() {
  timeline.length = 0;
}
