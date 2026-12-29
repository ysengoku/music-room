import { StyleSheet, Text, View } from "react-native";

import Artwork from "./Artwork";
import PressableBase from "../primitives/PressableBase";
import { fontWeight, space, typography, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

export default function PlaylistCard({
  name,
  image,
  trackCount,
  onPress,
}: {
  name: string;
  image?: string;
  trackCount: number;
  onPress: () => void;
}) {
  const styles = useThemedStyles(createStyles);

  return (
    <PressableBase style={styles.container} onPress={onPress} hoveredEffect="opacity">
      <Artwork size={120} image={image} icon="playlist" />
      <View>
        <Text style={styles.name} numberOfLines={1}>
          {name}
        </Text>
        <Text style={styles.trackCount}>
          {`${trackCount} ${trackCount === 1 ? "track" : "tracks"}`}
        </Text>
      </View>
    </PressableBase>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      width: 120,
      gap: space[1],
    },
    name: {
      ...typography.subheadline,
      fontWeight: fontWeight.semibold,
      color: theme.colors.textPrimary,
    },
    trackCount: {
      ...typography.footnote,
      color: theme.colors.textSecondary,
    },
  });
