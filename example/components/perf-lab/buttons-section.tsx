import { View } from 'react-native';
import { Button } from 'react-native-material-design-3/ui/button';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { Text } from 'react-native-material-design-3/ui/text';
import { StyleSheet } from 'react-native-unistyles';

import { BUTTON_COUNT } from '@/data/perf-lab-sections';
import { noop } from '@/utilities/noop';

export function ButtonsSection() {
  return (
    <View style={styles.wrap}>
      {Array.from({ length: BUTTON_COUNT }, (_, i) => (
        <Button key={i} size="small" onPress={noop}>
          {i % 2 === 0 && <Icon name="star" />}
          <Text>{`B${i}`}</Text>
        </Button>
      ))}
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing[100],
  },
}));
