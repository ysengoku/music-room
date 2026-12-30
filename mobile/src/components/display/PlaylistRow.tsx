import { StyleSheet, Text, View } from "react-native";

import Artwork from "./Artwork";
import ListRow from "../primitives/ListRow";
import VisibilityLabel from "./VisibilityLabel";
import { space, typography, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";
import type { Visibility } from "@/types";

function Subtitle({
  count,
  owner,
  visibility,
}: {
  count: number;
  owner: string;
  visibility: Visibility;
}) {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.subtitleRow}>
      <Text style={styles.count}>{`${count} ${count === 1 ? "track" : "tracks"} · `}</Text>
      <Text style={styles.owner}>{`by ${owner} · `}</Text>
      <VisibilityLabel variant={visibility} />
    </View>
  );
}

export default function PlaylistRow({
  name,
  image,
  trackCount,
  owner,
  visibility,
  onPress,
}: {
  name: string;
  image?: string;
  trackCount: number;
  owner: string;
  visibility: Visibility;
  onPress: () => void;
}) {
  return (
    <ListRow
      leading={<Artwork size={48} image={image} icon="playlist" />}
      title={name}
      subtitle={<Subtitle count={trackCount} owner={owner} visibility={visibility} />}
      onPress={onPress}
    />
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    subtitleRow: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: space[1],
    },
    count: {
      ...typography.footnote,
      color: theme.colors.textSecondary,
    },
    owner: {
      ...typography.footnote,
      color: theme.colors.textSecondary,
      flexShrink: 1,
    },
  });
