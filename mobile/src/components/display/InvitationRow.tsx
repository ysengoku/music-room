import { CalendarBlankIcon, PlaylistIcon, XIcon } from "phosphor-react-native";
import { StyleSheet, Text, View } from "react-native";

import Button from "../buttons/Button";
import IconButton from "../buttons/IconButton";
import ListRow from "../primitives/ListRow";
import Tile from "../primitives/Tile";
import { formatDay } from "@/utils";
import { space, typography, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

type Invitation = { kind: "event"; start: Date } | { kind: "playlist" };

function Subtitle({ invitation, host }: { invitation: Invitation; host: string }) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.subtitleBlock}>
      {invitation.kind === "event" && (
        <Text style={styles.text}>{formatDay(invitation.start)}</Text>
      )}
      <Text
        style={styles.text}
        numberOfLines={1}
      >{`${host} ${invitation.kind === "event" ? "invited you" : "invited you to edit"}`}</Text>
    </View>
  );
}

function Trailing({
  name,
  onAccept,
  onDecline,
}: {
  name: string;
  onAccept: () => void;
  onDecline: () => void;
}) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.trailingRow}>
      <Button
        label="Accept"
        variant="outline"
        size={36}
        onPress={onAccept}
        accessibilityLabel={`Accept invitation to ${name}`}
      />
      <IconButton
        icon={XIcon}
        label={`Decline invitation to ${name}`}
        onPress={onDecline}
        variant="row"
      />
    </View>
  );
}

export default function InvitationRow({
  invitation,
  name,
  host,
  onAccept,
  onDecline,
}: {
  invitation: Invitation;
  name: string;
  host: string;
  start?: Date;
  onAccept: () => void;
  onDecline: () => void;
}) {
  const IconElement = invitation.kind === "event" ? CalendarBlankIcon : PlaylistIcon;
  return (
    <ListRow
      leading={<Tile size={48} icon={IconElement} tone="brand" />}
      title={name}
      subtitle={<Subtitle host={host} invitation={invitation} />}
      trailing={<Trailing name={name} onAccept={onAccept} onDecline={onDecline} />}
    />
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    subtitleBlock: {
      marginTop: space[1],
    },
    trailingRow: {
      flexDirection: "row",
      alignItems: "center",
    },
    text: {
      ...typography.footnote,
      color: theme.colors.textSecondary,
    },
  });
