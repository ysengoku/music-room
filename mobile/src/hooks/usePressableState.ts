import { Platform, type FocusEvent } from "react-native";
import { useState } from "react";

export function usePressableState() {
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const handlers = {
    onFocus: (e: FocusEvent) => setFocused(Platform.OS !== "web" || isFocusVisible(e)),
    onBlur: () => setFocused(false),
    onHoverIn: () => setHovered(true),
    onHoverOut: () => setHovered(false),
  };

  return { focused, hovered, handlers };
}

function isFocusVisible(e: FocusEvent) {
  const target = e.target as unknown as HTMLElement;
  return target.matches(":focus-visible");
}
