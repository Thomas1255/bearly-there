import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { ActionButton } from '../components/ActionLink';
import { HoneyTypeface, Screen } from '../components/Screen';
import { PrototypeProvider, usePrototype } from '../features/prototype/PrototypeProvider';
import { ResetProgress } from '../features/prototype/ResetProgress';
import { colors } from '../theme/honey';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  return (
    <HoneyTypeface>
      <PrototypeProvider>
        <StatusBar style="dark" />
        <RootNavigator />
      </PrototypeProvider>
    </HoneyTypeface>
  );
}

function RootNavigator() {
  const { progress, loadError, retryLoad, saving } = usePrototype();
  if (!progress) {
    return loadError ? (
      <Screen standalone title="We couldn’t open your saved progress"
        description={loadError === 'invalid'
          ? 'Your save is still on this device, but this version couldn’t read it. You can retry or choose to start over.'
          : 'Device storage is unavailable right now. Try opening your save again.'}>
        <ActionButton label="Try again" disabled={saving} onPress={retryLoad} />
        {loadError === 'invalid' ? <ResetProgress /> : null}
      </Screen>
    ) : <Screen standalone title="Opening Bearly There" />;
  }

  const onboarded = progress.preferences !== null;
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.canvas },
        headerTintColor: colors.ink,
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.canvas },
      }}>
      <Stack.Protected guard={!onboarded}>
        <Stack.Screen name="welcome" options={{ headerShown: false }} />
      </Stack.Protected>
      <Stack.Protected guard={onboarded}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="settings" options={{ title: 'Settings' }} />
        <Stack.Screen name="journey/[id]" options={{ title: 'Journeys' }} />
        <Stack.Screen name="challenge/[day]" options={{ title: 'Your step' }} />
        <Stack.Screen name="memory/[day]" options={{ title: 'Your experience' }} />
      </Stack.Protected>
    </Stack>
  );
}
