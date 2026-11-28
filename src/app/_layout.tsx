import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { ActionButton } from '../components/ActionLink';
import { HoneyTypeface, Screen } from '../components/Screen';
import { PrototypeProvider, usePrototype } from '../features/prototype/PrototypeProvider';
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
  const { progress, loadFailed, retryLoad } = usePrototype();
  if (!progress) {
    return loadFailed ? (
      <Screen standalone title="We couldn’t open your saved progress">
        <ActionButton label="Try again" onPress={retryLoad} />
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
