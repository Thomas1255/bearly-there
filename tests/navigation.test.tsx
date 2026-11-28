import AsyncStorage from '@react-native-async-storage/async-storage';
import { act, fireEvent } from '@testing-library/react-native';
import { renderRouter, screen, testRouter } from 'expo-router/testing-library';
import { Alert } from 'react-native';

import { initialPace } from '../src/features/prototype/fixtures';
import { checkInOn, decodeProgress, formattedDay, localDay, type CheckIn } from '../src/features/prototype/progress';
import { progressStorageKey } from '../src/features/prototype/PrototypeProvider';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
const reanimated = jest.requireMock<typeof import('react-native-reanimated')>('react-native-reanimated');
const useReducedMotion = jest.spyOn(reanimated, 'useReducedMotion');
const withSequence = jest.spyOn(reanimated, 'withSequence');
jest.setTimeout(20_000);

beforeEach(async () => {
  await AsyncStorage.clear();
  useReducedMotion.mockReturnValue(false);
  withSequence.mockClear();
});

async function saveStartingPreferences() {
  await AsyncStorage.setItem(progressStorageKey, JSON.stringify({
    preferences: { journey: 'connect', ...initialPace },
    checkIns: [],
  }));
}

describe('app navigation', () => {
  it('opens the main tabs from Today', async () => {
    await saveStartingPreferences();
    await renderRouter('./src/app');

    expect(await screen.findByRole('header', { name: 'Bearly There' })).toBeVisible();
    expect(screen.getByTestId('hive-clearing-frame')).toHaveStyle({ width: '100%', aspectRatio: 2 });
    expect(screen.getByLabelText('A smiling bear in a yellow scarf waves beside a woodland hive.')).toHaveStyle({
      position: 'absolute',
      width: '100%',
      height: '100%',
    });

    await fireEvent.press(screen.getByLabelText('Journeys'));

    expect(screen).toHavePathname('/journeys');
    for (const name of ['Connect', 'Grow', 'Explore']) {
      expect(screen.getByRole('radio', { name })).toBeVisible();
    }

    await fireEvent.press(screen.getByRole('link', { name: 'View Connect Journey' }));
    expect(screen).toHavePathname('/journey/connect');
    expect(screen.getByRole('header', { name: 'Connect Journey' })).toBeVisible();
    expect(screen.getByText('Step 1 · Today’s step')).toBeVisible();
    expect(screen.getByText('Step 7')).toBeVisible();
    await testRouter.back();

    await fireEvent.press(screen.getByLabelText('Hive'));

    expect(screen).toHavePathname('/honeycomb');
    expect(screen.getByRole('header', { name: 'Your Hive' })).toBeVisible();

    await fireEvent.press(screen.getByLabelText('Today'));

    expect(screen).toHavePathname('/');
  });

  it('changes the pace on You and returns to Today', async () => {
    const now = new Date();
    await AsyncStorage.setItem(progressStorageKey, JSON.stringify({
      preferences: { journey: 'connect', ...initialPace },
      checkIns: ['ask-a-question', 'send-a-note', 'thank-someone'].map((challengeId, index) => ({
        day: localDay(new Date(now.getFullYear(), now.getMonth(), now.getDate() - index - 1)),
        status: 'completed',
        challengeId,
      })),
    }));
    await renderRouter('./src/app');

    expect(await screen.findByRole('header', { name: 'Think of one follow-up' })).toBeVisible();
    await fireEvent.press(screen.getByLabelText('You'));

    expect(screen).toHavePathname('/you');
    expect(screen.getByRole('header', { name: 'Challenge preferences' })).toBeVisible();

    await fireEvent.press(screen.getByRole('radio', { name: 'Big Steps' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Save preferences' }));
    await fireEvent.press(screen.getByLabelText('Today'));

    expect(screen).toHavePathname('/');
    expect(screen.getByRole('header', { name: 'Bearly There' })).toBeVisible();
    expect(screen.getByRole('header', { name: 'Ask a follow-up question' })).toBeVisible();
  });

  it('keeps Today available behind a direct Settings link', async () => {
    await saveStartingPreferences();
    await renderRouter('./src/app', { initialUrl: '/settings' });

    expect(await screen.findByRole('header', { name: 'Challenge preferences' })).toBeVisible();
    expect(screen).toHavePathname('/settings');

    await testRouter.back();

    expect(screen).toHavePathname('/');
  });
});

describe('the local challenge loop', () => {
  it('keeps an easier step across restarts and opens its first honeycomb memory', async () => {
    const firstVisit = await renderRouter('./src/app');
    await fireEvent.press(await screen.findByRole('button', { name: 'Get Started' }));
    expect(screen.getByRole('header', { name: 'What do you want to focus on first?' })).toBeVisible();
    await fireEvent.press(screen.getByRole('radio', { name: 'Connect' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Continue' }));
    expect(screen.getByRole('radio', { name: 'Tiny Steps', checked: true })).toBeVisible();
    await fireEvent.press(screen.getByRole('button', { name: 'See my first challenge' }));
    await fireEvent.press(await screen.findByRole('button', { name: 'Make It Easier' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Use this step' }));
    expect(await screen.findByRole('header', { name: 'Practice the question on your own' })).toBeVisible();
    await firstVisit.unmount();

    await renderRouter('./src/app');
    await fireEvent.press(await screen.findByRole('button', { name: 'Return to your step' }));
    expect(screen.getByRole('header', { name: 'Practice the question on your own' })).toBeVisible();
    await fireEvent.press(screen.getByRole('button', { name: 'I Did It!' }));
    expect(await screen.findByText('1 honey earned · A memory added')).toBeVisible();
    expect(withSequence).toHaveBeenCalledTimes(1);
    await fireEvent.press(screen.getByRole('button', { name: 'Add a reflection' }));
    await fireEvent.press(screen.getByRole('radio', { name: 'Easier than expected' }));
    expect(withSequence).toHaveBeenCalledTimes(1);
    await fireEvent.press(screen.getByRole('link', { name: 'View my honeycomb' }));
    await fireEvent.press(await screen.findByRole('link', { name: /^Open memory for Practice the question on your own,/ }));

    expect(screen.getByText('Completed')).toBeVisible();
    expect(screen.getByText('Easier than expected')).toBeVisible();
    await testRouter.back();
    expect(screen).toHavePathname('/honeycomb');
    expect(screen.getByRole('tab', { name: 'Comb', selected: true })).toBeVisible();
    expect(screen.getByText('1 of 7 steps in Connect completed')).toBeVisible();
    await fireEvent.press(screen.getByRole('link', { name: 'View journey' }));
    expect(screen.getByText('Step 1 · Completed')).toBeVisible();
    await testRouter.back();
    await fireEvent.press(screen.getByLabelText('Today'));
    expect(screen.getByRole('header', { name: 'Practice the question on your own' })).toBeVisible();
    await fireEvent.press(screen.getByRole('link', { name: 'View memory' }));
    expect(screen.getByText('Easier than expected')).toBeVisible();
  });

  it('keeps a step open after a failed save and records an attempt in the list on retry', async () => {
    await saveStartingPreferences();
    await renderRouter('./src/app');
    await fireEvent.press(await screen.findByRole('button', { name: 'View challenge' }));
    jest.mocked(AsyncStorage.setItem).mockRejectedValueOnce(new Error('Storage temporarily unavailable'));
    await fireEvent.press(screen.getByRole('button', { name: 'I tried' }));

    expect(await screen.findByRole('alert')).toBeVisible();
    const saved = decodeProgress(await AsyncStorage.getItem(progressStorageKey));
    expect(checkInOn(saved, localDay(new Date()))?.status).toBe('opened');

    await fireEvent.press(screen.getByRole('button', { name: 'I tried' }));
    expect(await screen.findByText('1 honey earned')).toBeVisible();
    await fireEvent.press(screen.getByRole('link', { name: 'View activity' }));
    expect(await screen.findByText(/Attempted/)).toBeVisible();
    expect(screen.getByRole('tab', { name: 'List', selected: true })).toBeVisible();
    await fireEvent.press(screen.getByRole('tab', { name: 'Comb' }));
    expect(await screen.findByText('Your first memory will appear here when you complete a step.')).toBeVisible();
    expect(screen.getByRole('tab', { name: 'Comb', selected: true })).toBeVisible();
    await fireEvent.press(screen.getByRole('tab', { name: 'List' }));
    expect(await screen.findByText(/Attempted/)).toBeVisible();
  });

  it('can cancel or confirm a swap and skip the day', async () => {
    await saveStartingPreferences();
    await renderRouter('./src/app');
    await fireEvent.press(await screen.findByRole('button', { name: 'View challenge' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Try something else' }));
    expect(screen.getByRole('header', { name: 'Send a short hello' })).toBeVisible();
    await fireEvent.press(screen.getByRole('button', { name: 'Keep my current step' }));
    expect(screen.getByRole('header', { name: 'Ask one small question' })).toBeVisible();
    await fireEvent.press(screen.getByRole('button', { name: 'Try something else' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Use this step' }));
    expect(await screen.findByRole('header', { name: 'Send a short hello' })).toBeVisible();
    await fireEvent.press(screen.getByRole('button', { name: 'Skip today' }));

    expect(await screen.findByText('All good. Take the day at your pace.')).toBeVisible();
    expect(screen).toHavePathname('/');
  });

  it('records only one completion from the Today shortcut and fills a hive cell', async () => {
    await saveStartingPreferences();
    const session = await renderRouter('./src/app');
    await fireEvent.press(await screen.findByRole('button', { name: 'I Did It!' }));
    expect(await screen.findByText('1 honey earned · A memory added')).toBeVisible();
    expect(withSequence).toHaveBeenCalledTimes(1);
    await session.unmount();

    await renderRouter('./src/app');
    expect(await screen.findByText('1 honey')).toBeVisible();
    expect(screen.queryByRole('button', { name: 'I Did It!' })).toBeNull();
    expect(withSequence).toHaveBeenCalledTimes(1);
    await fireEvent.press(screen.getByLabelText('Hive'));
    expect(screen.getByText('1 of 7 steps in Connect completed')).toBeVisible();
    await fireEvent.press(screen.getByRole('link', { name: /^Open honeycomb for Ask one small question,/ }));
    expect(screen.getByText('Completed')).toBeVisible();
  });

  it('welcomes someone returning and records a completion with Reduce Motion on', async () => {
    useReducedMotion.mockReturnValue(true);
    const now = new Date();
    await AsyncStorage.setItem(progressStorageKey, JSON.stringify({
      preferences: { journey: 'connect', ...initialPace },
      checkIns: [{
        day: localDay(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 2)),
        challengeId: 'ask-a-question',
        status: 'completed',
      }],
    }));
    await renderRouter('./src/app');
    expect(await screen.findByText('Good to see you again.')).toBeVisible();
    await fireEvent.press(await screen.findByRole('button', { name: 'I Did It!' }));
    expect(await screen.findByText('1 honey earned · A memory added')).toBeVisible();
    expect(withSequence).not.toHaveBeenCalled();
  });
});

it('browses older Hive cells and filters saved attempts without changing the honey balance', async () => {
  const checkIns: CheckIn[] = Array.from({ length: 8 }, (_, index) => ({
    day: '2026-11-0' + (index + 1),
    challengeId: 'ask-a-question',
    status: 'completed',
    reflection: index === 0 ? 'A little harder' : undefined,
  }));
  checkIns.push(
    { day: '2026-11-09', challengeId: 'find-a-home', status: 'completed' },
    { day: '2026-11-10', challengeId: 'one-detail', status: 'attempted' },
    { day: '2026-11-11', challengeId: 'look-closely', status: 'skipped' },
  );
  await AsyncStorage.setItem(progressStorageKey, JSON.stringify({
    preferences: { journey: 'connect', ...initialPace }, checkIns,
  }));
  await renderRouter('./src/app', { initialUrl: '/challenge/2026-11-01' });
  await fireEvent.press(await screen.findByRole('link', { name: 'View my honeycomb' }));
  expect(withSequence).not.toHaveBeenCalled();
  expect(await screen.findByText('10 honey')).toBeVisible();
  expect(screen.getByText('Showing 8–9 of 9 memories')).toBeVisible();
  await fireEvent.press(screen.getByRole('button', { name: 'Newer' }));
  expect(screen.getByText('Showing 1–7 of 9 memories')).toBeVisible();
  await fireEvent.press(screen.getByRole('button', { name: 'Older' }));
  expect(screen.getByText('Showing 8–9 of 9 memories')).toBeVisible();
  expect(screen.getByRole('button', { name: 'Older' })).toBeDisabled();
  await fireEvent.press(screen.getByRole('link', {
    name: 'Open honeycomb for Ask one small question, ' + formattedDay('2026-11-01'),
  }));
  expect(screen).toHavePathname('/memory/2026-11-01');
  expect(screen.getByText('A little harder')).toBeVisible();
  await testRouter.back();
  expect(screen.getByText('Showing 8–9 of 9 memories')).toBeVisible();

  await fireEvent.press(screen.getByRole('radio', { name: 'Explore' }));
  expect(screen.getByText('Your Explore memories will appear here.')).toBeVisible();
  await fireEvent.press(screen.getByRole('tab', { name: 'List' }));
  expect(screen.getByRole('radio', { name: 'Explore', checked: true })).toBeVisible();
  expect(screen.getByText('10 honey')).toBeVisible();
  await fireEvent.press(screen.getByRole('link', { name: /^Open attempt for Notice one small detail,/ }));
  expect(screen).toHavePathname('/memory/2026-11-10');
  expect(screen.getByText('Attempted')).toBeVisible();
});

describe('local save recovery', () => {
  const savedProgress = JSON.stringify({
    preferences: { journey: 'connect', comfort: 'gentle', minutes: 15 },
    checkIns: [{
      day: '2026-11-01', challengeId: 'practice-the-question', status: 'completed', reflection: 'A little harder',
    }],
  });
  let confirmAlert: jest.SpiedFunction<typeof Alert.alert>;

  beforeEach(() => {
    confirmAlert = jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
  });

  afterEach(() => confirmAlert.mockRestore());

  async function chooseResetOption(label: 'Keep progress' | 'Erase progress') {
    await fireEvent.press(screen.getByRole('button', { name: 'Reset progress' }));
    const [title, message, buttons] = confirmAlert.mock.lastCall ?? [];
    expect(title).toBe('Erase your saved progress?');
    expect(message).toMatch(/permanently deletes/);
    const option = buttons?.find(({ text }) => text === label);
    expect(option).toBeDefined();
    await act(async () => { option?.onPress?.(); });
  }

  it('retries an unavailable save and opens a legacy memory without rewriting it', async () => {
    await AsyncStorage.setItem(progressStorageKey, savedProgress);
    jest.mocked(AsyncStorage.getItem).mockRejectedValueOnce(new Error('Storage temporarily unavailable'));
    await renderRouter('./src/app', { initialUrl: '/memory/2026-11-01' });
    expect(await screen.findByRole('header', { name: 'We couldn’t open your saved progress' })).toBeVisible();
    expect(screen.queryByRole('button', { name: 'Reset progress' })).toBeNull();
    await fireEvent.press(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByRole('header', { name: 'Practice the question on your own' })).toBeVisible();
    expect(screen.getByText('A little harder')).toBeVisible();
    expect(await AsyncStorage.getItem(progressStorageKey)).toBe(savedProgress);
  });

  it('keeps unreadable data through retry and cancel until reset is confirmed', async () => {
    const unreadable = '{ "checkIns":';
    await AsyncStorage.setItem(progressStorageKey, unreadable);
    await renderRouter('./src/app');
    await screen.findByRole('button', { name: 'Reset progress' });
    await fireEvent.press(screen.getByRole('button', { name: 'Try again' }));
    await screen.findByRole('button', { name: 'Reset progress' });
    await chooseResetOption('Keep progress');
    expect(await AsyncStorage.getItem(progressStorageKey)).toBe(unreadable);
    await chooseResetOption('Erase progress');
    expect(await screen.findByRole('button', { name: 'Get Started' })).toBeVisible();
    expect(await AsyncStorage.getItem(progressStorageKey)).toBeNull();
  });

  it('keeps valid progress after a failed reset and clears only Bearly There’s save on retry', async () => {
    await AsyncStorage.setItem(progressStorageKey, savedProgress);
    await AsyncStorage.setItem('unrelated-key', 'keep');
    const session = await renderRouter('./src/app', { initialUrl: '/you' });
    await screen.findByRole('header', { name: 'On this device' });

    jest.mocked(AsyncStorage.removeItem).mockRejectedValueOnce(new Error('Storage temporarily unavailable'));
    await chooseResetOption('Erase progress');
    expect(await screen.findByRole('alert')).toHaveTextContent('Progress couldn’t be erased. Try again.');
    expect(await AsyncStorage.getItem(progressStorageKey)).toBe(savedProgress);
    expect(screen).toHavePathname('/you');

    await chooseResetOption('Erase progress');
    expect(await screen.findByRole('button', { name: 'Get Started' })).toBeVisible();
    expect(await AsyncStorage.getItem(progressStorageKey)).toBeNull();
    expect(await AsyncStorage.getItem('unrelated-key')).toBe('keep');
    await session.unmount();

    await renderRouter('./src/app');
    expect(await screen.findByRole('button', { name: 'Get Started' })).toBeVisible();
  });
});
