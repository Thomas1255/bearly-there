import { fireEvent } from '@testing-library/react-native';
import { renderRouter, screen, testRouter } from 'expo-router/testing-library';

describe('app navigation', () => {
  it('opens the main tabs from Today', async () => {
    await renderRouter('./src/app');

    expect(screen.getByRole('header', { name: 'Bearly There' })).toBeVisible();

    await fireEvent.press(screen.getByRole('link', { name: 'Explore the journeys' }));

    expect(screen).toHavePathname('/journeys');
    for (const name of ['Connect', 'Grow', 'Explore']) {
      expect(screen.getByRole('header', { name })).toBeVisible();
    }

    await fireEvent.press(screen.getByLabelText('Honeycomb'));

    expect(screen).toHavePathname('/honeycomb');
    expect(screen.getByRole('header', { name: 'Your honeycomb' })).toBeVisible();

    await fireEvent.press(screen.getByLabelText('Today'));

    expect(screen).toHavePathname('/');
  });

  it('returns to Today after opening Settings', async () => {
    await renderRouter('./src/app');

    await fireEvent.press(screen.getByRole('link', { name: 'Settings' }));

    expect(screen).toHavePathname('/settings');
    expect(screen.getByRole('header', { name: 'Development preview' })).toBeVisible();

    await testRouter.back();

    expect(screen).toHavePathname('/');
    expect(screen.getByRole('header', { name: 'Bearly There' })).toBeVisible();
  });

  it('keeps Today available behind a direct Settings link', async () => {
    await renderRouter('./src/app', { initialUrl: '/settings' });

    expect(screen).toHavePathname('/settings');

    await testRouter.back();

    expect(screen).toHavePathname('/');
  });
});
