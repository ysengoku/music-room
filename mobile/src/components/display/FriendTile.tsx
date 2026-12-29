import { StyleSheet, Text } from "react-native";

import Avatar from "./Avatar";
import PressableBase from "../primitives/PressableBase";
import { space, typography, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

export default function FriendTile({
  username,
  image,
  onPress,
}: {
  username: string;
  image?: string;
  onPress: () => void;
}) {
  const styles = useThemedStyles(createStyles);

  return (
    <PressableBase style={styles.container} onPress={onPress} hoveredEffect="opacity">
      <Avatar size={56} username={username} image={image} />
      <Text style={styles.name} numberOfLines={1}>
        {username}
      </Text>
    </PressableBase>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      width: 64,
      alignItems: "center",
      gap: space[1],
    },
    name: {
      ...typography.footnote,
      color: theme.colors.textPrimary,
    },
  });
