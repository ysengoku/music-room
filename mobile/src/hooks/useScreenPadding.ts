import { BottomTabBarHeightContext } from "expo-router/tabs";
import { createContext, useContext } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export const ScreenHeaderContext = createContext(false);

export function useScreenPadding() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useContext(BottomTabBarHeightContext);

  const paddingTop = useContext(ScreenHeaderContext) ? 0 : insets.top;
  const paddingBottom = tabBarHeight ? 0 : insets.bottom;
  return { paddingTop, paddingBottom };
}
