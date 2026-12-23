import { Text } from "react-native";

import Screen from "@/components/Screen";
import { useTheme } from "@/theme";

export default function SettingsScreen() {
  const theme = useTheme();
  return (
    <Screen>
      <Text style={{ color: theme.colors.textPrimary }}>Settings</Text>
    </Screen>
  );
}
