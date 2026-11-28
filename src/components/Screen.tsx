import { Nunito_900Black } from '@expo-google-fonts/nunito/900Black';
import { useFonts } from 'expo-font';
import { createContext, useContext, type PropsWithChildren, type ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View, type StyleProp, type TextStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, spacing, typography } from '../theme/honey';

type ScreenProps = PropsWithChildren<{
  title: string;
  titleIcon?: ReactNode;
  description?: string;
  eyebrow?: string;
  lead?: ReactNode;
  standalone?: boolean;
  centered?: boolean;
  topInset?: boolean;
  footer?: ReactNode;
}>;

const TypefaceContext = createContext(false);
const titleFonts = { 'Nunito-Black': Nunito_900Black };

export function HoneyTypeface({ children }: PropsWithChildren) {
  const [ready] = useFonts(titleFonts);
  return <TypefaceContext.Provider value={ready}>{children}</TypefaceContext.Provider>;
}

export function useDisplayFont() {
  return useContext(TypefaceContext) ? styles.customHeading : styles.fallback;
}

export function Heading({ children, section = false, style }: PropsWithChildren<{
  section?: boolean;
  style?: StyleProp<TextStyle>;
}>) {
  const displayFont = useDisplayFont();
  return (
    <Text accessibilityRole="header" style={[
      section ? styles.heading : styles.title,
      displayFont,
      style,
    ]}>
      {children}
    </Text>
  );
}

export function BodyText({
  children, tone = 'body', style, accessibilityLiveRegion,
}: PropsWithChildren<{
  tone?: 'body' | 'muted' | 'label';
  style?: StyleProp<TextStyle>;
  accessibilityLiveRegion?: 'none' | 'polite' | 'assertive';
}>) {
  return <Text accessibilityLiveRegion={accessibilityLiveRegion}
    style={[tone === 'label' ? styles.eyebrow : tone === 'muted' ? styles.description : styles.body, style]}>
    {children}
  </Text>;
}

export function Screen({
  title, titleIcon, description, eyebrow, lead, standalone, centered, topInset, footer, children,
}: ScreenProps) {
  return (
    <SafeAreaView
      edges={standalone ? ['top', 'bottom', 'left', 'right'] : topInset ? ['top', 'left', 'right'] : ['left', 'right']}
      style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        {lead}
        <View style={[styles.intro, centered ? styles.center : null]}>
          {eyebrow ? <BodyText tone="label">{eyebrow}</BodyText> : null}
          <View style={titleIcon ? styles.titleRow : undefined}>
            {titleIcon}
            <Heading style={[centered ? styles.centerText : null, titleIcon ? styles.titleWithIcon : null]}>{title}</Heading>
          </View>
          {description ? <Text style={[styles.description, centered ? styles.centerText : null]}>{description}</Text> : null}
        </View>
        {children}
        {footer ? <View style={styles.footer}>{footer}</View> : null}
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
    flexGrow: 1,
    width: '100%',
    maxWidth: 640,
    padding: spacing.page,
    paddingTop: spacing.medium,
    gap: spacing.control,
  },
  intro: { gap: spacing.tight },
  center: { alignItems: 'center' },
  centerText: { textAlign: 'center' },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.small },
  titleWithIcon: { flexShrink: 1 },
  footer: { marginTop: 'auto', paddingTop: spacing.medium },
  title: {
    ...typography.title,
    color: colors.ink,
  },
  heading: {
    ...typography.heading,
    color: colors.ink,
  },
  customHeading: {
    fontFamily: 'Nunito-Black',
    fontWeight: 'normal',
  },
  fallback: { fontWeight: '800' },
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
