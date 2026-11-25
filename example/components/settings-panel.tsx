import React, { useCallback, useState } from 'react';
import { Pressable, ScrollView, useWindowDimensions, View } from 'react-native';
import {
  type MotionScheme,
  type ReducedMotionMode,
  type ThemeMode,
  updateThemeSettings,
  useThemeSettings,
} from 'react-native-material-design';
import { Button, ButtonLabel } from 'react-native-material-design/ui/button';
import { Chip, ChipGroup, ChipIcon, ChipLabel } from 'react-native-material-design/ui/chips';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogHeadline,
  DialogView,
} from 'react-native-material-design/ui/dialog';
import { Divider } from 'react-native-material-design/ui/divider';
import { IconButton, IconButtonIcon } from 'react-native-material-design/ui/icon-button';
import {
  SideSheet,
  SideSheetClose,
  SideSheetContent,
  SideSheetHeader,
  SideSheetHeadline,
  SideSheetView,
} from 'react-native-material-design/ui/side-sheets';
import { Text } from 'react-native-material-design/ui/text';
import {
  TextField,
  TextFieldContainer,
  TextFieldInput,
  TextFieldLabel,
  TextFieldLeadingIcon,
} from 'react-native-material-design/ui/text-field';
import { StyleSheet } from 'react-native-unistyles';

import { EXPANDED_BREAKPOINT } from '../constants/breakpoints';

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const SOURCE_COLORS = [
  { label: 'Baseline', hex: '#6750A4' },
  { label: 'Teal', hex: '#00695C' },
  { label: 'Blue', hex: '#1565C0' },
  { label: 'Red', hex: '#B71C1C' },
  { label: 'Green', hex: '#2E7D32' },
  { label: 'Orange', hex: '#E65100' },
  { label: 'Pink', hex: '#AD1457' },
  { label: 'Indigo', hex: '#283593' },
] as const;

const THEME_MODES: readonly ThemeMode[] = ['auto', 'light', 'dark'];
const MOTION_SCHEMES: readonly MotionScheme[] = ['expressive', 'standard'];
// A chip group keys its chips by string, and `ReducedMotionMode` is a string or a boolean.
const REDUCED_MOTION_OPTIONS: readonly { key: string; mode: ReducedMotionMode; label: string }[] = [
  { key: 'device', mode: 'device', label: 'Device' },
  { key: 'on', mode: true, label: 'On' },
  { key: 'off', mode: false, label: 'Off' },
];

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

// ---------------------------------------------------------------------------
// Settings content (shared between Dialog and SideSheet)
// ---------------------------------------------------------------------------

function SettingsContent() {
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
    <ScrollView contentContainerStyle={styles.content}>
      {/* Theme mode */}
      <Text variant="label" size="large" style={styles.sectionLabel}>
        Theme
      </Text>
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
            <ChipIcon selectedName="check" />
            <ChipLabel>{capitalize(mode)}</ChipLabel>
          </Chip>
        ))}
      </ChipGroup>

      <Divider />

      {/* Source color */}
      <Text variant="label" size="large" style={styles.sectionLabel}>
        Source color
      </Text>
      <View style={styles.swatchRow}>
        {SOURCE_COLORS.map((c) => (
          <Pressable
            key={c.hex}
            onPress={() => updateThemeSettings({ sourceColor: c.hex })}
            accessibilityLabel={c.label}
            accessibilityRole="button"
            style={styles.swatchOuter(settings.sourceColor === c.hex)}
          >
            <View style={styles.swatch(c.hex)} />
          </Pressable>
        ))}
      </View>
      <TextField variant="outlined" style={styles.hexField}>
        <TextFieldContainer>
          <TextFieldLeadingIcon name="palette" />
          <TextFieldInput
            value={hexInput}
            onChangeText={setHexInput}
            onSubmitEditing={handleHexSubmit}
            placeholder="#FF5722"
            autoCapitalize="characters"
          />
          <TextFieldLabel>Custom hex</TextFieldLabel>
        </TextFieldContainer>
      </TextField>

      <Divider />

      {/* Motion scheme */}
      <Text variant="label" size="large" style={styles.sectionLabel}>
        Motion scheme
      </Text>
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
            <ChipIcon selectedName="check" />
            <ChipLabel>{capitalize(scheme)}</ChipLabel>
          </Chip>
        ))}
      </ChipGroup>

      <Divider />

      {/* Reduced motion */}
      <Text variant="label" size="large" style={styles.sectionLabel}>
        Reduced motion
      </Text>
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
            <ChipIcon selectedName="check" />
            <ChipLabel>{opt.label}</ChipLabel>
          </Chip>
        ))}
      </ChipGroup>
    </ScrollView>
  );
}

// ---------------------------------------------------------------------------
// Settings panel (responsive container)
// ---------------------------------------------------------------------------

type SettingsPanelProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function SettingsPanel({ open, onOpenChange }: SettingsPanelProps) {
  const { width } = useWindowDimensions();
  const useSheet = width >= EXPANDED_BREAKPOINT;

  if (useSheet) {
    return (
      <SideSheet open={open} onOpenChange={onOpenChange}>
        <SideSheetView accessibilityLabel="Settings">
          <SideSheetHeader>
            <SideSheetHeadline>Settings</SideSheetHeadline>
            <SideSheetClose asChild>
              <IconButton accessibilityLabel="Close settings">
                <IconButtonIcon name="close" />
              </IconButton>
            </SideSheetClose>
          </SideSheetHeader>
          <SideSheetContent>
            <SettingsContent />
          </SideSheetContent>
        </SideSheetView>
      </SideSheet>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogView variant="full-screen">
        <DialogHeader>
          <DialogClose asChild>
            <IconButton accessibilityLabel="Close settings">
              <IconButtonIcon name="close" />
            </IconButton>
          </DialogClose>
          <DialogHeadline>Settings</DialogHeadline>
          <DialogClose asChild>
            <Button>
              <ButtonLabel>Done</ButtonLabel>
            </Button>
          </DialogClose>
        </DialogHeader>
        <DialogContent>
          <SettingsContent />
        </DialogContent>
      </DialogView>
    </Dialog>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create((theme) => ({
  content: {
    gap: 20,
    paddingBottom: 24,
  },
  sectionLabel: {
    color: theme.scheme.onSurfaceVariant,
  },
  swatchRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  swatchOuter: (selected: boolean) => ({
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: selected ? 3 : 0,
    borderColor: theme.scheme.primary,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  }),
  swatch: (color: string) => ({
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: color,
  }),
  hexField: {
    maxWidth: 200,
  },
}));
