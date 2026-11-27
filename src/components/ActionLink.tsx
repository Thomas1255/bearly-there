import { Link, type Href } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, controls, spacing, typography } from '../theme/window-seat';

type ActionLinkProps = {
  href: Href;
  label: string;
  variant?: 'primary' | 'quiet';
};

export function ActionLink({ href, label, variant = 'primary' }: ActionLinkProps) {
  const primary = variant === 'primary';

  return (
    <Link href={href} asChild>
      <Pressable
        accessibilityRole="link"
        style={({ pressed }) => [
          styles.link,
          primary ? styles.primary : styles.quiet,
          pressed ? styles.pressed : null,
        ]}>
        <Text style={[styles.label, primary ? styles.primaryLabel : styles.quietLabel]}>
          {label}
        </Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  link: {
    alignSelf: 'flex-start',
    justifyContent: 'center',
    minHeight: controls.minTarget,
    minWidth: controls.minTarget,
    borderRadius: controls.radius,
  },
  primary: {
    backgroundColor: colors.action,
    paddingHorizontal: spacing.medium,
  },
  quiet: {
    paddingHorizontal: spacing.control,
  },
  pressed: {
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
