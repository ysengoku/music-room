import { StyleSheet, Text, View } from "react-native";

import PressableBase from "../primitives/PressableBase";
import { fontWeight, radius, size, typography, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

type Segment<T extends string> = {
  value: T;
  label: string;
};

export type Segments<T extends string> =
  [Segment<T>, Segment<T>] | [Segment<T>, Segment<T>, Segment<T>];

const LABEL_TYPE = {
  2: typography.subheadline,
  3: typography.footnote,
};

export default function SegmentedControl<T extends string>({
  label,
  segments,
  selected,
  onChange,
}: {
  label: string;
  segments: Segments<T>;
  selected: T;
  onChange: (value: T) => void;
}) {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.container} role="radiogroup" aria-label={label}>
      {segments.map((segment) => {
        const active = segment.value === selected;
        return (
          <PressableBase
            key={segment.value}
            style={[styles.segment, active && styles.segmentSelected]}
            onPress={() => onChange(segment.value)}
            role="radio"
            aria-checked={active}
          >
            <Text
              style={[styles.label, LABEL_TYPE[segments.length], active && styles.labelselected]}
            >
              {segment.label}
            </Text>
          </PressableBase>
        );
      })}
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: "row",
      padding: 3,
      backgroundColor: theme.colors.bgSubtle,
      borderRadius: radius.lg,
    },
    segment: {
      flex: 1,
      height: size.chip,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius.lg,
    },
    segmentSelected: {
      backgroundColor: theme.colors.bgSegmentSelected,
    },
    label: {
      ...typography.subheadline,
      color: theme.colors.textSecondary,
    },
    labelselected: {
      color: theme.colors.textPrimary,
      fontWeight: fontWeight.semibold,
    },
  });
