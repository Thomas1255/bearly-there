import { challengeLibrary, type PathStep } from './challenge-library';

export const journeys = {
  connect: { name: 'Connect', description: 'Build confidence one conversation at a time.' },
  grow: { name: 'Grow', description: 'Learn a skill and build everyday independence.' },
  explore: { name: 'Explore', description: 'Try new things and make time for curiosity.' },
} as const;

export type Journey = keyof typeof journeys;
export const journeyIds = ['connect', 'grow', 'explore'] as const;

export type Preferences = {
  journey: Journey;
  comfort: 'gentle' | 'stretch';
  minutes: 5 | 15;
};

export const initialPace = { comfort: 'gentle', minutes: 5 } as const;

type CuratedStep = (typeof challengeLibrary)[Journey][number];
export type JourneyStepId = CuratedStep['id'];
export type ChallengeId = JourneyStepId | CuratedStep['easier']['id'];

type Challenge = Omit<PathStep, 'id' | 'easier'> & {
  journey: Journey;
  journeyStepId: JourneyStepId;
  easier?: ChallengeId;
};

const catalog = new Map<ChallengeId, Challenge>();
for (const journey of journeyIds) {
  for (const step of challengeLibrary[journey]) {
    const { id: journeyStepId, easier, ...details } = step;
    const { id: easierId, ...smaller } = easier;
    catalog.set(journeyStepId, { ...details, journey, journeyStepId, easier: easierId });
    catalog.set(easierId, {
      ...smaller,
      journey,
      journeyStepId,
      minutes: [1, 2],
      comfort: 'gentle',
      setting: 'On your own',
    });
  }
}

export function journeySteps(journey: Journey): JourneyStepId[] {
  return challengeLibrary[journey].map(({ id }) => id);
}

export function challengeById(id: ChallengeId) {
  const challenge = catalog.get(id);
  if (!challenge) throw new Error('Unknown challenge: ' + id);
  return challenge;
}

export function isChallengeId(value: unknown): value is ChallengeId {
  return typeof value === 'string' && catalog.has(value as ChallengeId);
}

export function challengeForPace(stepId: JourneyStepId, preferences: Preferences): ChallengeId {
  const challenge = challengeById(stepId);
  const fits = challenge.minutes[1] <= preferences.minutes &&
    (preferences.comfort === 'stretch' || challenge.comfort === 'gentle');
  return fits ? stepId : challenge.easier ?? stepId;
}

export function challengeDuration(challenge: Challenge) {
  return challenge.minutes.join('–') + ' min';
}
