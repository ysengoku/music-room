import { StyleSheet } from "react-native";
import type { Icon } from "phosphor-react-native";

import { iconSize, opacity, radius, size, useTheme } from "@/theme";
import PressableBase from "../primitives/PressableBase";

export default function IconButton({
  icon: IconComponent,
  label,
  onPress,
  variant,
  disabled,
}: {
  icon: Icon;
  label: string;
  onPress: () => void;
  variant?: "header" | "row";
  disabled?: boolean;
}) {
  const theme = useTheme();

  return (
    <PressableBase
      style={[styles.iconButtonContainer, disabled && styles.iconButtonDisabled]}
      onPress={onPress}
      disabled={disabled}
      aria-label={label}
    >
      <IconComponent
        size={variant === "row" ? iconSize.xs : iconSize.md}
        color={variant === "row" ? theme.colors.textSecondary : theme.colors.textPrimary}
      />
    </PressableBase>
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
  iconButtonDisabled: {
    opacity: opacity.disabled,
  },
});
