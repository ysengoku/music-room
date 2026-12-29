import { MusicNotesIcon, PlaylistIcon } from "phosphor-react-native";
import { Image, StyleSheet, View } from "react-native";

import { iconSize, radius, useTheme, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

type ArtworkSize = 40 | 48 | 120 | 334;
type ArtworkIcon = "musicNote" | "playlist";

const sizeStyle: Record<ArtworkSize, { radius: number; icon: number }> = {
  40: { radius: radius.md, icon: iconSize.xxs },
  48: { radius: radius.md, icon: iconSize.xs },
  120: { radius: radius.lg, icon: iconSize.xl },
  334: { radius: radius.xl, icon: iconSize.xxl },
};

export default function Artwork({
  size,
  label,
  image,
  icon,
}: {
  size: ArtworkSize;
  label?: string;
  image?: string;
  icon?: ArtworkIcon;
}) {
  const theme = useTheme();
  const styles = useThemedStyles(createStyles);
  const IconElement = icon === "playlist" ? PlaylistIcon : MusicNotesIcon;

  return (
    <View
      style={[
        styles.container,
        { width: size, height: size, borderRadius: sizeStyle[size].radius },
        !image && styles.placeholder,
      ]}
      aria-label={label}
      aria-hidden={!label}
      role="img"
    >
      {!image && <IconElement color={theme.colors.textSecondary} size={sizeStyle[size].icon} />}
      {image && (
        <Image source={{ uri: image }} style={{ width: size, height: size }} resizeMode="cover" />
      )}
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
    },
    placeholder: {
      backgroundColor: theme.colors.bgSubtle,
    },
  });
