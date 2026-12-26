import { StyleSheet, View } from "react-native";
import { size, useTheme } from "@/theme";

export default function GlowBackground() {
  const theme = useTheme();
  return (
    <View style={styles.glowBackground} aria-hidden>
      <View style={[StyleSheet.absoluteFill, { backgroundImage: theme.glow.violet }]} />
      <View style={[StyleSheet.absoluteFill, { backgroundImage: theme.glow.magenta }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  glowBackground: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: size.glow,
    pointerEvents: "none",
  },
});
