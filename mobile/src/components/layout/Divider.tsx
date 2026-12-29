import { StyleSheet, Text, View } from "react-native";

import { space, typography, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

export default function Divider({ label }: { label?: string }) {
  const styles = useThemedStyles(createStyles);

  if (!label) {
    return <View style={styles.hairline} />;
  }
  return (
    <View style={styles.labeled}>
      <View style={styles.line} />
      <Text style={styles.label}>{label}</Text>
      <View style={styles.line} />
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    hairline: {
      height: 1,
      backgroundColor: theme.colors.borderSubtle,
    },
    labeled: {
      flexDirection: "row",
      alignItems: "center",
      gap: space[3],
    },
    line: {
      height: 1,
      flex: 1,
      backgroundColor: theme.colors.border,
    },
    label: {
      ...typography.footnote,
      color: theme.colors.textSecondary,
    },
  });
