import { StyleSheet } from "react-native";
import type { Icon } from "phosphor-react-native";

import { iconSize, opacity, radius, size, useTheme } from "@/theme";
import PressableBase from "../primitives/PressableBase";

type IconButtonVariant = "header" | "row" | "chip";

const CHIP_BUTTON_SIZE = 32;
const variantStyle: Record<IconButtonVariant, { box: number; icon: number }> = {
  header: { box: size.hit, icon: iconSize.md },
  row: { box: size.hit, icon: iconSize.xs },
  chip: { box: CHIP_BUTTON_SIZE, icon: iconSize.label },
};

export default function IconButton({
  icon: IconComponent,
  label,
  onPress,
  variant = "header",
  disabled,
}: {
  icon: Icon;
  label: string;
  onPress: () => void;
  variant?: IconButtonVariant;
  disabled?: boolean;
}) {
  const theme = useTheme();

  return (
    <PressableBase
      style={[
        styles.iconButtonContainer,
        { width: variantStyle[variant].box, height: variantStyle[variant].box },
        disabled && styles.iconButtonDisabled,
      ]}
      onPress={onPress}
      disabled={disabled}
      aria-label={label}
      hitSlop={(size.hit - variantStyle[variant].box) / 2}
    >
      <IconComponent
        size={variantStyle[variant].icon}
        color={variant === "header" ? theme.colors.textPrimary : theme.colors.textSecondary}
      />
    </PressableBase>
  );
}

const styles = StyleSheet.create({
  iconButtonContainer: {
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
  },
  iconButtonDisabled: {
    opacity: opacity.disabled,
  },
});
