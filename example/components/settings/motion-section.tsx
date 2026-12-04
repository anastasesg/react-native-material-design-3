import {
  type MotionScheme,
  type ReducedMotionMode,
  updateThemeSettings,
  useThemeSettings,
} from 'react-native-material-design-3';
import { Chip, ChipGroup } from 'react-native-material-design-3/ui/chips';
import { Divider } from 'react-native-material-design-3/ui/divider';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { Text } from 'react-native-material-design-3/ui/text';

import { SectionLabel } from '@/components/settings/section-label';
import { capitalize } from '@/utilities/capitalize';

const MOTION_SCHEMES: readonly MotionScheme[] = ['expressive', 'standard'];
// A chip group keys its chips by string, and `ReducedMotionMode` is a string or a boolean.
const REDUCED_MOTION_OPTIONS: readonly { key: string; mode: ReducedMotionMode; label: string }[] = [
  { key: 'device', mode: 'device', label: 'Device' },
  { key: 'on', mode: true, label: 'On' },
  { key: 'off', mode: false, label: 'Off' },
];

/** The motion scheme and the reduced-motion setting. */
export function MotionSection() {
  const settings = useThemeSettings();

  return (
    <>
      <SectionLabel>Motion scheme</SectionLabel>
      <ChipGroup
        type="filter"
        selectionMode="single"
        required
        value={settings.motionScheme}
        onValueChange={(next) => {
          const motionScheme = MOTION_SCHEMES.find((scheme) => scheme === next);
          if (motionScheme !== undefined) updateThemeSettings({ motionScheme });
        }}
      >
        {MOTION_SCHEMES.map((scheme) => (
          <Chip key={scheme} value={scheme}>
            <Icon selectedName="check" />
            <Text>{capitalize(scheme)}</Text>
          </Chip>
        ))}
      </ChipGroup>

      <Divider />

      <SectionLabel>Reduced motion</SectionLabel>
      <ChipGroup
        type="filter"
        selectionMode="single"
        required
        value={REDUCED_MOTION_OPTIONS.find((opt) => opt.mode === settings.reducedMotion)?.key}
        onValueChange={(next) => {
          const option = REDUCED_MOTION_OPTIONS.find((opt) => opt.key === next);
          if (option !== undefined) updateThemeSettings({ reducedMotion: option.mode });
        }}
      >
        {REDUCED_MOTION_OPTIONS.map((opt) => (
          <Chip key={opt.key} value={opt.key}>
            <Icon selectedName="check" />
            <Text>{opt.label}</Text>
          </Chip>
        ))}
      </ChipGroup>
    </>
  );
}
