import { useCallback, useState } from 'react';
import { View } from 'react-native';
import { updateThemeSettings, useThemeSettings } from 'react-native-material-design-3';
import { Pressable } from 'react-native-material-design-3/custom/pressable';
import { Icon } from 'react-native-material-design-3/ui/icon';
import {
  TextField,
  TextFieldContainer,
  TextFieldInput,
  TextFieldLabel,
  TextFieldLeading,
} from 'react-native-material-design-3/ui/text-field';
import { StyleSheet } from 'react-native-unistyles';

import { SectionLabel } from '@/components/settings/section-label';
import { SOURCE_COLOR_PLACEHOLDER, SOURCE_COLORS } from '@/data/source-colors';

/** The swatches and a custom hex field that set the theme's source colour. */
export function SourceColorSection() {
  const settings = useThemeSettings();
  const [hexInput, setHexInput] = useState('');

  const handleHexSubmit = useCallback(() => {
    const cleaned = hexInput.trim();
    if (/^#?[0-9A-Fa-f]{6}$/.test(cleaned)) {
      const hex = cleaned.startsWith('#') ? cleaned : `#${cleaned}`;
      updateThemeSettings({ sourceColor: hex });
      setHexInput('');
    }
  }, [hexInput]);

  return (
    <>
      <SectionLabel>Source color</SectionLabel>
      <View style={styles.swatchRow}>
        {SOURCE_COLORS.map((c) => (
          <Pressable
            key={c.hex}
            onPress={() => updateThemeSettings({ sourceColor: c.hex })}
            accessibilityLabel={c.label}
            accessibilityRole="button"
            accessibilityState={{ selected: settings.sourceColor === c.hex }}
            style={styles.swatchOuter(settings.sourceColor === c.hex)}
          >
            <View style={styles.swatch(c.hex)} />
          </Pressable>
        ))}
      </View>
      <TextField variant="outlined" style={styles.hexField}>
        <TextFieldContainer>
          <TextFieldLeading>
            <Icon name="palette" />
          </TextFieldLeading>
          <TextFieldInput
            value={hexInput}
            onChangeText={setHexInput}
            onSubmitEditing={handleHexSubmit}
            placeholder={SOURCE_COLOR_PLACEHOLDER}
            autoCapitalize="characters"
          />
          <TextFieldLabel>Custom hex</TextFieldLabel>
        </TextFieldContainer>
      </TextField>
    </>
  );
}

const styles = StyleSheet.create((theme) => ({
  swatchRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing[150],
  },
  swatchOuter: (selected: boolean) => ({
    width: theme.spacing[500],
    height: theme.spacing[500],
    borderRadius: theme.shape.full,
    // Selected ring: 3dp matches no spacing token.
    borderWidth: selected ? 3 : 0,
    borderColor: theme.scheme.primary,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  }),
  swatch: (color: string) => ({
    width: theme.spacing[400],
    height: theme.spacing[400],
    borderRadius: theme.shape.full,
    backgroundColor: color,
  }),
  hexField: {
    // A field width, not spacing: no token covers 200dp.
    maxWidth: 200,
  },
}));
