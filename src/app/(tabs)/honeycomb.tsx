import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { Image, StyleSheet, Text, View } from 'react-native';

import { ActionButton, ActionLink } from '../../components/ActionLink';
import { AppIcon } from '../../components/AppIcon';
import { HiveLogo, HoneyCell } from '../../components/HoneyCell';
import { BodyText, Heading, Screen, useDisplayFont } from '../../components/Screen';
import { Button } from '../../components/reacticx/Button';
import { SegmentedControl } from '../../components/reacticx/SegmentedControl';
import { bearPortraits, Meadow } from '../../features/prototype/BearArt';
import { challengeById, journeyIds, journeys, journeySteps } from '../../features/prototype/fixtures';
import { completedJourneySteps, formattedDay, honeyBalance, isExperience, type Experience } from '../../features/prototype/progress';
import { usePrototype } from '../../features/prototype/PrototypeProvider';
import { card, colors, controls, spacing, typography } from '../../theme/honey';

const viewOptions = [
  { value: 'comb', label: 'Comb' },
  { value: 'list', label: 'List' },
] as const;
const cells = [[0], [1, 2], [3, 'center', 4], [5, 6]] as const;
const pageSize = cells.flat().length - 1;
const filters = ['all', ...journeyIds] as const;
type JourneyFilter = (typeof filters)[number];

export default function HoneycombScreen() {
  const { progress } = usePrototype();
  const { view, focus, journey: filterParam, page } = useLocalSearchParams<{
    view?: string;
    focus?: string;
    journey?: string;
    page?: string;
  }>();
  const router = useRouter();
  const showList = view === 'list';
  const journey = progress?.preferences?.journey;
  const checkIns = progress?.checkIns ?? [];
  const history = checkIns.filter(isExperience).sort((a, b) => b.day.localeCompare(a.day));
  const filter = filters.find((id) => id === filterParam) ?? 'all';
  const matching = history.filter(({ challengeId, status }) =>
    (showList || status === 'completed') && (filter === 'all' || challengeById(challengeId).journey === filter));
  const focusIndex = matching.findIndex(({ day }) => day === focus);
  const lastPage = Math.max(0, Math.ceil(matching.length / pageSize) - 1);
  const requestedPage = Number(page);
  const pageIndex = Number.isSafeInteger(requestedPage) && requestedPage >= 1
    ? Math.min(requestedPage - 1, lastPage)
    : Math.max(0, Math.floor(focusIndex / pageSize));
  const entries = matching.slice(pageIndex * pageSize, (pageIndex + 1) * pageSize);
  const selected = entries.find(({ day }) => day === focus) ?? entries[0];
  const completed = progress && journey ? completedJourneySteps(progress, journey) : undefined;
  const steps = journey ? journeySteps(journey) : [];
  const entryName = showList ? 'experiences' : 'memories';
  const firstEntryMessage = showList
    ? 'Your experiences will appear here.'
    : 'Your first memory will appear here when you complete a step.';
  const emptyMessage = filter === 'all'
    ? firstEntryMessage
    : 'Your ' + journeys[filter].name + ' ' + entryName + ' will appear here.';

  function showPage(index: number) {
    router.setParams({ page: String(index + 1) });
  }

  return (
    <Screen topInset centered title="Your Hive" description="A collection of your small wins."
      lead={<View style={styles.logo}><HiveLogo /></View>}>
      <View style={styles.balance}>
        <AppIcon name="honey" color="#9A6004" />
        <BodyText>{honeyBalance(checkIns)} honey</BodyText>
      </View>
      <SegmentedControl options={viewOptions} value={showList ? 'list' : 'comb'}
        onChange={(next) => router.setParams({ view: next, page: '1' })} accessibilityLabel="Hive view" />
      {history.length ? (
        <JourneyFilters selected={filter} onChange={(next) => router.setParams({ journey: next, page: '1' })} />
      ) : null}
      {lastPage > 0 ? (
        <View style={styles.pager}>
          <BodyText tone="label" accessibilityLiveRegion="polite">
            Showing {pageIndex * pageSize + 1}–{pageIndex * pageSize + entries.length} of {matching.length} {entryName}
          </BodyText>
          <View style={styles.pagerActions}>
            <ActionButton label="Newer" icon="left" variant="outline" disabled={pageIndex === 0}
              onPress={() => showPage(pageIndex - 1)} />
            <ActionButton label="Older" variant="outline" disabled={pageIndex === lastPage}
              onPress={() => showPage(pageIndex + 1)} />
          </View>
        </View>
      ) : null}
      {showList ? (
        entries.length ? (
          <View style={styles.history}>
            {entries.map((experience) => <MemoryLink key={experience.day} experience={experience} />)}
          </View>
        ) : <BodyText tone="muted">{emptyMessage}</BodyText>
      ) : (
        <>
          <View style={styles.hive}>
            <Meadow background />
            {cells.map((row, index) => (
              <View key={index} style={[styles.row, index > 0 ? styles.lowerRow : null]}>
                {row.map((slot) => {
                  if (slot === 'center') return <HoneyCell key={slot} size={73} symbol="sprout" />;
                  const experience = entries[slot];
                  return experience ? (
                    <Link key={slot} href={{ pathname: '/memory/[day]', params: { day: experience.day } }} asChild>
                      <Button accessibilityRole="link"
                        accessibilityLabel={memoryLabel(experience, 'Open honeycomb for ')}>
                        <HoneyCell size={73} filled />
                      </Button>
                    </Link>
                  ) : <HoneyCell key={slot} size={73} />;
                })}
              </View>
            ))}
          </View>
          {selected ? <MemoryLink experience={selected} /> : <BodyText tone="muted">{emptyMessage}</BodyText>}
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
        </>
      )}
    </Screen>
  );
}

function JourneyFilters({ selected, onChange }: {
  selected: JourneyFilter;
  onChange: (next: JourneyFilter) => void;
}) {
  return (
    <View style={styles.filters} accessibilityRole="radiogroup" accessibilityLabel="Filter by journey">
      {filters.map((id) => (
        <Button key={id} accessibilityRole="radio" accessibilityState={{ checked: id === selected }}
          onPress={() => {
            if (id !== selected) onChange(id);
          }} style={[styles.filter, id === selected ? styles.activeFilter : null]}>
          <BodyText tone="label">{id === 'all' ? 'All journeys' : journeys[id].name}</BodyText>
        </Button>
      ))}
    </View>
  );
}

function memoryLabel(experience: Experience, prefix: string) {
  return prefix + challengeById(experience.challengeId).title + ', ' + formattedDay(experience.day);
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
        accessibilityLabel={memoryLabel(experience, completed ? 'Open memory for ' : 'Open attempt for ')}
        accessibilityHint={journeys[challenge.journey].name + ', ' + status}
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
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.small },
  filter: {
    ...card,
    minHeight: controls.minTarget,
    paddingHorizontal: spacing.control,
    justifyContent: 'center',
  },
  activeFilter: { backgroundColor: colors.honeyWash, borderColor: colors.honeyEdge },
  pager: { gap: spacing.tight },
  pagerActions: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.small },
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
