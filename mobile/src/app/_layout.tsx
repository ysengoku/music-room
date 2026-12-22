import { IconContext } from "phosphor-react-native";
import { Stack } from "expo-router";

import { iconSize, useTheme } from "@/theme";

export default function RootLayout() {
  const theme = useTheme();
  return (
    <IconContext.Provider
      value={{ weight: "regular", size: iconSize.md, color: theme.colors.textPrimary }}
    >
      <Stack screenOptions={{ headerShown: false }} />
    </IconContext.Provider>
  );
}
