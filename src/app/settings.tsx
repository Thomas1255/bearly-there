import Constants from 'expo-constants';

import { Screen } from '../components/Screen';

export default function SettingsScreen() {
  const version = Constants.expoConfig?.version;

  return (
    <Screen
      title="Development preview"
      description={version ? 'Bearly There ' + version : 'Bearly There'}
    />
  );
}
