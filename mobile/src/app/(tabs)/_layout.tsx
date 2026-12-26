import { Tabs } from "expo-router";
import { Platform, Text, useWindowDimensions } from "react-native";
import { CalendarBlankIcon, PlaylistIcon, UsersIcon, UserCircleIcon } from "phosphor-react-native";

import TabIcon from "@/components/TabIcon";
import { breakpoint, fontWeight, size, typography, useTheme } from "@/theme";

export default function TabLayout() {
  const theme = useTheme();
  const { width } = useWindowDimensions();
  const isWide = Platform.OS === "web" && width >= breakpoint.md;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.brandText,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.colors.bgPage,
          borderColor: theme.colors.borderSubtle,
          width: isWide ? size.sidebar : undefined,
          minWidth: isWide ? size.sidebar : undefined,
        },
        tabBarLabel: ({ focused, color, children }) => (
          <Text style={[typography.caption, { color }, focused && { fontWeight: fontWeight.bold }]}>
            {children}
          </Text>
        ),
        tabBarPosition: isWide ? "left" : "bottom",
        tabBarActiveBackgroundColor: isWide ? theme.colors.bgSelected : undefined,
        tabBarLabelPosition: isWide ? "beside-icon" : "below-icon",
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
