import { Tabs } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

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
          headerTitleAlign: 'left',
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
  tabBar: {
    backgroundColor: colors.paper,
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
    paddingHorizontal: spacing.small,
    paddingVertical: spacing.tight,
    borderRadius: controls.radius,
    overflow: 'hidden',
  },
  activeLabel: {
    color: colors.action,
    backgroundColor: colors.plumWash,
    fontWeight: '700',
  },
});
