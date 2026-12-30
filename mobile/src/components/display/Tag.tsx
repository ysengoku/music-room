import { StyleSheet, Text, View } from "react-native";

import { radius, size, space, typography, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

export default function Tag({ label }: { label: string }) {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      height: size.chip,
      justifyContent: "center",
      paddingHorizontal: space[4],
      backgroundColor: theme.colors.bgSubtle,
      borderRadius: radius.pill,
    },
    label: {
      ...typography.subheadline,
      color: theme.colors.textPrimary,
    },
  });
