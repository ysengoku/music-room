import { StyleSheet, View } from "react-native";

import { radius, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

export const INPUT_HORIZONTAL_PADDING = 14;

// Android: the border, fill and focus ring live on this View, never on the TextInput.
// Changing them on a TextInput rebuilds its background and drops its padding.
export default function InputFrame({
  children,
  height,
  shape = "rounded",
  error,
  focused,
  leading,
  trailing,
}: {
  children: React.ReactNode;
  height: number;
  shape?: "rounded" | "pill";
  error?: boolean;
  focused?: boolean;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
}) {
  const styles = useThemedStyles(createStyles);

  return (
    <View
      style={[
        styles.frame,
        { height },
        shape === "pill" && styles.pill,
        !!error && styles.error,
        !!focused && styles.focused,
      ]}
    >
      {!!leading && <View style={styles.leading}>{leading}</View>}
      {children}
      {trailing}
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    frame: {
      flexDirection: "row",
      alignItems: "center",
      borderWidth: 1.5,
      borderColor: theme.colors.borderControl,
      borderRadius: radius.md,
      backgroundColor: theme.colors.bgRaised,
    },
    pill: {
      borderRadius: radius.pill,
    },
    error: {
      borderColor: theme.colors.dangerText,
    },
    focused: {
      outlineWidth: 2,
      outlineStyle: "solid",
      outlineOffset: 2,
      outlineColor: theme.colors.focusRing,
    },
    leading: {
      marginBlockStart: INPUT_HORIZONTAL_PADDING,
    },
  });
