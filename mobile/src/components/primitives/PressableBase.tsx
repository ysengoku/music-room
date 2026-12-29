import {
  Pressable,
  StyleSheet,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { opacity, type Theme } from "@/theme";
import { usePressableState, useThemedStyles } from "@/hooks";

export default function PressableBase({
  style,
  disabled,
  pressedEffect = "opacity",
  hoveredEffect = "fill",
  ...rest
}: Omit<PressableProps, "style"> & {
  style?: StyleProp<ViewStyle>;
  pressedEffect?: "opacity" | "fill";
  hoveredEffect?: "opacity" | "fill";
}) {
  const styles = useThemedStyles(createStyles);
  const { focused, hovered, handlers } = usePressableState();
  const pressedStyle = pressedEffect === "opacity" ? styles.pressedOpacity : styles.fill;
  const hoveredStyle = hoveredEffect === "opacity" ? styles.hoveredOpacity : styles.fill;

  return (
    <Pressable
      role="button"
      style={({ pressed }) => [
        styles.pressable,
        style,
        hovered && !disabled && hoveredStyle,
        pressed && pressedStyle,
        focused && styles.pressableFocused,
        disabled && styles.pressableDisabled,
      ]}
      disabled={disabled}
      {...handlers}
      {...rest}
    />
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    pressable: {
      cursor: "pointer",
    },
    pressableFocused: {
      outlineWidth: 2,
      outlineStyle: "solid",
      outlineOffset: 2,
      outlineColor: theme.colors.focusRing,
    },
    pressableDisabled: {
      cursor: "auto",
    },
    pressedOpacity: {
      opacity: opacity.pressed,
    },
    hoveredOpacity: {
      opacity: opacity.hovered,
    },
    fill: {
      backgroundColor: theme.colors.bgSubtle,
    },
  });
