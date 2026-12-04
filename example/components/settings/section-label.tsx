import { Text } from 'react-native-material-design-3/ui/text';
import { StyleSheet } from 'react-native-unistyles';

type SectionLabelProps = {
  children: string;
};

/** The heading of one settings section. */
export function SectionLabel({ children }: SectionLabelProps) {
  return (
    <Text variant="label" size="large" style={styles.label}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create((theme) => ({
  label: {
    color: theme.scheme.onSurfaceVariant,
  },
}));
