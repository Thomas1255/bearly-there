import { Link, type Href } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, controls, spacing, typography } from '../theme/window-seat';

type ActionAppearance = {
  label: string;
  variant?: 'primary' | 'outline' | 'quiet';
  fullWidth?: boolean;
};

type ActionProps = ActionAppearance & {
  disabled?: boolean;
} & ({ href: Href; onPress?: never } | { href?: never; onPress: () => void });

function Action({ href, label, variant = 'primary', fullWidth, disabled, onPress }: ActionProps) {
  const control = (
    <Pressable
      accessibilityRole={href ? 'link' : 'button'}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.link,
        styles[variant],
        fullWidth ? styles.fullWidth : null,
        pressed || disabled ? styles.muted : null,
      ]}>
      <Text style={[styles.label, variant === 'primary' ? styles.primaryLabel : styles.quietLabel]}>
        {label}
      </Text>
    </Pressable>
  );
  return href ? <Link href={href} asChild>{control}</Link> : control;
}

export function ActionLink(props: ActionAppearance & { href: Href }) {
  return <Action {...props} />;
}

export function ActionButton(props: ActionAppearance & { onPress: () => void; disabled?: boolean }) {
  return <Action {...props} />;
}

const styles = StyleSheet.create({
  link: {
    alignSelf: 'flex-start',
    justifyContent: 'center',
    minHeight: controls.minTarget,
    minWidth: controls.minTarget,
    borderRadius: controls.radius,
    paddingHorizontal: spacing.medium,
    paddingVertical: spacing.small,
  },
  fullWidth: {
    alignSelf: 'stretch',
  },
  primary: {
    backgroundColor: colors.action,
  },
  outline: {
    backgroundColor: colors.paper,
    borderColor: colors.action,
    borderWidth: 1,
  },
  quiet: {
    paddingHorizontal: spacing.control,
  },
  muted: {
    opacity: 0.8,
  },
  label: {
    ...typography.label,
    fontWeight: '600',
    textAlign: 'center',
  },
  primaryLabel: {
    color: colors.canvas,
  },
  quietLabel: {
    color: colors.action,
  },
});
