import { EyeIcon } from "phosphor-react-native";
import { StyleSheet, Text, View } from "react-native";

import { SegmentedControl, type Segments } from "@/components";
import { iconSize, space, typography, useTheme, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";
import type { ProfileVisibility } from "@/types";

const SEGMENTS: Segments<ProfileVisibility> = [
  { value: "private", label: "Private" },
  { value: "friends", label: "Friends only" },
  { value: "public", label: "Public" },
];

export default function VisibilityControl({
  field,
  selected,
  onChange,
}: {
  field: string;
  selected: ProfileVisibility;
  onChange: (visibility: ProfileVisibility) => void;
}) {
  const theme = useTheme();
  const styles = useThemedStyles(createStyles);

  return (
    <View>
      <View style={styles.labelRow}>
        <EyeIcon size={iconSize.label} color={theme.colors.textSecondary} />
        <Text style={styles.label} aria-hidden>
          {"Visible to"}
        </Text>
      </View>
      <SegmentedControl
        label={`${field} Visible to`}
        segments={SEGMENTS}
        selected={selected}
        onChange={onChange}
      />
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    labelRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: space[1],
      marginBottom: space[1],
    },
    label: {
      ...typography.footnote,
      color: theme.colors.textSecondary,
    },
  });
