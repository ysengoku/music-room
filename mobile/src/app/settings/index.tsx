import { Text } from "react-native";

import { NavBar, Screen } from "@/components";
import { useTheme } from "@/theme";

export default function SettingsScreen() {
  const theme = useTheme();
  return (
    <Screen scroll header={<NavBar title="Settings" />}>
      {/* TODO: Settings groups (Email, Password, Google account, Profile) */}
      <Text style={{ color: theme.colors.textPrimary }}>Settings</Text>
    </Screen>
  );
}
