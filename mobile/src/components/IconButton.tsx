import { Pressable, StyleSheet } from "react-native";
import type { Icon } from "phosphor-react-native";

import { iconSize, opacity, radius, size, useTheme } from "@/theme";
import { usePressableState } from "@/hooks/usePressableState";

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
  const { focused, hovered, handlers } = usePressableState();

  return (
    <Pressable
      style={({ pressed }) => [
        styles.iconButtonContainer,
        pressed && { opacity: opacity.pressed },
        disabled && styles.iconButtonDisabled,
        focused && [styles.iconButtonFocused, { outlineColor: theme.colors.focusRing }],
        hovered && !disabled && { backgroundColor: theme.colors.bgSubtle },
      ]}
      aria-label={label}
      role="button"
      disabled={disabled}
      onPress={onPress}
      {...handlers}
    >
      <IconComponent
        size={variant === "row" ? iconSize.xs : iconSize.md}
        color={variant === "row" ? theme.colors.textSecondary : theme.colors.textPrimary}
      />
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
    cursor: "pointer",
  },
  iconButtonFocused: {
    outlineWidth: 2,
    outlineStyle: "solid",
    outlineOffset: 2,
  },
  iconButtonDisabled: {
    opacity: opacity.disabled,
    cursor: "auto",
  },
});
