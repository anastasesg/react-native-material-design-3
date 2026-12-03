import type { ReactNode } from 'react';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

// ---------------------------------------------------------------------------
// PreviewFrame
// ---------------------------------------------------------------------------

type PreviewFrameProps = {
  children: ReactNode;
};

/**
 * The surface a home card shows its live component on. The component inside is real, but the frame lets every touch
 * through to the card, so a tap anywhere on the card opens the component's screen, and it hides the content from
 * screen readers, so the card reads as its label and description only.
 */
export function PreviewFrame({ children }: PreviewFrameProps) {
  return (
    <View style={styles.frame}>
      <View
        pointerEvents="none"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={styles.content}
      >
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  frame: {
    height: 192,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    padding: theme.spacing[200],
    backgroundColor: theme.scheme.surfaceContainerHighest,
    borderBottomStartRadius: theme.shape.medium,
    borderBottomEndRadius: theme.shape.medium,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing[100],
  },
}));
