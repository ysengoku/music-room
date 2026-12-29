import { Image, StyleSheet, Text, View } from "react-native";
import { useState } from "react";

import { fontWeight, radius, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

type AvatarSize = 26 | 40 | 56 | 96;

export default function Avatar({
  size,
  username,
  image,
}: {
  size: AvatarSize;
  username: string;
  image?: string;
}) {
  const styles = useThemedStyles(createStyles);
  const initialSize = Math.round(size * 0.4);
  const [failedImage, setFailedImage] = useState<string>();
  const showImage = image && image !== failedImage;

  return (
    <View style={[styles.container, { width: size, height: size }]} aria-hidden>
      {!showImage && (
        <Text style={[styles.initial, { fontSize: initialSize }]}>
          {username.slice(0, 1).toUpperCase()}
        </Text>
      )}
      {showImage && (
        <Image
          source={{ uri: image }}
          style={{ width: size, height: size }}
          resizeMode="cover"
          onError={() => setFailedImage(image)}
        />
      )}
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius.pill,
      overflow: "hidden",
      backgroundColor: theme.colors.bgSelected,
    },
    initial: {
      color: theme.colors.brandText,
      fontWeight: fontWeight.bold,
    },
  });
