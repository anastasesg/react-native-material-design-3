import { useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { ScrollView, View } from 'react-native';
import {
  type MotionScheme,
  type ReducedMotionMode,
  type ThemeMode,
  updateThemeSettings,
  useThemeSettings,
} from 'react-native-material-design';
import { Pressable } from 'react-native-material-design/custom/pressable';
import { Button } from 'react-native-material-design/ui/button';
import { Chip, ChipGroup } from 'react-native-material-design/ui/chips';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogHeadline,
  DialogView,
} from 'react-native-material-design/ui/dialog';
import { Divider } from 'react-native-material-design/ui/divider';
import { Icon } from 'react-native-material-design/ui/icon';
import { IconButton } from 'react-native-material-design/ui/icon-button';
import {
  SideSheet,
  SideSheetClose,
  SideSheetContent,
  SideSheetHeader,
  SideSheetHeadline,
  SideSheetView,
} from 'react-native-material-design/ui/side-sheets';
import { Switch, SwitchToggle } from 'react-native-material-design/ui/switch';
import { Text } from 'react-native-material-design/ui/text';
import {
  TextField,
  TextFieldContainer,
  TextFieldInput,
  TextFieldLabel,
  TextFieldLeading,
} from 'react-native-material-design/ui/text-field';
import { Display, Hide, mq, StyleSheet } from 'react-native-unistyles';

import { setFrameHudEnabled, useFrameHudEnabled } from '@/hooks/use-frame-stats';
import { capitalize } from '@/utilities/capitalize';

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

// ---------------------------------------------------------------------------
// Settings content (shared between Dialog and SideSheet)
// ---------------------------------------------------------------------------

type SettingsContentProps = {
  /** Closes the panel, before navigating away from it. */
  onClose: () => void;
};

function SettingsContent({ onClose }: SettingsContentProps) {
  const router = useRouter();
  const settings = useThemeSettings();
  const hudEnabled = useFrameHudEnabled();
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
            <Icon selectedName="check" />
            <Text>{capitalize(mode)}</Text>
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
            <Icon selectedName="check" />
            <Text>{capitalize(scheme)}</Text>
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
            <Icon selectedName="check" />
            <Text>{opt.label}</Text>
          </Chip>
        ))}
      </ChipGroup>

      {__DEV__ && (
        <>
          <Divider />
          <Text variant="label" size="large" style={styles.sectionLabel}>
            Development
          </Text>
          <Switch selected={hudEnabled} onSelectedChange={setFrameHudEnabled}>
            <SwitchToggle />
            <Text>Frame HUD</Text>
          </Switch>
          <Button
            variant="tonal"
            onPress={() => {
              onClose();
              router.push('/dev/perf');
            }}
          >
            <Icon name="speed" />
            <Text>Performance lab</Text>
          </Button>
        </>
      )}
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
  return (
    <>
      <Display mq={mq.only.width('expanded')}>
        <SideSheet open={open} onOpenChange={onOpenChange}>
          <SideSheetView accessibilityLabel="Settings">
            <SideSheetHeader>
              <SideSheetHeadline>Settings</SideSheetHeadline>
              <SideSheetClose asChild>
                <IconButton accessibilityLabel="Close settings">
                  <Icon name="close" />
                </IconButton>
              </SideSheetClose>
            </SideSheetHeader>
            <SideSheetContent>
              <SettingsContent onClose={() => onOpenChange(false)} />
            </SideSheetContent>
          </SideSheetView>
        </SideSheet>
      </Display>
      <Hide mq={mq.only.width('expanded')}>
        <Dialog open={open} onOpenChange={onOpenChange}>
          <DialogView variant="full-screen">
            <DialogHeader>
              <DialogClose asChild>
                <IconButton accessibilityLabel="Close settings">
                  <Icon name="close" />
                </IconButton>
              </DialogClose>
              <DialogHeadline>Settings</DialogHeadline>
              <DialogClose asChild>
                <Button>
                  <Text>Done</Text>
                </Button>
              </DialogClose>
            </DialogHeader>
            <DialogContent>
              <SettingsContent onClose={() => onOpenChange(false)} />
            </DialogContent>
          </DialogView>
        </Dialog>
      </Hide>
    </>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------

const styles = StyleSheet.create((theme) => ({
  content: {
    gap: theme.spacing[250],
    paddingBottom: theme.spacing[300],
  },
  sectionLabel: {
    color: theme.scheme.onSurfaceVariant,
  },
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
