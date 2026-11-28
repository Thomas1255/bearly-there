import {
  challengeById,
  challengeForPace,
  isChallengeId,
  journeys,
  journeySteps,
  type ChallengeId,
  type Journey,
  type JourneyStepId,
  type Preferences,
} from './fixtures';

export const reflectionChoices = ['Easier than expected', 'About what I expected', 'A little harder'] as const;
export type Reflection = (typeof reflectionChoices)[number];
export type Outcome = 'completed' | 'attempted';

export type CheckIn =
  | { day: string; challengeId: ChallengeId; status: 'opened' | 'skipped' }
  | { day: string; challengeId: ChallengeId; status: Outcome; reflection?: Reflection };

export type Experience = Extract<CheckIn, { status: Outcome }>;

export type Progress = {
  preferences: Preferences | null;
  checkIns: CheckIn[];
};

export const emptyProgress: Progress = { preferences: null, checkIns: [] };

export function localDay(date: Date) {
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function formattedDay(day: string) {
  return new Date(day + 'T12:00:00').toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function checkInOn(progress: Progress, day: string) {
  return progress.checkIns.find((entry) => entry.day === day);
}

export function previousOpenStep(progress: Progress, today: string) {
  return progress.checkIns
    .filter((entry) => entry.day < today && entry.status === 'opened')
    .sort((a, b) => b.day.localeCompare(a.day))[0];
}

export function isReturningAfterBreak(progress: Progress, today: string) {
  if (!progress.checkIns.length) return false;
  const yesterday = new Date(today + 'T12:00:00');
  yesterday.setDate(yesterday.getDate() - 1);
  const lastRecentDay = localDay(yesterday);
  return progress.checkIns.every(({ day }) => day < lastRecentDay);
}

export function isExperience(entry: CheckIn | undefined): entry is Experience {
  return entry?.status === 'completed' || entry?.status === 'attempted';
}

export const honeyPerExperience = 1;

export function honeyBalance(checkIns: readonly CheckIn[]) {
  return checkIns.filter(isExperience).length * honeyPerExperience;
}

export function completedJourneySteps(progress: Progress, journey: Journey) {
  const completed = new Set<JourneyStepId>();
  for (const entry of progress.checkIns) {
    if (entry.status !== 'completed') continue;
    const challenge = challengeById(entry.challengeId);
    if (challenge.journey === journey) completed.add(challenge.journeyStepId);
  }
  return completed;
}

function suggestStep(
  progress: Progress, day: string, preferences: Preferences, exclude?: JourneyStepId,
) {
  const completed = new Set<JourneyStepId>();
  const lastSeen = new Map<JourneyStepId, string>();
  for (const entry of progress.checkIns) {
    if (entry.day >= day || entry.status === 'skipped') continue;
    const { journey, journeyStepId } = challengeById(entry.challengeId);
    if (journey !== preferences.journey) continue;

    if (entry.status === 'completed') completed.add(journeyStepId);
    if (entry.day > (lastSeen.get(journeyStepId) ?? '')) lastSeen.set(journeyStepId, entry.day);
  }

  const [next] = journeySteps(preferences.journey)
    .filter((id) => id !== exclude)
    .sort((a, b) => (
      Number(completed.has(a)) - Number(completed.has(b)) ||
      (lastSeen.get(a) ?? '').localeCompare(lastSeen.get(b) ?? '')
    ));
  return next ? challengeForPace(next, preferences) : undefined;
}

export function challengeForDay(progress: Progress, day: string) {
  const existing = checkInOn(progress, day);
  if (existing) return existing.challengeId;
  return progress.preferences ? suggestStep(progress, day, progress.preferences) : undefined;
}

function setCheckIn(progress: Progress, entry: CheckIn): Progress {
  return {
    ...progress,
    checkIns: [...progress.checkIns.filter(({ day }) => day !== entry.day), entry],
  };
}

export function openStep(progress: Progress, day: string): Progress {
  if (checkInOn(progress, day)) return progress;
  const challengeId = challengeForDay(progress, day);
  return challengeId ? setCheckIn(progress, { day, challengeId, status: 'opened' }) : progress;
}

export function alternateStep(progress: Progress, day: string) {
  const step = checkInOn(progress, day);
  if (step?.status !== 'opened' || !progress.preferences) return;
  const { journey, journeyStepId } = challengeById(step.challengeId);
  return suggestStep(progress, day, { ...progress.preferences, journey }, journeyStepId);
}

export function chooseStep(progress: Progress, day: string, challengeId: ChallengeId): Progress {
  const step = checkInOn(progress, day);
  if (step?.status !== 'opened' || step.challengeId === challengeId) return progress;
  if (challengeById(step.challengeId).easier !== challengeId && alternateStep(progress, day) !== challengeId) {
    return progress;
  }
  return setCheckIn(progress, { ...step, challengeId });
}

export function closeStep(progress: Progress, day: string, status: Outcome | 'skipped'): Progress {
  const step = checkInOn(progress, day);
  return step?.status === 'opened' ? setCheckIn(progress, { ...step, status }) : progress;
}

export function reflectOnStep(progress: Progress, day: string, reflection?: Reflection): Progress {
  const step = checkInOn(progress, day);
  if (!isExperience(step) || step.reflection === reflection) return progress;
  return setCheckIn(progress, { ...step, reflection });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isPreferences(value: unknown): value is Preferences {
  return (
    isRecord(value) &&
    typeof value.journey === 'string' &&
    Object.hasOwn(journeys, value.journey) &&
    (value.comfort === 'gentle' || value.comfort === 'stretch') &&
    (value.minutes === 5 || value.minutes === 15)
  );
}

function isCheckIn(value: unknown): value is CheckIn {
  if (!isRecord(value) || typeof value.day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value.day) ||
      !isChallengeId(value.challengeId)) return false;

  if (value.status === 'opened' || value.status === 'skipped') return true;
  return (
    (value.status === 'completed' || value.status === 'attempted') &&
    (value.reflection === undefined || reflectionChoices.some((choice) => choice === value.reflection))
  );
}

export function decodeProgress(raw: string | null): Progress {
  if (raw === null) return emptyProgress;
  const data: unknown = JSON.parse(raw);
  if (
    !isRecord(data) ||
    (data.preferences !== null && !isPreferences(data.preferences)) ||
    !Array.isArray(data.checkIns) ||
    !data.checkIns.every(isCheckIn) ||
    new Set(data.checkIns.map(({ day }) => day)).size !== data.checkIns.length
  ) throw new Error('Invalid saved prototype progress');

  return { preferences: data.preferences, checkIns: data.checkIns };
}
