import { initialPace, suggestChallenge } from '../src/features/prototype/fixtures';
import {
  checkInOn,
  chooseStep,
  closeStep,
  decodeProgress,
  emptyProgress,
  localDay,
  openStep,
  previousOpenStep,
  reflectOnStep,
  type Progress,
} from '../src/features/prototype/progress';

const profile: Progress = { ...emptyProgress, preferences: { journey: 'connect', ...initialPace } };
const firstDay = '2026-11-27';
const nextDay = '2026-11-28';

it('picks a curated suggestion that fits the journey, comfort, and time', () => {
  const gentle = { journey: 'connect', ...initialPace } as const;
  expect(suggestChallenge(gentle)).toBe('ask-a-question');
  expect(suggestChallenge(gentle, 'ask-a-question')).toBe('send-a-note');
  expect(suggestChallenge({ ...gentle, comfort: 'stretch' })).toBe('ask-a-follow-up');
  expect(suggestChallenge({ ...gentle, comfort: 'stretch', minutes: 15 })).toBe('catch-up');
  expect(suggestChallenge({ ...gentle, journey: 'grow' })).toBe('clear-a-small-space');
});

it('remembers the chosen easier step across days and records one outcome', () => {
  const opened = openStep(profile, firstDay);
  const smaller = chooseStep(opened, firstDay, 'practice-the-question');
  const secondDay = openStep(smaller, nextDay);
  expect(previousOpenStep(secondDay, nextDay)?.challengeId).toBe('practice-the-question');

  const completed = closeStep(secondDay, firstDay, 'completed');
  expect(closeStep(completed, firstDay, 'attempted')).toBe(completed);
  expect(openStep(completed, firstDay)).toBe(completed);
  expect(checkInOn(completed, nextDay)?.status).toBe('opened');
  expect(previousOpenStep(completed, nextDay)).toBeUndefined();
});

it('leaves a skipped day closed and round-trips an optional reflection', () => {
  const skipped = closeStep(openStep(profile, firstDay), firstDay, 'skipped');
  expect(openStep(skipped, firstDay)).toBe(skipped);
  const attempted = closeStep(openStep(skipped, nextDay), nextDay, 'attempted');
  const reflected = reflectOnStep(attempted, nextDay, 'About what I expected');
  expect(decodeProgress(JSON.stringify(reflected))).toEqual(reflected);
  expect(decodeProgress(null)).toEqual(emptyProgress);
  expect(() => decodeProgress(JSON.stringify({ ...reflected, checkIns: [{}] }))).toThrow();
});

it('uses the local calendar date for daily check-ins', () => {
  expect(localDay(new Date(2026, 10, 27, 23, 59))).toBe(firstDay);
  expect(localDay(new Date(2026, 10, 28, 0, 0))).toBe(nextDay);
});
