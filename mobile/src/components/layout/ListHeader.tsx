import { View } from "react-native";

import { useScreenPadding } from "@/hooks/useScreenPadding";
import GlowBackground from "./GlowBackground";

export default function ListHeader({
  children,
  glow,
}: {
  children: React.ReactNode;
  glow?: boolean;
}) {
  const { paddingTop } = useScreenPadding();

  return (
    <View style={{ paddingTop }}>
      {glow && <GlowBackground />}
      {children}
    </View>
  );
}
