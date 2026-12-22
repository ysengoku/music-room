import type { Icon } from "phosphor-react-native";

import { iconSize, useTheme } from "@/theme";

export default function TabIcon({
  focused,
  icon: IconComponent,
}: {
  focused: boolean;
  icon: Icon;
}) {
  const theme = useTheme();
  return (
    <IconComponent
      size={iconSize.sm}
      color={focused ? theme.colors.brandText : theme.colors.textSecondary}
      weight={focused ? "fill" : "regular"}
    />
  );
}
