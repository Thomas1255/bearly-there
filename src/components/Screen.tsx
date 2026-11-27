import { InstrumentSans_600SemiBold } from '@expo-google-fonts/instrument-sans/600SemiBold';
import { useFonts } from 'expo-font';
import { createContext, useContext, type PropsWithChildren, type ReactNode } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, spacing, typography } from '../theme/window-seat';

type ScreenProps = PropsWithChildren<{
  title: string;
  description?: string;
  eyebrow?: string;
  lead?: ReactNode;
  standalone?: boolean;
}>;

const TypefaceContext = createContext(false);
const titleFonts = { 'InstrumentSans-SemiBold': InstrumentSans_600SemiBold };

export function WindowSeatTypeface({ children }: PropsWithChildren) {
  const [ready] = useFonts(titleFonts);
  return <TypefaceContext.Provider value={ready}>{children}</TypefaceContext.Provider>;
}

export function Heading({ children, section = false }: PropsWithChildren<{ section?: boolean }>) {
  const customFont = useContext(TypefaceContext);
  return (
    <Text accessibilityRole="header" style={[
      section ? styles.heading : styles.title,
      customFont ? styles.customHeading : null,
    ]}>
      {children}
    </Text>
  );
}

export function BodyText({
  children, tone = 'body',
}: PropsWithChildren<{ tone?: 'body' | 'muted' | 'label' }>) {
  return <Text style={tone === 'label' ? styles.eyebrow : tone === 'muted' ? styles.description : styles.body}>{children}</Text>;
}

export function Screen({ title, description, eyebrow, lead, standalone, children }: ScreenProps) {
  return (
    <SafeAreaView edges={standalone ? ['top', 'bottom', 'left', 'right'] : ['left', 'right']} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        {lead}
        {eyebrow ? <BodyText tone="label">{eyebrow}</BodyText> : null}
        <Heading>{title}</Heading>
        {description ? <BodyText tone="muted">{description}</BodyText> : null}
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
  heading: {
    ...typography.heading,
    color: colors.ink,
  },
  customHeading: {
    fontFamily: 'InstrumentSans-SemiBold',
    fontWeight: 'normal',
  },
  body: {
    ...typography.body,
    color: colors.ink,
  },
  description: {
    ...typography.body,
    color: colors.secondaryText,
  },
  eyebrow: {
    ...typography.label,
    color: colors.secondaryText,
  },
});
