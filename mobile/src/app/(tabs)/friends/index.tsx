import { Text } from "react-native";

import Screen from "@/components/Screen";
import { useTheme } from "@/theme";

export default function FriendsScreen() {
  const theme = useTheme();
  return (
    <Screen glow>
      <Text style={{ color: theme.colors.textPrimary }}>Friends</Text>
    </Screen>
  );
}
