import { CaretDownIcon } from "phosphor-react-native";
import { StyleSheet, Text } from "react-native";

import PressableBase from "../primitives/PressableBase";
import {
  fontWeight,
  iconSize,
  radius,
  size,
  space,
  typography,
  useTheme,
  type Theme,
} from "@/theme";
import { useThemedStyles } from "@/hooks";

const BUTTON_HEIGHT = 40;

export default function FilterButton({
  label,
  count = 0,
  onPress,
}: {
  label: string;
  count?: number;
  onPress: () => void;
}) {
  const theme = useTheme();
  const styles = useThemedStyles(createStyles);

  const hitSlop = (size.hit - BUTTON_HEIGHT) / 2;
  const active = count > 0;
  const text = active ? `${label} · ${count}` : label;

  return (
    <PressableBase
      style={[styles.button, active && styles.active]}
      onPress={onPress}
      hitSlop={hitSlop}
      aria-label={active ? `${label}, ${count} selected` : label}
    >
      <Text style={styles.label}>{text}</Text>
      <CaretDownIcon size={iconSize.label} color={theme.colors.textSecondary} />
    </PressableBase>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    button: {
      flexDirection: "row",
      alignItems: "center",
      alignSelf: "flex-start",
      height: BUTTON_HEIGHT,
      borderRadius: radius.pill,
      borderWidth: 1.5,
      borderColor: theme.colors.borderControl,
      paddingHorizontal: space[4],
      gap: space[1],
    },
    active: {
      borderColor: theme.colors.brand,
      backgroundColor: theme.colors.bgSelected,
    },
    label: {
      ...typography.subheadline,
      color: theme.colors.textPrimary,
      fontWeight: fontWeight.semibold,
    },
  });
