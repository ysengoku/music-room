import { StyleSheet, Text, View } from "react-native";

import { space, typography, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

export default function LargeTitleHeader({
  title,
  action,
}: {
  title: string;
  action?: React.ReactNode;
}) {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.container}>
      <Text style={styles.title} role="heading">
        {title}
      </Text>
      {action}
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: space[4],
      gap: space[3],
    },
    title: {
      ...typography.largeTitle,
      flex: 1,
      color: theme.colors.textPrimary,
    },
  });
