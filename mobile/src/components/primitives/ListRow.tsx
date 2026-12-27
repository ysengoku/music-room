import { CaretRightIcon } from "phosphor-react-native";
import { StyleSheet, Text, View } from "react-native";

import { iconSize, space, typography, useTheme } from "@/theme";
import PressableBase from "./PressableBase";

export default function ListRow({
  leading,
  title,
  subtitle,
  trailing,
  minHeight = 64,
  highlighted,
  onPress,
}: {
  leading: React.ReactNode;
  title: string;
  subtitle?: string;
  trailing?: React.ReactNode;
  minHeight?: 64 | 60;
  highlighted?: boolean;
  onPress?: () => void;
}) {
  const theme = useTheme();
  const rowStyle = [
    styles.row,
    { minHeight, borderBottomColor: theme.colors.borderSubtle },
    highlighted && { backgroundColor: theme.colors.bgSelected },
  ];
  const content = (
    <>
      {leading}
      <View style={styles.textBlock}>
        <Text style={[typography.headline, { color: theme.colors.textPrimary }]} numberOfLines={1}>
          {title}
        </Text>
        {!!subtitle && (
          <Text
            style={[typography.subheadline, { color: theme.colors.textSecondary }]}
            numberOfLines={1}
          >
            {subtitle}
          </Text>
        )}
      </View>
      {onPress ? (
        <CaretRightIcon size={iconSize.xxs} color={theme.colors.textSecondary} />
      ) : (
        trailing
      )}
    </>
  );

  if (onPress) {
    return (
      <PressableBase style={rowStyle} onPress={onPress} pressedEffect="fill">
        {content}
      </PressableBase>
    );
  }

  return <View style={rowStyle}>{content}</View>;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingStart: space[4],
    paddingEnd: space[2],
    paddingVertical: space[2],
    gap: space[3],
    borderBottomWidth: 1,
  },
  textBlock: {
    flex: 1,
  },
});
