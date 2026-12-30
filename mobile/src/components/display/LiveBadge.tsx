import { StyleSheet, Text, View } from "react-native";

import { fontWeight, radius, space, typography, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

const BADGE_HEIGHT = 20;
const DOT_SIZE = 6;

export default function LiveBadge() {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.badge}>
      <View style={styles.dot} />
      <Text style={styles.text}>Live</Text>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    badge: {
      flexDirection: "row",
      alignItems: "center",
      height: BADGE_HEIGHT,
      paddingHorizontal: space[2],
      backgroundColor: theme.colors.accent,
      borderRadius: radius.pill,
      gap: space[1],
    },
    dot: {
      width: DOT_SIZE,
      height: DOT_SIZE,
      backgroundColor: theme.colors.textOnAction,
      borderRadius: radius.pill,
    },
    text: {
      ...typography.caption,
      color: theme.colors.textOnAction,
      fontWeight: fontWeight.bold,
    },
  });
