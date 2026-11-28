export const journeys = {
  connect: { name: 'Connect', description: 'Build confidence one conversation at a time.' },
  grow: { name: 'Grow', description: 'Learn a skill and build everyday independence.' },
  explore: { name: 'Explore', description: 'Try new things and make time for curiosity.' },
} as const;

export type Journey = keyof typeof journeys;

export type Preferences = {
  journey: Journey;
  comfort: 'gentle' | 'stretch';
  minutes: 5 | 15;
};

export const initialPace = { comfort: 'gentle', minutes: 5 } as const;

type Challenge<Id extends string> = {
  journey: Journey;
  title: string;
  minutes: readonly [number, number];
  comfort: Preferences['comfort'];
  setting: 'On your own' | 'With someone you know';
  instruction: string;
  purpose: string;
  easier?: Id;
};

const fixtures = {
  'ask-a-question': {
    journey: 'connect',
    title: 'Ask one small question',
    minutes: [2, 5],
    comfort: 'gentle',
    setting: 'With someone you know',
    instruction: 'Ask someone you’re comfortable talking to how their day is going. You can ask in person or send a short message.',
    purpose: 'A simple question gives the other person room to share a little about their day.',
    easier: 'practice-the-question',
  },
  'practice-the-question': {
    journey: 'connect',
    title: 'Practice the question on your own',
    minutes: [1, 2],
    comfort: 'gentle',
    setting: 'On your own',
    instruction: 'Say or write “How’s your day going?” in words that sound like you. One practice run counts.',
    purpose: 'Trying the words once can make a future conversation feel more familiar.',
  },
  'send-a-note': {
    journey: 'connect',
    title: 'Send a short hello',
    minutes: [1, 3],
    comfort: 'gentle',
    setting: 'With someone you know',
    instruction: 'Send a short hello to someone you already talk to. It can be as simple as “Hope your day is going well.”',
    purpose: 'A simple hello is a way to stay in touch.',
    easier: 'practice-the-question',
  },
  'ask-a-follow-up': {
    journey: 'connect',
    title: 'Ask a follow-up question',
    minutes: [2, 5],
    comfort: 'stretch',
    setting: 'With someone you know',
    instruction: 'When someone you know shares something and seems happy to talk, ask one follow-up question about it.',
    purpose: 'A follow-up shows you listened and lets the other person decide where to take the conversation.',
    easier: 'ask-a-question',
  },
  'catch-up': {
    journey: 'connect',
    title: 'Make time for a short catch-up',
    minutes: [5, 10],
    comfort: 'stretch',
    setting: 'With someone you know',
    instruction: 'Ask someone you know if they have a few minutes to catch up. If they’re free, listen and share one small thing about your day.',
    purpose: 'A short catch-up makes room for both people to share what’s going on.',
    easier: 'ask-a-follow-up',
  },
  'clear-a-small-space': {
    journey: 'grow',
    title: 'Give two things a home',
    minutes: [2, 5],
    comfort: 'gentle',
    setting: 'On your own',
    instruction: 'Pick two everyday items near you and put them where you’d look for them next time.',
    purpose: 'A regular spot makes the things you use easier to find.',
    easier: 'find-a-home',
  },
  'find-a-home': {
    journey: 'grow',
    title: 'Give one thing a home',
    minutes: [1, 2],
    comfort: 'gentle',
    setting: 'On your own',
    instruction: 'Pick one everyday item and put it where you’d look for it next time.',
    purpose: 'Start with one item you use often so it’s easier to find later.',
  },
  'look-closely': {
    journey: 'explore',
    title: 'Notice two things you usually pass by',
    minutes: [2, 5],
    comfort: 'gentle',
    setting: 'On your own',
    instruction: 'Look around a familiar room or out a window. Find two details you usually pass by, such as a pattern or a change in the light.',
    purpose: 'A familiar place can give you something new to notice.',
    easier: 'one-detail',
  },
  'one-detail': {
    journey: 'explore',
    title: 'Notice one small detail',
    minutes: [1, 2],
    comfort: 'gentle',
    setting: 'On your own',
    instruction: 'Pause where you are and notice one shape, sound, or texture you usually miss.',
    purpose: 'Small details give you a way to explore right where you are.',
  },
} as const satisfies Record<string, Challenge<string>>;

export type ChallengeId = keyof typeof fixtures;
const catalog: Record<ChallengeId, Challenge<ChallengeId>> = fixtures;

const suggestions: Record<Journey, readonly ChallengeId[]> = {
  connect: ['catch-up', 'ask-a-follow-up', 'ask-a-question', 'send-a-note'],
  grow: ['clear-a-small-space'],
  explore: ['look-closely'],
};

export const journeySteps: Record<Journey, readonly ChallengeId[]> = {
  connect: ['ask-a-question', 'send-a-note', 'ask-a-follow-up', 'catch-up'],
  grow: suggestions.grow,
  explore: suggestions.explore,
};

export function challengeById(id: ChallengeId) {
  return catalog[id];
}

export function isChallengeId(value: unknown): value is ChallengeId {
  return typeof value === 'string' && Object.hasOwn(catalog, value);
}

export function suggestChallenge(preferences: Preferences, exclude?: ChallengeId) {
  return suggestions[preferences.journey].find((id) => {
    const challenge = challengeById(id);
    return (
      id !== exclude &&
      challenge.minutes[1] <= preferences.minutes &&
      (preferences.comfort === 'stretch' || challenge.comfort === 'gentle')
    );
  });
}

export function challengeDuration(challenge: Challenge<ChallengeId>) {
  return challenge.minutes.join('–') + ' min';
}
