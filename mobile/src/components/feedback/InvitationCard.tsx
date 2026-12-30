import { StyleSheet, Text, View } from "react-native";

import Button from "../buttons/Button";
import { fontWeight, radius, space, typography, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

export default function InvitationCard({
  inviter,
  kind,
  onAccept,
  onDecline,
}: {
  inviter: string;
  kind: "event" | "playlist";
  onAccept: () => void;
  onDecline: () => void;
}) {
  const styles = useThemedStyles(createStyles);
  const message = {
    event: "this event. Accept to vote and suggest tracks.",
    playlist: "edit this playlist. Accept to add and reorder tracks.",
  };

  return (
    <View style={styles.card}>
      <Text style={styles.message}>
        <Text style={styles.inviter}>{inviter}</Text>
        {` invited you to ${message[kind]}`}
      </Text>
      <View style={styles.buttonRow}>
        <View style={styles.buttonCell}>
          <Button label="Accept" variant="primary" size={44} onPress={onAccept} />
        </View>
        <View style={styles.buttonCell}>
          <Button label="Decline" variant="outline" size={44} onPress={onDecline} />
        </View>
      </View>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      backgroundColor: theme.colors.bgSurface,
      borderRadius: radius.lg,
      padding: space[4],
      gap: space[4],
    },
    message: {
      ...typography.subheadline,
      color: theme.colors.textPrimary,
    },
    inviter: {
      fontWeight: fontWeight.semibold,
    },
    buttonRow: {
      flexDirection: "row",
      gap: space[4],
    },
    buttonCell: {
      flex: 1,
    },
  });
