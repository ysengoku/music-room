import { CheckIcon } from "phosphor-react-native";
import { StyleSheet, Text, View } from "react-native";

import { iconSize, space, typography, useTheme, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

export default function StatusText({
  variant = "default",
  message,
  live,
}: {
  variant?: "default" | "success";
  message: string;
  live?: boolean;
}) {
  const theme = useTheme();
  const styles = useThemedStyles(createStyles);

  if (variant === "default") {
    return (
      <Text style={styles.default} role={live ? "status" : undefined}>
        {message}
      </Text>
    );
  }
  return (
    <View style={styles.successContainer} role={live ? "status" : undefined}>
      <CheckIcon size={iconSize.label} color={theme.colors.successText} />
      <Text style={styles.successText}>{message}</Text>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    default: {
      ...typography.footnote,
      color: theme.colors.textSecondary,
    },
    successContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: space[1],
    },
    successText: {
      ...typography.footnote,
      color: theme.colors.successText,
    },
  });
