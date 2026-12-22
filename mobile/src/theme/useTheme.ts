import { useColorScheme } from "react-native";
import { colors, shadow } from "./colors";
import { glow } from "./gradients";

export function useTheme() {
  const scheme = useColorScheme() === "light" ? "light" : "dark";
  return {
    scheme,
    colors: colors[scheme],
    shadow: shadow[scheme],
    glow: glow[scheme],
  };
}
