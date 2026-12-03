/// Material Design Badge
/// Overview: https://m3.material.io/components/badges/overview
/// Specs: https://m3.material.io/components/badges/specs
/// Guidelines: https://m3.material.io/components/badges/guidelines
/// Accessibility: https://m3.material.io/components/badges/accessibility

import React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { Text } from '@/components/ui/text';
import { EMPTY_FRAME, HostFrame } from '@/utilities/host-frame';

// =============================================================================
// Types
// =============================================================================

type BadgeSize = 'small' | 'large';

type BadgeProps = {
  /** Badge size: "small" (6dp dot) or "large" (16dp with label). */
  size?: BadgeSize;

  /**
   * Numeric count for large badges. Numbers > 999 display as "999+".
   * Ignored when type is "small". Takes precedence over `label`.
   */
  count?: number;

  /**
   * Text label for large badges. Max 4 characters.
   * Ignored when type is "small" or when `count` is provided.
   */
  label?: string;

  /** Whether the badge is visible. Defaults to true. */
  visible?: boolean;

  /** The content to wrap (typically an Icon). Without it the badge sits where it is written. */
  children?: React.ReactNode;

  /** Style for the outer wrapper. */
  style?: StyleProp<ViewStyle>;

  /** Style for the badge indicator itself. */
  badgeStyle?: StyleProp<ViewStyle>;

  /** Identifies the badge in tests. */
  testID?: string;

  /** Replaces the label a screen reader reads: the count, the label, or "New notification". */
  accessibilityLabel?: string;
};

// =============================================================================
// Helpers
// =============================================================================

function formatBadgeLabel(count: number | undefined, label: string | undefined): string | undefined {
  if (count !== undefined) {
    if (count > 999) return '999+';
    return String(count);
  }
  if (label !== undefined) {
    return label.slice(0, 4);
  }
  return undefined;
}

function getAccessibilityLabel(size: BadgeSize, count: number | undefined, label: string | undefined): string {
  if (size === 'small') return 'New notification';
  if (count !== undefined) return String(count);
  if (label !== undefined) return label;
  return 'New notification';
}

// =============================================================================
// Component
// =============================================================================

function Badge({
  size = 'small',
  count,
  label,
  visible = true,
  children,
  style,
  badgeStyle,
  testID,
  accessibilityLabel: accessibilityLabelProp,
}: BadgeProps) {
  const displayLabel = size === 'large' ? formatBadgeLabel(count, label) : undefined;
  const accessibilityLabel = accessibilityLabelProp ?? getAccessibilityLabel(size, count, label);

  // With nothing to anchor to, the badge takes its own room in the layout.
  const anchored = children !== undefined && children !== null;

  styles.useVariants({ size, visible, anchored });

  return (
    <View style={[styles.wrapper, style]}>
      {children}
      {/* <View style={[styles.badge, badgeStyle]} accessibilityLabel={accessibilityLabel} accessibilityRole="text"> */}
      {/* The label keeps its own look inside a host such as `IconButton`. The wrapped content still takes the host's. */}
      <HostFrame value={EMPTY_FRAME}>
        <Text
          variant="label"
          size="small"
          style={[styles.badge, badgeStyle]}
          numberOfLines={1}
          testID={testID}
          accessibilityLabel={accessibilityLabel}
          accessibilityRole="text"
        >
          {displayLabel}
        </Text>
      </HostFrame>
      {/* </View> */}
    </View>
  );
}

// =============================================================================
// Styles
// =============================================================================

const styles = StyleSheet.create((theme) => ({
  wrapper: {
    // alignSelf: 'flex-start',
    // overflow: 'visible',
  },
  badge: {
    zIndex: 1,
    color: theme.scheme.onError,
    backgroundColor: theme.scheme.error,

    textAlign: 'center',
    textAlignVertical: 'center',
    overflow: 'hidden',

    variants: {
      size: {
        small: {
          width: 6,
          height: 6,
          borderRadius: 3,
        },
        large: {
          height: 16,
          minWidth: 16,
          borderRadius: 8,
          paddingHorizontal: 4,
        },
      },
      visible: {
        true: {
          display: 'flex',
        },
        false: {
          display: 'none',
        },
      },
      anchored: {
        true: {
          position: 'absolute',
          alignSelf: 'flex-end',
        },
        false: {
          alignSelf: 'flex-start',
        },
      },
    },
    compoundVariants: [
      { anchored: true, size: 'small', styles: { top: 0, right: 0 } },
      { anchored: true, size: 'large', styles: { top: -4, left: '100%', marginLeft: -12 } },
    ],
  },
}));

// =============================================================================
// Exports
// =============================================================================

Badge.displayName = 'Badge';

export type { BadgeProps, BadgeSize };
export { Badge };
