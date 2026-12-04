import { Button } from 'react-native-material-design-3/ui/button';
import { Icon } from 'react-native-material-design-3/ui/icon';
import { SplitButton, SplitButtonTrailing } from 'react-native-material-design-3/ui/split-button';
import { Text } from 'react-native-material-design-3/ui/text';

import { noop } from '@/utilities/noop';

export function SplitSection() {
  return (
    <SplitButton>
      <Button onPress={noop}>
        <Icon name="add" />
        <Text>Create</Text>
      </Button>
      <SplitButtonTrailing accessibilityLabel="More create options" />
    </SplitButton>
  );
}
