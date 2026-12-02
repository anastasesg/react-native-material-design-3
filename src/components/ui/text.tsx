/// Material Design Text
/// Overview: https://m3.material.io/styles/typography/overview
/// Specs: https://m3.material.io/styles/typography/type-scale-tokens
/// Guidelines: https://m3.material.io/styles/typography/applying-type

import { StyleSheet as RNStyleSheet, Text as RNText, type TextProps as RNTextProps } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

import { InteractiveText } from '@/components/custom/interactive-text';
import type { Scheme } from '@/theme/scheme';
import { useContent } from '@/utilities/content';
import { firstDefined } from '@/utilities/create-ambient';

type TextVariant = 'label' | 'body' | 'title' | 'headline' | 'display';
type TextSize = 'small' | 'medium' | 'large';

type TextProps = RNTextProps & {
  /**
   * Type scale role. When omitted, a `Content` ambient above the text supplies it first.
   * @default 'body'
   */
  variant?: TextVariant;
  /**
   * Type scale size. When omitted, a `Content` ambient above the text supplies it first.
   * @default 'medium'
   */
  size?: TextSize;
};

/**
 * Text in the M3 type scale. Inside a host such as `Button` it takes the host's color, typography, line limit
 * and layout from the `Content` ambient. A prop wins over the ambient, and a `style` applies last.
 */
function Text({ style, variant: variantProp, size: sizeProp, numberOfLines, ...props }: TextProps) {
  const { text, dimmed } = useContent();
  const variant = firstDefined(variantProp, text?.variant, 'body');
  const size = firstDefined(sizeProp, text?.size, 'medium');
  styles.useVariants({ variant, size });

  // The color a hovered, focused or pressed host gives the text. A color in a style of the text keeps it out.
  const interactionColor =
    RNStyleSheet.flatten([text?.style, style])?.color === undefined ? text?.interactionColor : undefined;
  if (interactionColor) {
    return (
      <InteractiveText
        numberOfLines={numberOfLines ?? text?.numberOfLines}
        rest={text?.color ?? 'onSurface'}
        target={interactionColor}
        style={[styles.label, styles.content(undefined, dimmed), text?.style, style]}
        {...props}
      />
    );
  }

  return (
    <RNText
      numberOfLines={numberOfLines ?? text?.numberOfLines}
      style={[styles.label, styles.base, styles.content(text?.color, dimmed), text?.style, style]}
      {...props}
    />
  );
}

const styles = StyleSheet.create((theme) => ({
  // What a `Content` ambient changes. Empty outside a host.
  content: (role: keyof Scheme | undefined, dimmed: boolean | undefined) => ({
    ...(role && { color: theme.scheme[role] }),
    ...(dimmed && { opacity: theme.state.disabledContent }),
  }),
  // The default color, apart from `label` so a text that changes color with the interaction draws without it.
  base: {
    color: theme.scheme.onSurface,
  },
  label: {
    variants: {
      variant: {
        label: {},
        body: {},
        title: {},
        headline: {},
        display: {},
      },
      size: {
        small: {},
        medium: {},
        large: {},
      },
    },
    compoundVariants: [
      {
        variant: 'label',
        size: 'small',
        styles: theme.typography.label.small,
      },
      {
        variant: 'label',
        size: 'medium',
        styles: theme.typography.label.medium,
      },
      {
        variant: 'label',
        size: 'large',
        styles: theme.typography.label.large,
      },
      {
        variant: 'body',
        size: 'small',
        styles: theme.typography.body.small,
      },
      {
        variant: 'body',
        size: 'medium',
        styles: theme.typography.body.medium,
      },
      {
        variant: 'body',
        size: 'large',
        styles: theme.typography.body.large,
      },
      {
        variant: 'title',
        size: 'small',
        styles: theme.typography.title.small,
      },
      {
        variant: 'title',
        size: 'medium',
        styles: theme.typography.title.medium,
      },
      {
        variant: 'title',
        size: 'large',
        styles: theme.typography.title.large,
      },
      {
        variant: 'headline',
        size: 'small',
        styles: theme.typography.headline.small,
      },
      {
        variant: 'headline',
        size: 'medium',
        styles: theme.typography.headline.medium,
      },
      {
        variant: 'headline',
        size: 'large',
        styles: theme.typography.headline.large,
      },
      {
        variant: 'display',
        size: 'small',
        styles: theme.typography.display.small,
      },
      {
        variant: 'display',
        size: 'medium',
        styles: theme.typography.display.medium,
      },
      {
        variant: 'display',
        size: 'large',
        styles: theme.typography.display.large,
      },
    ],
  },
}));

Text.displayName = 'Text';

export type { TextProps, TextSize, TextVariant };
export { Text };
