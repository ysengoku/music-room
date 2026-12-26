import type { Icon } from "phosphor-react-native";
import { StyleSheet, Text, type ViewStyle } from "react-native";

import { fontWeight, gradient, iconSize, radius, size, space, typography, useTheme } from "@/theme";
import PressableBase from "../primitives/PressableBase";

type ButtonVariant = "primary" | "outline" | "text" | "destructive";
type ButtonSize = 48 | 44 | 40 | 36;

export default function Button({
  label,
  variant = "primary",
  size: buttonSize = 48,
  icon: IconComponent,
  onPress,
  disabled,
}: {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: Icon;
  onPress: () => void;
  disabled?: boolean;
}) {
  const theme = useTheme();
  const containerStyle: Record<ButtonVariant, ViewStyle> = {
    primary: { backgroundImage: gradient.action },
    outline: { borderWidth: 1.5, borderColor: theme.colors.borderControl },
    text: {},
    destructive: { borderWidth: 1.5, borderColor: theme.colors.dangerText },
  };
  const labelColor: Record<ButtonVariant, string> = {
    primary: theme.colors.textOnAction,
    outline: theme.colors.textPrimary,
    text: theme.colors.brandText,
    destructive: theme.colors.dangerText,
  };
  const color = disabled ? theme.colors.textSecondary : labelColor[variant];
  const hitSlop = Math.max(0, (size.hit - buttonSize) / 2);
  const hoveredEffect = variant === "primary" ? "opacity" : "fill";

  return (
    <PressableBase
      style={[
        styles.button,
        containerStyle[variant],
        { minHeight: buttonSize },
        disabled && {
          backgroundImage: "none",
          backgroundColor: theme.colors.bgSubtle,
          borderWidth: 0,
        },
      ]}
      hitSlop={hitSlop}
      onPress={onPress}
      hoveredEffect={hoveredEffect}
      disabled={disabled}
    >
      {IconComponent && <IconComponent size={iconSize.xxs} color={color} />}
      <Text
        style={[
          buttonSize === 36 ? typography.subheadline : typography.headline,
          buttonSize === 36 && { fontWeight: fontWeight.semibold },
          { color },
        ]}
      >
        {label}
      </Text>
    </PressableBase>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.pill,
    paddingHorizontal: space[4],
    gap: space[2],
  },
});
