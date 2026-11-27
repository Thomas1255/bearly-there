import {
  challengeById,
  isChallengeId,
  journeys,
  suggestChallenge,
  type ChallengeId,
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

export function isExperience(entry: CheckIn | undefined): entry is Experience {
  return entry?.status === 'completed' || entry?.status === 'attempted';
}

function setCheckIn(progress: Progress, entry: CheckIn): Progress {
  return {
    ...progress,
    checkIns: [...progress.checkIns.filter(({ day }) => day !== entry.day), entry],
  };
}

export function openStep(progress: Progress, day: string): Progress {
  if (checkInOn(progress, day) || !progress.preferences) return progress;
  const challengeId = suggestChallenge(progress.preferences);
  return challengeId ? setCheckIn(progress, { day, challengeId, status: 'opened' }) : progress;
}

export function alternateStep(progress: Progress, day: string) {
  const step = checkInOn(progress, day);
  if (step?.status !== 'opened' || !progress.preferences) return;
  return suggestChallenge(
    { ...progress.preferences, journey: challengeById(step.challengeId).journey },
    step.challengeId,
  );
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
