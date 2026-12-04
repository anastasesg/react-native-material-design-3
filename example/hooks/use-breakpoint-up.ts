import { type AppBreakpoint, UnistylesRuntime, useUnistyles } from 'react-native-unistyles';

/**
 * Whether the window is at the given breakpoint or wider. The library registers the breakpoints (`compact`,
 * `medium`, `expanded`, `large`, `xlarge`) and the component re-renders only when the breakpoint changes. Use it
 * where JS needs the size class; layout belongs in breakpoint-keyed styles, and a swap of what renders in `Display`
 * and `Hide`.
 */
export function useBreakpointUp(name: AppBreakpoint): boolean {
  const { rt } = useUnistyles();
  const { breakpoints } = UnistylesRuntime;

  return rt.breakpoint !== undefined && breakpoints[rt.breakpoint] >= breakpoints[name];
}
