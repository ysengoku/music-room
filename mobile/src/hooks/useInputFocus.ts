import { useState } from "react";

export function useInputFocus() {
  const [focused, setFocused] = useState(false);
  const handlers = {
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
  };

  return { focused, handlers };
}
