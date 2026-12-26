import { PlayIcon, PauseIcon } from "phosphor-react-native";
import { StyleSheet } from "react-native";

import PressableBase from "../primitives/PressableBase";
import { iconSize, gradient, radius, useTheme } from "@/theme";

type PlayButtonSize = 72 | 44;

export default function PlayButton({
  size = 72,
  playing,
  onPress,
}: {
  size?: PlayButtonSize;
  playing: boolean;
  onPress: () => void;
}) {
  const theme = useTheme();
  const glyphSize = size === 72 ? iconSize.lg : iconSize.xxs;
  const label = playing ? "Pause" : "Play";

  return (
    <PressableBase
      style={[styles.playButton, { width: size, height: size }]}
      onPress={onPress}
      aria-label={label}
      hoveredEffect="opacity"
    >
      {!playing && <PlayIcon size={glyphSize} weight="fill" color={theme.colors.textOnAction} />}
      {playing && <PauseIcon size={glyphSize} weight="fill" color={theme.colors.textOnAction} />}
    </PressableBase>
  );
}

const styles = StyleSheet.create({
  playButton: {
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center",
    backgroundImage: gradient.action,
  },
});
