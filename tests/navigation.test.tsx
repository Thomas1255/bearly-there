import AsyncStorage from '@react-native-async-storage/async-storage';
import { fireEvent } from '@testing-library/react-native';
import { renderRouter, screen, testRouter } from 'expo-router/testing-library';

import { initialPace } from '../src/features/prototype/fixtures';
import { checkInOn, decodeProgress, localDay } from '../src/features/prototype/progress';
import { progressStorageKey } from '../src/features/prototype/PrototypeProvider';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
jest.setTimeout(20_000);

beforeEach(async () => {
  await AsyncStorage.clear();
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

    expect(await screen.findByRole('header', { name: 'Good to see you.' })).toBeVisible();
    expect(screen.getByTestId('window-seat-frame')).toHaveStyle({ width: '100%', aspectRatio: 16 / 9 });
    expect(screen.getByLabelText('A blue bear wearing a rust scarf sits beside a rainy window.')).toHaveStyle({
      position: 'absolute',
      width: '100%',
      height: '100%',
    });

    await fireEvent.press(screen.getByLabelText('Journeys'));

    expect(screen).toHavePathname('/journeys');
    for (const name of ['Connect', 'Grow', 'Explore']) {
      expect(screen.getByRole('radio', { name })).toBeVisible();
    }

    await fireEvent.press(screen.getByLabelText('Honeycomb'));

    expect(screen).toHavePathname('/honeycomb');
    expect(screen.getByRole('header', { name: 'Your honeycomb' })).toBeVisible();

    await fireEvent.press(screen.getByLabelText('Today'));

    expect(screen).toHavePathname('/');
  });

  it('returns to Today after opening Settings', async () => {
    await saveStartingPreferences();
    await renderRouter('./src/app');

    await fireEvent.press(await screen.findByRole('link', { name: 'Settings' }));

    expect(screen).toHavePathname('/settings');
    expect(screen.getByRole('header', { name: 'Challenge preferences' })).toBeVisible();

    await fireEvent.press(screen.getByRole('radio', { name: 'Try a small stretch' }));
    await fireEvent.press(screen.getByRole('radio', { name: 'Up to 15 minutes' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Save preferences' }));
    await testRouter.back();

    expect(screen).toHavePathname('/');
    expect(screen.getByRole('header', { name: 'Good to see you.' })).toBeVisible();
    expect(screen.getByRole('header', { name: 'Make time for a short catch-up' })).toBeVisible();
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
    expect(await screen.findByRole('header', { name: 'Choose a journey' })).toBeVisible();
    await fireEvent.press(screen.getByRole('radio', { name: 'Connect' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Continue' }));
    expect(screen.getByRole('radio', { name: 'Up to 5 minutes', checked: true })).toBeVisible();
    await fireEvent.press(screen.getByRole('button', { name: 'See my first challenge' }));
    await fireEvent.press(await screen.findByRole('button', { name: 'View challenge' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Make it smaller' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Use this step' }));
    expect(await screen.findByRole('header', { name: 'Practice the question on your own' })).toBeVisible();
    await firstVisit.unmount();

    await renderRouter('./src/app');
    await fireEvent.press(await screen.findByRole('button', { name: 'Return to your step' }));
    expect(screen.getByRole('header', { name: 'Practice the question on your own' })).toBeVisible();
    await fireEvent.press(screen.getByRole('button', { name: 'I did it' }));
    expect(await screen.findByText('1 honey earned · A memory added')).toBeVisible();
    await fireEvent.press(screen.getByRole('button', { name: 'Add a reflection' }));
    await fireEvent.press(screen.getByRole('radio', { name: 'Easier than expected' }));
    await fireEvent.press(screen.getByRole('link', { name: 'View my honeycomb' }));
    await fireEvent.press(await screen.findByRole('link', { name: 'Open memory for Practice the question on your own' }));

    expect(screen.getByText('Completed')).toBeVisible();
    expect(screen.getByText('Easier than expected')).toBeVisible();
    await testRouter.back();
    expect(screen).toHavePathname('/honeycomb');
    expect(screen.getByRole('tab', { name: 'Comb', selected: true })).toBeVisible();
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
});
