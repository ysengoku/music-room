import {
  Pressable,
  StyleSheet,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { opacity, useTheme } from "@/theme";
import { usePressableState } from "@/hooks/usePressableState";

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
  const theme = useTheme();
  const { focused, hovered, handlers } = usePressableState();
  const pressedStyle =
    pressedEffect === "opacity"
      ? { opacity: opacity.pressed }
      : { backgroundColor: theme.colors.bgSubtle };
  const hoverStyle =
    hoveredEffect === "opacity"
      ? { opacity: opacity.hovered }
      : { backgroundColor: theme.colors.bgSubtle };

  return (
    <Pressable
      role="button"
      style={({ pressed }) => [
        styles.pressable,
        style,
        hovered && !disabled && hoverStyle,
        pressed && pressedStyle,
        focused && [styles.pressableFocused, { outlineColor: theme.colors.focusRing }],
        disabled && styles.pressableDisabled,
      ]}
      disabled={disabled}
      {...handlers}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  pressable: {
    cursor: "pointer",
  },
  pressableFocused: {
    outlineWidth: 2,
    outlineStyle: "solid",
    outlineOffset: 2,
  },
  pressableDisabled: {
    cursor: "auto",
  },
});
