import { Text } from "react-native";

import Screen from "@/components/Screen";
import { useTheme } from "@/theme";

export default function EventsScreen() {
  const theme = useTheme();
  return (
    <Screen glow>
      <Text style={{ color: theme.colors.textPrimary }}>Events</Text>
    </Screen>
  );
}
