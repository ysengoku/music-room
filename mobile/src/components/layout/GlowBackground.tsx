import { StyleSheet, View } from "react-native";

import { size, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

export default function GlowBackground() {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.glowBackground} aria-hidden>
      <View style={styles.violet} />
      <View style={styles.magenta} />
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    glowBackground: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: size.glow,
      pointerEvents: "none",
    },
    violet: {
      ...StyleSheet.absoluteFill,
      backgroundImage: theme.glow.violet,
    },
    magenta: {
      ...StyleSheet.absoluteFill,
      backgroundImage: theme.glow.magenta,
    },
  });
