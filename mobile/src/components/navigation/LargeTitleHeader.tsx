import { StyleSheet, Text, View } from "react-native";

import { space, typography, useTheme } from "@/theme";

export default function LargeTitleHeader({
  title,
  action,
}: {
  title: string;
  action?: React.ReactNode;
}) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <Text
        style={[typography.largeTitle, styles.title, { color: theme.colors.textPrimary }]}
        role="heading"
      >
        {title}
      </Text>
      {action}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: space[4],
    gap: space[3],
  },
  title: {
    flex: 1,
  },
});
