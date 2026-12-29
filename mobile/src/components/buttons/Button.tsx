import type { Icon } from "phosphor-react-native";
import { StyleSheet, Text } from "react-native";

import {
  fontWeight,
  gradient,
  iconSize,
  radius,
  size,
  space,
  typography,
  useTheme,
  type Theme,
} from "@/theme";
import PressableBase from "../primitives/PressableBase";
import { useThemedStyles } from "@/hooks";

type ButtonVariant = "primary" | "outline" | "text" | "destructive";
type ButtonSize = 48 | 44 | 40 | 36;

export default function Button({
  label,
  variant = "primary",
  size: buttonSize = 48,
  icon: IconComponent,
  onPress,
  disabled,
  accessibilityLabel,
}: {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: Icon;
  onPress: () => void;
  disabled?: boolean;
  accessibilityLabel?: string;
}) {
  const theme = useTheme();
  const styles = useThemedStyles(createStyles);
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
        styles[variant],
        { minHeight: buttonSize },
        disabled && styles.disabled,
      ]}
      hitSlop={hitSlop}
      onPress={onPress}
      hoveredEffect={hoveredEffect}
      disabled={disabled}
      aria-label={accessibilityLabel}
    >
      {IconComponent && <IconComponent size={iconSize.xxs} color={color} />}
      <Text style={[buttonSize === 36 ? styles.labelSmall : styles.label, { color }]}>{label}</Text>
    </PressableBase>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    button: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius.pill,
      paddingHorizontal: space[4],
      gap: space[2],
    },
    primary: {
      backgroundImage: gradient.action,
    },
    outline: {
      borderWidth: 1.5,
      borderColor: theme.colors.borderControl,
    },
    text: {
      paddingHorizontal: space[2],
    },
    destructive: {
      borderWidth: 1.5,
      borderColor: theme.colors.dangerText,
    },
    disabled: {
      backgroundImage: "none",
      backgroundColor: theme.colors.bgSubtle,
      borderWidth: 0,
    },
    label: {
      ...typography.headline,
    },
    labelSmall: {
      ...typography.subheadline,
      fontWeight: fontWeight.semibold,
    },
  });
