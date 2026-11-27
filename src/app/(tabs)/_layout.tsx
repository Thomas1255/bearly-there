import { Tabs } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { ActionLink } from '../../components/ActionLink';
import { colors, controls, spacing, typography } from '../../theme/window-seat';

type TabLabelProps = {
  children: string;
  focused: boolean;
};

function TabLabel({ children, focused }: TabLabelProps) {
  return (
    <Text style={[styles.tabLabel, focused ? styles.activeLabel : null]}>
      {children}
    </Text>
  );
}

function SettingsLink() {
  return <ActionLink href="/settings" label="Settings" variant="quiet" />;
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: styles.header,
        headerTintColor: colors.ink,
        headerShadowVisible: false,
        tabBarStyle: styles.tabBar,
        tabBarItemStyle: styles.tabItem,
        tabBarIcon: () => null,
        tabBarIconStyle: styles.hiddenIcon,
        tabBarLabel: TabLabel,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Today',
          tabBarAccessibilityLabel: 'Today',
          headerRight: SettingsLink,
          headerRightContainerStyle: styles.headerRight,
        }}
      />
      <Tabs.Screen
        name="journeys"
        options={{ title: 'Journeys', tabBarAccessibilityLabel: 'Journeys' }}
      />
      <Tabs.Screen
        name="honeycomb"
        options={{ title: 'Honeycomb', tabBarAccessibilityLabel: 'Honeycomb' }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.canvas,
  },
  headerRight: {
    paddingEnd: spacing.small,
  },
  tabBar: {
    backgroundColor: colors.canvas,
    borderTopColor: colors.divider,
  },
  tabItem: {
    minHeight: controls.minTarget,
    justifyContent: 'center',
  },
  hiddenIcon: {
    display: 'none',
  },
  tabLabel: {
    ...typography.label,
    color: colors.secondaryText,
    textAlign: 'center',
  },
  activeLabel: {
    color: colors.action,
    fontWeight: '700',
  },
});
