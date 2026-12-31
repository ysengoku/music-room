import { useColorScheme } from "react-native";
import { useMemo } from "react";
import { colors, shadow } from "./colors";
import { glow } from "./gradients";

export function useTheme() {
  const scheme: "light" | "dark" = useColorScheme() === "light" ? "light" : "dark";
  return useMemo(
    () => ({
      scheme,
      colors: colors[scheme],
      shadow: shadow[scheme],
      glow: glow[scheme],
    }),
    [scheme],
  );
}

export type Theme = ReturnType<typeof useTheme>;
