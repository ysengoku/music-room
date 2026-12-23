import { Pressable, StyleSheet } from "react-native";
import type { Icon } from "phosphor-react-native";

import { iconSize, radius, size, useTheme } from "@/theme";

export default function IconButton({
  icon: IconComponent,
  label,
  onPress,
}: {
  icon: Icon;
  label: string;
  onPress: () => void;
}) {
  const theme = useTheme();
  return (
    <Pressable
      style={styles.iconButtonContainer}
      aria-label={label}
      onPress={onPress}
      role="button"
    >
      <IconComponent size={iconSize.md} color={theme.colors.textPrimary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  iconButtonContainer: {
    width: size.hit,
    height: size.hit,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
  },
});
