import { Pressable, StyleSheet } from "react-native";
import { useState } from "react";
import type { Icon } from "phosphor-react-native";

import { iconSize, opacity, radius, size, useTheme } from "@/theme";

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
  const [focused, setFocused] = useState(false);

  return (
    <Pressable
      style={({ pressed }) => [
        styles.iconButtonContainer,
        pressed && { opacity: opacity.pressed },
        disabled && { opacity: opacity.disabled },
        focused && [styles.iconButtonFocused, { outlineColor: theme.colors.focusRing }],
      ]}
      aria-label={label}
      role="button"
      disabled={disabled}
      onPress={onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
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
  },
  iconButtonFocused: {
    outlineWidth: 2,
    outlineStyle: "solid",
    outlineOffset: 2,
  },
});
