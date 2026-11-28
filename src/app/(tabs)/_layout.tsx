import { Tabs } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppIcon, type IconName } from '../../components/AppIcon';
import { colors, controls, spacing } from '../../theme/honey';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarStyle: styles.tabBar,
      tabBarItemStyle: styles.tabItem,
      tabBarLabelStyle: styles.label,
      tabBarActiveTintColor: colors.ink,
      tabBarInactiveTintColor: colors.secondaryText,
    }}>
      <Tabs.Screen name="index" options={{ title: 'Today', tabBarAccessibilityLabel: 'Today',
        tabBarIcon: ({ focused }) => <TabIcon name="home" focused={focused} /> }} />
      <Tabs.Screen name="journeys" options={{ title: 'Journeys', tabBarAccessibilityLabel: 'Journeys',
        tabBarIcon: ({ focused }) => <TabIcon name="route" focused={focused} /> }} />
      <Tabs.Screen name="honeycomb" options={{ title: 'Hive', tabBarAccessibilityLabel: 'Hive',
        tabBarIcon: ({ focused }) => <TabIcon name="hive" focused={focused} /> }} />
      <Tabs.Screen name="you" options={{ title: 'You', tabBarAccessibilityLabel: 'You',
        tabBarIcon: ({ focused }) => <TabIcon name="person" focused={focused} /> }} />
    </Tabs>
  );
}

function TabIcon({ name, focused }: { name: IconName; focused: boolean }) {
  return (
    <View style={[styles.icon, focused ? styles.focusedIcon : null]}>
      <AppIcon name={name} color={focused ? colors.ink : colors.secondaryText} size={21} />
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: { backgroundColor: colors.paper, borderTopColor: colors.divider },
  tabItem: { minHeight: controls.minTarget },
  icon: { paddingHorizontal: spacing.control, paddingVertical: spacing.tight, borderRadius: 16 },
  focusedIcon: { backgroundColor: colors.honeyWash },
  label: { fontSize: 12, fontWeight: '700' },
});
