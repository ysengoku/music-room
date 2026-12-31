import { StyleSheet, Text, View } from "react-native";

import PressableBase from "../primitives/PressableBase";
import { radius, size, space, typography, white, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

const TRACK_WIDTH = 51;
const TRACK_HEIGHT = 31;
const KNOB_SIZE = 27;
const KNOB_INSET = (TRACK_HEIGHT - KNOB_SIZE) / 2;

export default function Switch({
  label,
  value,
  onValueChange,
}: {
  label: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
}) {
  const styles = useThemedStyles(createStyles);

  return (
    <PressableBase
      style={styles.row}
      onPress={() => onValueChange(!value)}
      role="switch"
      aria-checked={value}
      aria-label={label}
      hoveredEffect="opacity"
    >
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.track, value && styles.trackOn]}>
        <View style={[styles.knob, value && styles.knobOn]} />
      </View>
    </PressableBase>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: space[3],
      minHeight: size.hit,
    },
    label: {
      ...typography.body,
      color: theme.colors.textPrimary,
      flex: 1,
    },
    track: {
      width: TRACK_WIDTH,
      height: TRACK_HEIGHT,
      borderRadius: radius.pill,
      backgroundColor: theme.colors.borderControl,
      justifyContent: "center",
    },
    trackOn: {
      backgroundColor: theme.colors.brand,
    },
    knob: {
      width: KNOB_SIZE,
      height: KNOB_SIZE,
      borderRadius: radius.pill,
      backgroundColor: white,
      marginStart: KNOB_INSET,
    },
    knobOn: {
      marginStart: TRACK_WIDTH - KNOB_SIZE - KNOB_INSET,
    },
  });
