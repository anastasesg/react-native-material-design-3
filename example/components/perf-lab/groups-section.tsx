import { useState } from 'react';
import { View } from 'react-native';
import { Button } from 'react-native-material-design-3/ui/button';
import { ButtonGroup } from 'react-native-material-design-3/ui/button-group';
import { Text } from 'react-native-material-design-3/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import { GROUP_LABELS } from '@/data/perf-lab-sections';

export function GroupsSection() {
  const [single, setSingle] = useState<string | null>(GROUP_LABELS[0]);
  const [multi, setMulti] = useState<string[]>([]);

  return (
    <View style={styles.section}>
      <ButtonGroup variant="connected" selectionMode="single" value={single} onValueChange={setSingle}>
        {GROUP_LABELS.map((label) => (
          <Button key={label} value={label} variant="tonal">
            <Text>{label}</Text>
          </Button>
        ))}
      </ButtonGroup>
      <ButtonGroup variant="standard" selectionMode="multi" value={multi} onValueChange={setMulti}>
        {GROUP_LABELS.map((label) => (
          <Button key={label} value={label} variant="tonal">
            <Text>{label}</Text>
          </Button>
        ))}
      </ButtonGroup>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  section: {
    gap: theme.spacing[150],
  },
}));
