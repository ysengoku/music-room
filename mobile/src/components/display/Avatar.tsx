import { Image, StyleSheet, Text, View } from "react-native";
import { useState } from "react";

import { fontWeight, radius, useTheme } from "@/theme";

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
  const theme = useTheme();
  const initialSize = Math.round(size * 0.4);
  const [failedImage, setFailedImage] = useState<string>();
  const showImage = image && image !== failedImage;

  return (
    <View
      style={[
        styles.container,
        { width: size, height: size, backgroundColor: theme.colors.bgSelected },
      ]}
      aria-hidden
    >
      {!showImage && (
        <Text style={[styles.initial, { color: theme.colors.brandText, fontSize: initialSize }]}>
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

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.pill,
    overflow: "hidden",
  },
  initial: {
    fontWeight: fontWeight.bold,
  },
});
