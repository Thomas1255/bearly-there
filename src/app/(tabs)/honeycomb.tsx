import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BodyText, Screen } from '../../components/Screen';
import { challengeById, journeys } from '../../features/prototype/fixtures';
import { MemoryTile } from '../../features/prototype/MemoryTile';
import { formattedDay, isExperience, type Experience } from '../../features/prototype/progress';
import { usePrototype } from '../../features/prototype/PrototypeProvider';
import { colors, controls, spacing, typography } from '../../theme/window-seat';

export default function HoneycombScreen() {
  const { progress } = usePrototype();
  const { view, focus } = useLocalSearchParams<{ view?: string; focus?: string }>();
  const router = useRouter();
  const showList = view === 'list';
  const history = (progress?.checkIns ?? []).filter(isExperience).sort((a, b) => b.day.localeCompare(a.day));
  const finished = history.filter(({ status }) => status === 'completed');
  const selected = finished.find(({ day }) => day === focus) ?? finished[0];

  return (
    <Screen title="Your honeycomb">
      {history.length ? <BodyText tone="label">{history.length} honey</BodyText> : null}
      <View style={styles.views} accessibilityRole="tablist">
        <ViewTab label="Comb" selected={!showList} onPress={() => router.setParams({ view: 'comb' })} />
        <ViewTab label="List" selected={showList} onPress={() => router.setParams({ view: 'list' })} />
      </View>
      {showList ? (
        history.length ? (
          <View style={styles.history}>
            {history.map((experience) => <MemoryLink key={experience.day} experience={experience} />)}
          </View>
        ) : <BodyText tone="muted">Your experiences will appear here.</BodyText>
      ) : selected ? (
        <MemoryLink experience={selected} showTile />
      ) : <BodyText tone="muted">Your first memory will appear here when you complete a step.</BodyText>}
    </Screen>
  );
}

function ViewTab({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="tab" accessibilityState={{ selected }} onPress={onPress}
      style={[styles.tab, selected ? styles.selectedTab : null]}>
      <Text style={[styles.tabLabel, selected ? styles.selectedLabel : null]}>{label}</Text>
    </Pressable>
  );
}

function MemoryLink({ experience, showTile }: { experience: Experience; showTile?: boolean }) {
  const challenge = challengeById(experience.challengeId);
  const completed = experience.status === 'completed';
  const status = completed ? 'Completed' : 'Attempted';
  return (
    <Link href={{ pathname: '/memory/[day]', params: { day: experience.day } }} asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={(completed ? 'Open memory for ' : 'Open attempt for ') + challenge.title}
        accessibilityHint={[journeys[challenge.journey].name, formattedDay(experience.day), status].join(', ')}
        style={({ pressed }) => [styles.memory, showTile ? styles.cell : null, pressed ? styles.pressed : null]}>
        {showTile ? <MemoryTile journey={challenge.journey} /> : null}
        <Text style={styles.memoryTitle}>{challenge.title}</Text>
        <BodyText tone="label">{journeys[challenge.journey].name} · {formattedDay(experience.day)} · {status}</BodyText>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  views: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.small,
  },
  tab: {
    minHeight: controls.minTarget,
    minWidth: 70,
    paddingHorizontal: spacing.medium,
    justifyContent: 'center',
    borderBottomWidth: 2,
    borderBottomColor: colors.divider,
  },
  selectedTab: {
    borderBottomColor: colors.action,
    backgroundColor: colors.plumWash,
  },
  tabLabel: { ...typography.label, color: colors.ink, textAlign: 'center' },
  selectedLabel: { fontWeight: '700' },
  history: { gap: spacing.small },
  memory: {
    minHeight: controls.minTarget,
    padding: spacing.medium,
    gap: spacing.small,
    backgroundColor: colors.paper,
    borderWidth: 1,
    borderColor: colors.divider,
    borderRadius: controls.radius,
  },
  cell: { alignItems: 'flex-start' },
  memoryTitle: { ...typography.body, color: colors.ink, fontWeight: '600' },
  pressed: { backgroundColor: colors.plumWash },
});
