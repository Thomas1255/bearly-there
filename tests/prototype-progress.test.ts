import { challengeById, initialPace, journeyIds, journeySteps, type Preferences } from '../src/features/prototype/fixtures';
import {
  alternateStep,
  challengeForDay,
  checkInOn,
  chooseStep,
  closeStep,
  completedJourneySteps,
  decodeProgress,
  emptyProgress,
  honeyBalance,
  isReturningAfterBreak,
  localDay,
  openStep,
  previousOpenStep,
  reflectOnStep,
  type Progress,
} from '../src/features/prototype/progress';

const profile: Progress = { ...emptyProgress, preferences: { journey: 'connect', ...initialPace } };
const firstDay = '2026-11-27';
const nextDay = '2026-11-28';

const paces = [initialPace, { comfort: 'stretch', minutes: 5 }, { comfort: 'stretch', minutes: 15 }] as const;

it.each(journeyIds)('offers seven distinct %s steps with alternatives, then rotates for more practice', (journey) => {
  const steps = journeySteps(journey);
  expect(new Set(steps).size).toBe(7);
  const alternatives = new Set();

  for (const pace of paces) {
    let progress: Progress = { ...emptyProgress, preferences: { journey, ...pace } };
    steps.forEach((stepId, index) => {
      const day = localDay(new Date(2026, 10, 27 + index));
      const suggestion = challengeForDay(progress, day);
      if (!suggestion) throw new Error('Expected a daily suggestion');
      const challenge = challengeById(suggestion);
      const base = challengeById(stepId);
      if (!base.easier) throw new Error('Expected an easier alternative');
      const easier = challengeById(base.easier);
      const fitsPace = base.minutes[1] <= pace.minutes && (pace.comfort === 'stretch' || base.comfort === 'gentle');
      alternatives.add(base.easier);
      expect(easier.journeyStepId).toBe(stepId);
      expect(easier.setting).toBe('On your own');
      expect(easier.minutes[1]).toBeLessThanOrEqual(2);
      expect(suggestion).toBe(fitsPace ? stepId : base.easier);
      expect(challenge.journey).toBe(journey);
      expect(challenge.minutes[1]).toBeLessThanOrEqual(pace.minutes);
      progress = closeStep(openStep(progress, day), day, 'completed');
    });
    expect(completedJourneySteps(progress, journey)).toEqual(new Set(steps));
    expect(challengeForDay(progress, '2026-12-04')).toBe(steps[0]);
    expect(completedJourneySteps(
      closeStep(openStep(progress, '2026-12-04'), '2026-12-04', 'completed'), journey,
    ).size).toBe(7);
  }
  expect(alternatives.size).toBe(7);
});

it('continues each journey after time away and keeps an opened step stable across switches', () => {
  const completed = closeStep(openStep(profile, firstDay), firstDay, 'completed');
  const afterGap = '2026-12-12';
  const queued = openStep(completed, afterGap);
  expect(challengeForDay(queued, afterGap)).toBe('send-a-note');
  const grow: Preferences = { journey: 'grow', comfort: 'stretch', minutes: 15 };
  const switched = { ...queued, preferences: grow };
  expect(challengeForDay(switched, afterGap)).toBe('send-a-note');
  expect(alternateStep(switched, afterGap)).toBe('thank-someone');
  const newDay = '2026-12-14';
  const completedGrow = closeStep(openStep(switched, newDay), newDay, 'completed');
  expect(checkInOn(completedGrow, newDay)?.challengeId).toBe('clear-a-small-space');

  const settled = closeStep(completedGrow, afterGap, 'completed');
  const returned = { ...settled, preferences: profile.preferences };
  expect(challengeForDay(returned, '2026-12-15')).toBe('thank-someone');
  expect(completedJourneySteps(returned, 'connect').size).toBe(2);
  expect(completedJourneySteps(returned, 'grow').size).toBe(1);
});

it('preserves the actual easier challenge in history and counts its journey step just once', () => {
  const saved = decodeProgress(JSON.stringify({
    preferences: profile.preferences,
    checkIns: [
      { day: firstDay, status: 'completed', challengeId: 'practice-the-question' },
      { day: nextDay, status: 'completed', challengeId: 'ask-a-question' },
    ],
  }));
  expect(checkInOn(saved, firstDay)?.challengeId).toBe('practice-the-question');
  expect(completedJourneySteps(saved, 'connect')).toEqual(new Set(['ask-a-question']));
  expect(challengeForDay(saved, '2026-11-29')).toBe('send-a-note');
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
  expect(challengeForDay(skipped, nextDay)).toBe('ask-a-question');
  const attempted = closeStep(openStep(skipped, nextDay), nextDay, 'attempted');
  expect(completedJourneySteps(attempted, 'connect').size).toBe(0);
  expect(challengeForDay(attempted, '2026-11-29')).toBe('send-a-note');
  const reflected = reflectOnStep(attempted, nextDay, 'About what I expected');
  expect(decodeProgress(JSON.stringify(reflected))).toEqual(reflected);
  expect(decodeProgress(null)).toEqual(emptyProgress);
  expect(() => decodeProgress(JSON.stringify({ ...reflected, checkIns: [{}] }))).toThrow();
});

it('uses the local calendar date for daily check-ins', () => {
  expect(localDay(new Date(2026, 10, 27, 23, 59))).toBe(firstDay);
  expect(localDay(new Date(2026, 10, 28, 0, 0))).toBe(nextDay);
});

it('recognizes a return after a calendar day away, including across a month boundary', () => {
  const opened = openStep(profile, '2026-11-30');
  expect(isReturningAfterBreak(profile, '2026-12-02')).toBe(false);
  expect(isReturningAfterBreak(opened, '2026-11-30')).toBe(false);
  expect(isReturningAfterBreak(opened, '2026-12-01')).toBe(false);
  expect(isReturningAfterBreak(opened, '2026-12-02')).toBe(true);
  expect(isReturningAfterBreak(openStep(opened, '2026-12-02'), '2026-12-02')).toBe(false);
});

it('awards one honey per saved outcome across journeys, including repeat practice', () => {
  let progress = closeStep(openStep(profile, firstDay), firstDay, 'completed');
  progress = closeStep(progress, firstDay, 'attempted');
  expect(honeyBalance(progress.checkIns)).toBe(1);

  const grow = { ...progress, preferences: { journey: 'grow', ...initialPace } } as const;
  progress = closeStep(openStep(grow, nextDay), nextDay, 'attempted');
  const explore = { ...progress, preferences: { journey: 'explore', ...initialPace } } as const;
  const thirdDay = '2026-11-29';
  progress = closeStep(openStep(explore, thirdDay), thirdDay, 'skipped');
  const fourthDay = '2026-11-30';
  const opened = openStep(progress, fourthDay);
  expect(honeyBalance(opened.checkIns)).toBe(2);
  progress = closeStep(opened, fourthDay, 'completed');

  const saved = decodeProgress(JSON.stringify({
    ...progress,
    checkIns: [...progress.checkIns, { day: '2026-12-10', challengeId: 'ask-a-question', status: 'completed' }],
  }));
  expect(honeyBalance(saved.checkIns)).toBe(4);
  expect(completedJourneySteps(saved, 'connect').size).toBe(1);
});
