import { StyleSheet, Text, View } from "react-native";

import { space, typography, useTheme } from "@/theme";

export default function Divider({ label }: { label?: string }) {
  const theme = useTheme();

  if (!label) {
    return <View style={[styles.hairline, { backgroundColor: theme.colors.borderSubtle }]} />;
  }
  return (
    <View style={styles.labeled}>
      <View style={[styles.line, { backgroundColor: theme.colors.borderSubtle }]} />
      <Text style={[typography.footnote, { color: theme.colors.textSecondary }]}>{label}</Text>
      <View style={[styles.line, { backgroundColor: theme.colors.border }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  hairline: {
    height: 1,
  },
  labeled: {
    flexDirection: "row",
    alignItems: "center",
    gap: space[3],
  },
  line: {
    height: 1,
    flex: 1,
  },
});
