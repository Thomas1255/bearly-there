import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { Image, StyleSheet, Text, View } from 'react-native';

import { ActionLink } from '../../components/ActionLink';
import { AppIcon } from '../../components/AppIcon';
import { HiveLogo, HoneyCell } from '../../components/HoneyCell';
import { BodyText, Heading, Screen, useDisplayFont } from '../../components/Screen';
import { Button } from '../../components/reacticx/Button';
import { SegmentedControl } from '../../components/reacticx/SegmentedControl';
import { bearPortraits, Meadow } from '../../features/prototype/BearArt';
import { challengeById, journeys, journeySteps } from '../../features/prototype/fixtures';
import { completedJourneySteps, formattedDay, isExperience, type Experience } from '../../features/prototype/progress';
import { usePrototype } from '../../features/prototype/PrototypeProvider';
import { card, colors, controls, spacing, typography } from '../../theme/honey';

const viewOptions = [
  { value: 'comb', label: 'Comb' },
  { value: 'list', label: 'List' },
] as const;
const cells = [[0], [1, 2], [3, 'center', 4], [5, 6]] as const;

export default function HoneycombScreen() {
  const { progress } = usePrototype();
  const { view, focus } = useLocalSearchParams<{ view?: string; focus?: string }>();
  const router = useRouter();
  const showList = view === 'list';
  const journey = progress?.preferences?.journey;
  const history = (progress?.checkIns ?? []).filter(isExperience).sort((a, b) => b.day.localeCompare(a.day));
  const finished = history.filter(({ status }) => status === 'completed');
  const selected = finished.find(({ day }) => day === focus) ?? finished[0];
  const completed = progress && journey ? completedJourneySteps(progress, journey) : undefined;
  const steps = journey ? journeySteps(journey) : [];

  return (
    <Screen topInset centered title="Your Hive" description="A collection of your small wins."
      lead={<View style={styles.logo}><HiveLogo /></View>}>
      <View style={styles.balance}>
        <AppIcon name="honey" color="#9A6004" />
        <BodyText>{history.length} honey</BodyText>
      </View>
      <SegmentedControl options={viewOptions} value={showList ? 'list' : 'comb'}
        onChange={(next) => router.setParams({ view: next })} accessibilityLabel="Hive view" />
      {showList ? (
        history.length ? (
          <View style={styles.history}>
            {history.map((experience) => <MemoryLink key={experience.day} experience={experience} />)}
          </View>
        ) : <BodyText tone="muted">Your experiences will appear here.</BodyText>
      ) : (
        <>
          <View style={styles.hive}>
            <Meadow background />
            {cells.map((row, index) => (
              <View key={index} style={[styles.row, index > 0 ? styles.lowerRow : null]}>
                {row.map((slot) => {
                  if (slot === 'center') return <HoneyCell key={slot} size={73} symbol="sprout" />;
                  const experience = finished[slot];
                  return experience ? (
                    <Link key={slot} href={{ pathname: '/memory/[day]', params: { day: experience.day } }} asChild>
                      <Button accessibilityRole="link"
                        accessibilityLabel={'Open honeycomb for ' + challengeById(experience.challengeId).title}
                        accessibilityHint={formattedDay(experience.day)}>
                        <HoneyCell size={73} filled />
                      </Button>
                    </Link>
                  ) : <HoneyCell key={slot} size={73} />;
                })}
              </View>
            ))}
          </View>
          {journey ? (
            <>
              <View style={styles.panel}>
                <Heading section>Journey progress</Heading>
                <BodyText>{completed?.size ?? 0} of {steps.length} steps in {journeys[journey].name} completed</BodyText>
                <View style={styles.progress}>
                  {steps.map((id) => <HoneyCell key={id} size={26} filled={completed?.has(id)} />)}
                </View>
              </View>
              <View style={styles.journey}>
                <Image source={bearPortraits[journey]} style={styles.portrait} accessible={false} resizeMode="contain" />
                <View style={styles.journeyCopy}>
                  <BodyText tone="label">Current journey</BodyText>
                  <Heading section>{journeys[journey].name}</Heading>
                  <ActionLink label="View journey" href={{ pathname: '/journey/[id]', params: { id: journey } }} variant="quiet" />
                </View>
              </View>
            </>
          ) : null}
          {selected ? <MemoryLink experience={selected} /> :
            <BodyText tone="muted">Your first memory will appear here when you complete a step.</BodyText>}
        </>
      )}
    </Screen>
  );
}

function MemoryLink({ experience }: { experience: Experience }) {
  const displayFont = useDisplayFont();
  const challenge = challengeById(experience.challengeId);
  const completed = experience.status === 'completed';
  const status = completed ? 'Completed' : 'Attempted';
  return (
    <Link href={{ pathname: '/memory/[day]', params: { day: experience.day } }} asChild>
      <Button
        accessibilityRole="link"
        accessibilityLabel={(completed ? 'Open memory for ' : 'Open attempt for ') + challenge.title}
        accessibilityHint={[journeys[challenge.journey].name, formattedDay(experience.day), status].join(', ')}
        style={styles.memory}>
        <Text style={[styles.memoryTitle, displayFont]}>{challenge.title}</Text>
        <BodyText tone="label">{journeys[challenge.journey].name} · {formattedDay(experience.day)} · {status}</BodyText>
      </Button>
    </Link>
  );
}

const styles = StyleSheet.create({
  logo: { alignSelf: 'center', marginBottom: -spacing.small },
  balance: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.small },
  hive: {
    backgroundColor: colors.paper,
    backgroundImage: 'linear-gradient(180deg, #FFF9ED, #FAF0CC 74%, #E5EBC0)',
    borderRadius: controls.radius,
    borderWidth: 1,
    borderColor: colors.divider,
    paddingVertical: spacing.medium,
    overflow: 'hidden',
  },
  row: { flexDirection: 'row', justifyContent: 'center', gap: 1 },
  lowerRow: { marginTop: -14 },
  progress: { flexDirection: 'row', flexWrap: 'wrap', gap: 2 },
  history: { gap: spacing.small },
  panel: { ...card, padding: spacing.medium, gap: spacing.small },
  journey: { ...card, flexDirection: 'row', alignItems: 'center', gap: spacing.control, padding: spacing.control },
  portrait: { width: 64, height: 70 },
  journeyCopy: { flex: 1 },
  memory: { ...card, minHeight: controls.minTarget, padding: spacing.medium, gap: spacing.tight },
  memoryTitle: { ...typography.body, color: colors.ink },
});
