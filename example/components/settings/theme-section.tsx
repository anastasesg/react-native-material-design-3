import { type ThemeMode, updateThemeSettings, useThemeSettings } from 'react-native-material-design-3';
import { Chip, ChipGroup } from 'react-native-material-design-3/ui/chips';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { Text } from 'react-native-material-design-3/ui/text';

import { SectionLabel } from '@/components/settings/section-label';
import { capitalize } from '@/utilities/capitalize';

const THEME_MODES: readonly ThemeMode[] = ['auto', 'light', 'dark'];

/** Light, dark or the device's own setting. */
export function ThemeSection() {
  const settings = useThemeSettings();

  return (
    <>
      <SectionLabel>Theme</SectionLabel>
      <ChipGroup
        type="filter"
        selectionMode="single"
        required
        value={settings.themeMode}
        onValueChange={(next) => {
          const themeMode = THEME_MODES.find((mode) => mode === next);
          if (themeMode !== undefined) updateThemeSettings({ themeMode });
        }}
      >
        {THEME_MODES.map((mode) => (
          <Chip key={mode} value={mode}>
            <Icon selectedName="check" />
            <Text>{capitalize(mode)}</Text>
          </Chip>
        ))}
      </ChipGroup>
    </>
  );
}
