import { ScrollView } from 'react-native';
import { Divider } from 'react-native-material-design-3/ui/divider';
import { StyleSheet } from 'react-native-unistyles';

import { DevelopmentSection } from '@/components/settings/development-section';
import { MotionSection } from '@/components/settings/motion-section';
import { SourceColorSection } from '@/components/settings/source-color-section';
import { ThemeSection } from '@/components/settings/theme-section';

type SettingsContentProps = {
  /** Closes the panel, before navigating away from it. */
  onClose: () => void;
};

/** Every setting, shared between the side sheet and the dialog. */
export function SettingsContent({ onClose }: SettingsContentProps) {
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <ThemeSection />
      <Divider />
      <SourceColorSection />
      <Divider />
      <MotionSection />
      {__DEV__ && (
        <>
          <Divider />
          <DevelopmentSection onClose={onClose} />
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create((theme) => ({
  content: {
    gap: theme.spacing[250],
    paddingBottom: theme.spacing[300],
  },
}));
