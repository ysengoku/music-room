import { XIcon } from "phosphor-react-native";
import { StyleSheet, Text, View } from "react-native";

import Avatar from "./Avatar";
import Button from "../buttons/Button";
import IconButton from "../buttons/IconButton";
import ListRow from "../primitives/ListRow";
import { space, typography, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

type UserRowTrailing =
  | { kind: "link"; onPress: () => void }
  | { kind: "request"; onAccept: () => void; onDecline: () => void }
  | { kind: "sent"; onCancel: () => void }
  | { kind: "invite"; onInvite: () => void }
  | { kind: "status"; status: "Pending" | "Guest" | "Collaborator" }
  | { kind: "remove"; onRemove: () => void };

function Trailing({ trailing, username }: { trailing: UserRowTrailing; username: string }) {
  const styles = useThemedStyles(createStyles);

  switch (trailing.kind) {
    case "link":
      return null;
    case "request":
      return (
        <View style={styles.trailingRow}>
          <Button
            label="Accept"
            accessibilityLabel={`Accept ${username}`}
            variant="outline"
            size={36}
            onPress={trailing.onAccept}
          />
          <IconButton
            icon={XIcon}
            label={`Decline request from ${username}`}
            onPress={trailing.onDecline}
            variant="row"
          />
        </View>
      );
    case "sent":
      return (
        <Button
          label="Cancel"
          accessibilityLabel={`Cancel request to ${username}`}
          variant="text"
          size={36}
          onPress={trailing.onCancel}
        />
      );
    case "invite":
      return (
        <Button
          label="Invite"
          accessibilityLabel={`Invite ${username}`}
          variant="outline"
          size={36}
          onPress={trailing.onInvite}
        />
      );
    case "status":
      return <Text style={styles.status}>{trailing.status}</Text>;
    case "remove":
      return (
        <IconButton
          icon={XIcon}
          label={`Remove ${username}`}
          onPress={trailing.onRemove}
          variant="row"
        />
      );
  }
}

export default function UserRow({
  username,
  image,
  subtitle,
  trailing,
}: {
  username: string;
  image?: string;
  subtitle?: string;
  trailing?: UserRowTrailing;
}) {
  return (
    <ListRow
      leading={<Avatar size={40} username={username} image={image} />}
      title={username}
      subtitle={subtitle}
      trailing={trailing && <Trailing trailing={trailing} username={username} />}
      minHeight={60}
      onPress={trailing?.kind === "link" ? trailing.onPress : undefined}
    />
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    trailingRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: space[1],
    },
    status: {
      ...typography.subheadline,
      color: theme.colors.textSecondary,
      paddingEnd: space[2],
    },
  });
