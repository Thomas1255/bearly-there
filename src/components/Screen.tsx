import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, spacing, typography } from '../theme/window-seat';

type ScreenProps = PropsWithChildren<{
  title: string;
  description?: string;
}>;

export function Screen({ title, description, children }: ScreenProps) {
  return (
    <SafeAreaView edges={['left', 'right']} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
        {description ? <Text style={styles.description}>{description}</Text> : null}
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.canvas,
  },
  content: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 640,
    padding: spacing.page,
    paddingTop: spacing.section,
    gap: spacing.medium,
  },
  title: {
    ...typography.title,
    color: colors.ink,
  },
  description: {
    ...typography.body,
    color: colors.secondaryText,
  },
});
