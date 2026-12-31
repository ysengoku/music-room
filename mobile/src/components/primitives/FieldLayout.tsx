import { StyleSheet, Text, View } from "react-native";

import { fontWeight, typography, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

const GAP = 6;

export default function FieldLayout({
  label,
  error,
  counter,
  children,
}: {
  label?: string;
  error?: string;
  counter?: string;
  children: React.ReactNode;
}) {
  const styles = useThemedStyles(createStyles);

  return (
    <View>
      {!!label && (
        <Text style={styles.label} aria-hidden>
          {label}
        </Text>
      )}
      {children}
      {!!counter && <Text style={styles.counter}>{counter}</Text>}
      {!!error && (
        <Text style={styles.error} aria-hidden>
          {error}
        </Text>
      )}
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    label: {
      ...typography.subheadline,
      color: theme.colors.textPrimary,
      fontWeight: fontWeight.semibold,
      marginBottom: GAP,
    },
    counter: {
      textAlign: "end",
      ...typography.footnote,
      color: theme.colors.textSecondary,
      marginTop: GAP,
    },
    error: {
      ...typography.footnote,
      color: theme.colors.dangerText,
      marginTop: GAP,
    },
  });
