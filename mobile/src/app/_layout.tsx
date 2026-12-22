import { IconContext } from "phosphor-react-native";
import { Stack } from "expo-router";

import { useTheme } from "@/theme";

export default function RootLayout() {
  const theme = useTheme();
  return (
    <IconContext.Provider value={{ weight: "regular", size: 24, color: theme.colors.textPrimary }}>
      <Stack screenOptions={{ headerShown: false }} />
    </IconContext.Provider>
  );
}
