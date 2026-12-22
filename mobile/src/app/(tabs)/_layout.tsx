import { Tabs } from "expo-router";
import { Text } from "react-native";
import { CalendarBlankIcon, PlaylistIcon, UsersIcon, UserCircleIcon } from "phosphor-react-native";

import TabIcon from "@/components/TabIcon";
import { typography, fontWeight, useTheme } from "@/theme";

export default function TabLayout() {
  const theme = useTheme();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.brandText,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.colors.bgPage,
          borderTopColor: theme.colors.borderSubtle,
        },
        tabBarLabel: ({ focused, color, children }) => (
          <Text style={[typography.caption, { color }, focused && { fontWeight: fontWeight.bold }]}>
            {children}
          </Text>
        ),
      }}
    >
      <Tabs.Screen
        name="events"
        options={{
          title: "Events",
          tabBarIcon: ({ focused }) => <TabIcon icon={CalendarBlankIcon} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="playlists"
        options={{
          title: "Playlists",
          tabBarIcon: ({ focused }) => <TabIcon icon={PlaylistIcon} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="friends"
        options={{
          title: "Friends",
          tabBarIcon: ({ focused }) => <TabIcon icon={UsersIcon} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ focused }) => <TabIcon icon={UserCircleIcon} focused={focused} />,
        }}
      />
    </Tabs>
  );
}
