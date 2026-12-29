import { StyleSheet, View } from "react-native";
import type { Icon } from "phosphor-react-native";

import { iconSize, radius, useTheme, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

export default function TabIcon({
  focused,
  icon: IconComponent,
  hasNew,
}: {
  focused: boolean;
  icon: Icon;
  hasNew?: boolean;
}) {
  const theme = useTheme();
  const styles = useThemedStyles(createStyles);
  return (
    <View>
      <IconComponent
        size={iconSize.sm}
        color={focused ? theme.colors.brandText : theme.colors.textSecondary}
        weight={focused ? "fill" : "regular"}
      />
      {hasNew && !focused && <View style={styles.iconBadge} aria-hidden />}
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    iconBadge: {
      position: "absolute",
      top: -2,
      right: -6,
      width: 14,
      height: 14,
      borderRadius: radius.pill,
      borderWidth: 2,
      backgroundColor: theme.colors.danger,
      borderColor: theme.colors.bgPage,
    },
  });
