import { CheckIcon } from "phosphor-react-native";
import { StyleSheet, Text, View } from "react-native";

import PressableBase from "../primitives/PressableBase";
import { iconSize, radius, size, space, typography, white, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

const BOX_SIZE = 22;

export default function CheckboxRow({
  label,
  checked,
  onValueChange,
}: {
  label: string;
  checked: boolean;
  onValueChange: (checked: boolean) => void;
}) {
  const styles = useThemedStyles(createStyles);

  return (
    <PressableBase
      style={styles.row}
      onPress={() => onValueChange(!checked)}
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
    >
      <View style={[styles.box, checked && styles.checked]}>
        {checked && <CheckIcon size={iconSize.label} color={white} weight="bold" />}
      </View>
      <Text style={styles.label}>{label}</Text>
    </PressableBase>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    row: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: space[4],
      gap: space[3],
      minHeight: size.button,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: theme.colors.borderSubtle,
    },
    label: {
      ...typography.body,
      color: theme.colors.textPrimary,
      flex: 1,
    },
    box: {
      width: BOX_SIZE,
      height: BOX_SIZE,
      borderRadius: radius.sm,
      borderWidth: 1.5,
      borderColor: theme.colors.borderControl,
      alignItems: "center",
      justifyContent: "center",
    },
    checked: {
      backgroundColor: theme.colors.brand,
      borderColor: theme.colors.brand,
    },
  });
