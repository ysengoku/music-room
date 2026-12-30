import { CaretRightIcon } from "phosphor-react-native";
import { StyleSheet, Text, View } from "react-native";

import { iconSize, space, typography, useTheme, type Theme } from "@/theme";
import PressableBase from "./PressableBase";
import { useThemedStyles } from "@/hooks";

export default function ListRow({
  leading,
  title,
  subtitle,
  badge,
  trailing,
  minHeight = 64,
  highlighted,
  onPress,
}: {
  leading: React.ReactNode;
  title: string;
  subtitle?: React.ReactNode;
  badge?: React.ReactNode;
  trailing?: React.ReactNode;
  minHeight?: 64 | 60;
  highlighted?: boolean;
  onPress?: () => void;
}) {
  const theme = useTheme();
  const styles = useThemedStyles(createStyles);
  const rowStyle = [styles.row, { minHeight }, highlighted && styles.highlighted];
  const content = (
    <>
      {leading}
      <View style={styles.textBlock}>
        <View style={styles.titleBlock}>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          {badge}
        </View>
        {!!subtitle &&
          (typeof subtitle === "string" ? (
            <Text style={styles.subtitle} numberOfLines={1}>
              {subtitle}
            </Text>
          ) : (
            subtitle
          ))}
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

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    row: {
      flexDirection: "row",
      alignItems: "center",
      paddingStart: space[4],
      paddingEnd: space[2],
      paddingVertical: space[2],
      gap: space[3],
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.borderSubtle,
    },
    highlighted: {
      backgroundColor: theme.colors.bgSelected,
    },
    textBlock: {
      flex: 1,
    },
    titleBlock: {
      flexDirection: "row",
      alignItems: "center",
      gap: space[2],
    },
    title: {
      ...typography.headline,
      color: theme.colors.textPrimary,
      flexShrink: 1,
    },
    subtitle: {
      ...typography.subheadline,
      color: theme.colors.textSecondary,
    },
  });
