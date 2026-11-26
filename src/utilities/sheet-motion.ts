import { clamp } from 'react-native-reanimated';

/**
 * How far in a sheet is (0 to 1) and how opaque, from the presence values.
 *
 * The position is the lower of the two: the spatial spring on the way in, and on the way out the effects spring,
 * which is what unmounts the sheet, so the sheet is never removed half way. It is clamped, because an overshoot
 * would open a gap at the window edge. Under reduced motion the sheet does not move and only fades.
 */
function sheetMotion(progress: number, fade: number, reducedMotion: boolean) {
  'worklet';
  if (reducedMotion) return { position: 1, opacity: clamp(fade, 0, 1) };
  return { position: clamp(Math.min(progress, fade), 0, 1), opacity: 1 };
}

export { sheetMotion };
