import { useRouter } from 'expo-router';
import { Button } from 'react-native-material-design-3/ui/button';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { Switch, SwitchToggle } from 'react-native-material-design-3/ui/switch';
import { Text } from 'react-native-material-design-3/ui/text';

import { SectionLabel } from '@/components/settings/section-label';
import { setFrameHudEnabled, useFrameHudEnabled } from '@/hooks/use-frame-stats';

type DevelopmentSectionProps = {
  /** Closes the panel, before navigating away from it. */
  onClose: () => void;
};

/** The frame HUD switch and the link to the performance lab. */
export function DevelopmentSection({ onClose }: DevelopmentSectionProps) {
  const router = useRouter();
  const hudEnabled = useFrameHudEnabled();

  return (
    <>
      <SectionLabel>Development</SectionLabel>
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
  );
}
