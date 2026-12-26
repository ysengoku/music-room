import { HeartIcon } from "phosphor-react-native";
import { StyleSheet, Text } from "react-native";

import PressableBase from "../primitives/PressableBase";
import { fontWeight, iconSize, radius, space, typography, useTheme } from "@/theme";

export default function VoteButton({
  voted,
  voteCount,
  onPress,
  disabled,
}: {
  voted: boolean;
  voteCount: number;
  onPress: () => void;
  disabled?: boolean;
}) {
  const theme = useTheme();
  const showVoted = voted && !disabled;
  const label = `${voted ? "Remove vote" : "Vote"}, ${voteCount} ${voteCount === 1 ? "vote" : "votes"}`;
  const labelColor = showVoted ? theme.colors.textPrimary : theme.colors.textSecondary;
  return (
    <PressableBase
      style={styles.voteButton}
      onPress={onPress}
      disabled={disabled}
      aria-label={label}
      aria-pressed={voted}
    >
      {/* The heart glyph sits ~2px low in its box; nudge it up to line up with the count. */}
      <HeartIcon
        style={{ marginTop: -2 }}
        size={iconSize.md}
        weight={showVoted ? "fill" : "regular"}
        color={showVoted ? theme.colors.accentText : theme.colors.textSecondary}
      />
      <Text style={[typography.subheadline, styles.voteCount, { color: labelColor }]}>
        {voteCount}
      </Text>
    </PressableBase>
  );
}

const styles = StyleSheet.create({
  voteButton: {
    minWidth: 64,
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: space[1],
    borderRadius: radius.pill,
  },
  voteCount: {
    fontWeight: fontWeight.semibold,
    lineHeight: iconSize.md,
    minWidth: 18,
    textAlign: "right",
  },
});
