import { type Icon } from "phosphor-react-native";
import { StyleSheet, View } from "react-native";

import { gradient, iconSize, radius, useTheme, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

export type TileSize = 40 | 48 | 120 | 334;
type TileTone = "default" | "brand" | "action";

const sizeStyle: Record<TileSize, { radius: number; icon: number }> = {
  40: { radius: radius.md, icon: iconSize.xxs },
  48: { radius: radius.md, icon: iconSize.xs },
  120: { radius: radius.lg, icon: iconSize.xl },
  334: { radius: radius.xl, icon: iconSize.xxl },
};

export default function Tile({
  size,
  label,
  children,
  icon: IconComponent,
  tone = "default",
}: {
  size: TileSize;
  label?: string;
  children?: React.ReactNode;
  icon: Icon;
  tone?: TileTone;
}) {
  const theme = useTheme();
  const styles = useThemedStyles(createStyles);
  const iconColor = {
    default: theme.colors.textSecondary,
    brand: theme.colors.brandText,
    action: theme.colors.textOnAction,
  };

  return (
    <View
      style={[
        styles.container,
        { width: size, height: size, borderRadius: sizeStyle[size].radius },
        !children && styles[tone],
      ]}
      aria-label={label}
      aria-hidden={!label}
      role="img"
    >
      {!children && <IconComponent color={iconColor[tone]} size={sizeStyle[size].icon} />}
      {children}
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
    default: { backgroundColor: theme.colors.bgSubtle },
    brand: { backgroundColor: theme.colors.bgSelected },
    action: { backgroundImage: gradient.action },
  });
