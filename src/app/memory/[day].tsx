import { useLocalSearchParams } from 'expo-router';

import { ActionLink } from '../../components/ActionLink';
import { BodyText, Heading, Screen } from '../../components/Screen';
import { challengeById, journeys } from '../../features/prototype/fixtures';
import { MemoryTile } from '../../features/prototype/MemoryTile';
import { checkInOn, formattedDay, isExperience } from '../../features/prototype/progress';
import { usePrototype } from '../../features/prototype/PrototypeProvider';

export default function MemoryScreen() {
  const { day } = useLocalSearchParams<{ day: string }>();
  const { progress } = usePrototype();
  const experience = progress ? checkInOn(progress, day) : undefined;

  if (!isExperience(experience)) {
    return (
      <Screen title="There’s no saved experience here">
        <ActionLink href="/honeycomb" label="Back to Honeycomb" />
      </Screen>
    );
  }

  const challenge = challengeById(experience.challengeId);
  return (
    <Screen
      title={challenge.title}
      eyebrow={journeys[challenge.journey].name + ' · ' + formattedDay(experience.day)}
      description={experience.status === 'completed' ? 'Completed' : 'Attempted'}>
      {experience.status === 'completed' ? <MemoryTile journey={challenge.journey} /> : null}
      <BodyText>{challenge.instruction}</BodyText>
      {experience.reflection ? (
        <>
          <Heading section>Your reflection</Heading>
          <BodyText>{experience.reflection}</BodyText>
        </>
      ) : null}
    </Screen>
  );
}
