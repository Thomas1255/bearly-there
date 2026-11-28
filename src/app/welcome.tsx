import { useState } from 'react';
import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import morningBear from '../../assets/bear-sunrise.jpg';
import { ActionButton } from '../components/ActionLink';
import { HiveLogo } from '../components/HoneyCell';
import { BodyText, Heading, Screen } from '../components/Screen';
import { initialPace, type Journey, type Preferences } from '../features/prototype/fixtures';
import { JourneyChoices, PaceFields, SaveNotice } from '../features/prototype/PreferenceFields';
import { usePrototype } from '../features/prototype/PrototypeProvider';
import { colors, spacing } from '../theme/honey';

export default function WelcomeScreen() {
  const [step, setStep] = useState<'welcome' | 'journey' | 'pace'>('welcome');
  const [journey, setJourney] = useState<Journey | null>(null);
  const [pace, setPace] = useState<Pick<Preferences, 'minutes' | 'comfort'>>(initialPace);
  const { update, saving } = usePrototype();

  if (step === 'welcome') return <WelcomeCover onStart={() => setStep('journey')} />;

  if (step === 'journey') {
    return (
      <Screen standalone centered lead={<OnboardingHeader step={2} onBack={() => setStep('welcome')} />}
        title="What do you want to focus on first?" description="You can always change later."
        footer={<ActionButton label="Continue" icon="next" fullWidth disabled={!journey} onPress={() => setStep('pace')} />}>
        <JourneyChoices selected={journey} onSelect={setJourney} />
      </Screen>
    );
  }

  return (
    <Screen standalone centered lead={<OnboardingHeader step={3} onBack={() => setStep('journey')} disabled={saving} />}
      title="How big of a step feels right for you?" description="There’s no rush. Start where you’re at."
      footer={<ActionButton label="See my first challenge" icon="next" fullWidth disabled={saving}
        onPress={() => {
          if (journey) void update((current) => ({ ...current, preferences: { journey, ...pace } }));
        }} />}>
      <PaceFields pace={pace} onChange={setPace} disabled={saving} />
      <SaveNotice />
    </Screen>
  );
}

function WelcomeCover({ onStart }: { onStart: () => void }) {
  return (
    <View style={styles.cover}>
      <Image source={morningBear} resizeMode="cover" style={styles.artwork} accessible={false} />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.coverContent}>
          <View style={styles.wordmark}>
            <HiveLogo size={61} />
            <Heading style={styles.coverTitle}>Bearly There</Heading>
            <View style={styles.tagline}>
              <BodyText style={styles.centerText}>For everyone who feels a little left behind.</BodyText>
            </View>
          </View>
          <ActionButton label="Get Started" icon="next" fullWidth onPress={onStart} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function OnboardingHeader({ step, onBack, disabled }: { step: 2 | 3; onBack: () => void; disabled?: boolean }) {
  return (
    <View style={styles.header}>
      <ActionButton label="Back" icon="left" iconOnly variant="quiet" disabled={disabled} onPress={onBack} />
      <View style={styles.stepTrack} accessible accessibilityLabel={'Step ' + step + ' of 3'}>
        {[1, 2, 3].map((index) => (
          <View key={index} style={[styles.stepDot, index <= step ? styles.activeDot : null]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cover: { flex: 1, backgroundColor: colors.peach },
  artwork: { ...StyleSheet.absoluteFill, width: '100%', height: '100%' },
  safeArea: { flex: 1 },
  coverContent: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 480,
    flexGrow: 1,
    paddingHorizontal: spacing.section,
    paddingVertical: spacing.page,
    justifyContent: 'space-between',
    gap: 220,
  },
  wordmark: { alignItems: 'center', gap: spacing.small },
  coverTitle: { fontSize: 55, lineHeight: 56, textAlign: 'center', maxWidth: 250 },
  centerText: { textAlign: 'center' },
  tagline: {
    backgroundColor: '#FFEFDC',
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: spacing.control,
  },
  header: { minHeight: 48, flexDirection: 'row', alignItems: 'center' },
  stepTrack: {
    position: 'absolute',
    alignSelf: 'center',
    left: '50%',
    marginLeft: -38,
    width: 76,
    height: 4,
    borderRadius: 4,
    backgroundColor: colors.divider,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stepDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: colors.divider },
  activeDot: { backgroundColor: colors.amber, borderWidth: 1, borderColor: colors.honeyEdge },
});
