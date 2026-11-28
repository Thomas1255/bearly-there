import { Link, type Href } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { colors, controls, spacing, typography } from '../theme/honey';
import { AppIcon, type IconName } from './AppIcon';
import { Button } from './reacticx/Button';
import { useDisplayFont } from './Screen';

type ActionAppearance = {
  label: string;
  variant?: 'primary' | 'outline' | 'quiet';
  fullWidth?: boolean;
  icon?: IconName;
  iconOnly?: boolean;
};

type ActionProps = ActionAppearance & {
  disabled?: boolean;
} & ({ href: Href; onPress?: never } | { href?: never; onPress: () => void });

function Action({ href, label, variant = 'primary', fullWidth, icon, iconOnly, disabled, onPress }: ActionProps) {
  const displayFont = useDisplayFont();
  const tint = variant === 'primary' ? colors.ink : colors.action;
  const graphic = icon ? <AppIcon name={icon} color={tint} /> : null;
  const control = (
    <Button
      accessibilityRole={href ? 'link' : 'button'}
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={StyleSheet.flatten([
        styles.link,
        styles[variant],
        fullWidth ? styles.fullWidth : null,
        iconOnly ? styles.iconOnly : null,
        disabled ? styles.muted : null,
      ])}>
      <View style={styles.content}>
        {icon === 'next' ? null : graphic}
        {iconOnly ? null : <Text style={[styles.label, displayFont, { color: tint }]}>{label}</Text>}
        {icon === 'next' ? graphic : null}
      </View>
    </Button>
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
    borderRadius: 28,
    paddingHorizontal: spacing.medium,
    paddingVertical: spacing.small,
  },
  fullWidth: {
    alignSelf: 'stretch',
  },
  primary: {
    backgroundColor: colors.amber,
    backgroundImage: `linear-gradient(180deg, ${colors.honeyLight}, #FFBC17)`,
    borderWidth: 1,
    borderTopColor: '#FFE285',
    borderColor: '#E5A313',
    borderBottomWidth: 3,
  },
  outline: {
    backgroundColor: colors.paper,
    borderColor: colors.divider,
    borderWidth: 1,
    borderBottomWidth: 3,
  },
  quiet: {
    paddingHorizontal: spacing.control,
  },
  muted: {
    opacity: 0.8,
  },
  content: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: spacing.small },
  iconOnly: { paddingHorizontal: spacing.control, alignItems: 'center' },
  label: {
    ...typography.label,
    fontSize: 18,
    lineHeight: 23,
    flexShrink: 1,
    textAlign: 'center',
  },
});
