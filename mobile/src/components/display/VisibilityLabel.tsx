import { GlobeIcon, LockIcon } from "phosphor-react-native";
import { StyleSheet, Text, View } from "react-native";

import { iconSize, space, typography, useTheme, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";
import type { Visibility } from "@/types";

const visibility = {
  public: { icon: GlobeIcon, label: "Public" },
  private: { icon: LockIcon, label: "Private" },
} as const;

export default function VisibilityLabel({ variant }: { variant: Visibility }) {
  const theme = useTheme();
  const styles = useThemedStyles(createStyles);
  const { icon: VisibilityIcon, label } = visibility[variant];

  return (
    <View style={styles.container}>
      <VisibilityIcon size={iconSize.inline} color={theme.colors.textSecondary} />
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      gap: space[1],
    },
    text: {
      ...typography.footnote,
      color: theme.colors.textSecondary,
    },
  });
