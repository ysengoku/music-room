import { EyeIcon, WarningCircleIcon, type Icon } from "phosphor-react-native";
import { StyleSheet, Text, View, type TextStyle } from "react-native";

import { fontWeight, iconSize, radius, space, typography, useTheme } from "@/theme";

type NoticeContent =
  | { kind: "error" | "warning"; lead: string; explanation?: string }
  | { kind: "info"; lead: string };

export default function Notice({ notice }: { notice: NoticeContent }) {
  const theme = useTheme();

  const noticeStyles: Record<
    NoticeContent["kind"],
    {
      icon: Icon;
      iconSize: number;
      bg: string;
      color: string;
      text: TextStyle;
      lead: TextStyle;
    }
  > = {
    error: {
      icon: WarningCircleIcon,
      iconSize: iconSize.xs,
      bg: theme.colors.bgDanger,
      color: theme.colors.dangerText,
      text: typography.subheadline,
      lead: { fontWeight: fontWeight.bold },
    },
    warning: {
      icon: WarningCircleIcon,
      iconSize: iconSize.xs,
      bg: theme.colors.bgWarning,
      color: theme.colors.warningText,
      text: typography.subheadline,
      lead: { fontWeight: fontWeight.bold },
    },
    info: {
      icon: EyeIcon,
      iconSize: iconSize.inline,
      bg: "transparent",
      color: theme.colors.textSecondary,
      text: typography.footnote,
      lead: {},
    },
  };

  const {
    icon: IconComponent,
    iconSize: glyphSize,
    bg: backgroundColor,
    color,
    text,
    lead,
  } = noticeStyles[notice.kind];

  return (
    <View
      style={[styles.container, notice.kind !== "info" && styles.box, { backgroundColor }]}
      role={notice.kind === "error" ? "alert" : undefined}
    >
      <IconComponent size={glyphSize} color={color} />
      <Text style={[styles.message, text, { color }]}>
        <Text style={lead}>{notice.lead}</Text>
        {notice.kind !== "info" && !!notice.explanation && ` ${notice.explanation}`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: space[2],
  },
  box: {
    paddingVertical: space[3],
    paddingHorizontal: space[4],
    borderRadius: radius.md,
  },
  message: {
    flexShrink: 1,
  },
});
