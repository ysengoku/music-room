import { XIcon } from "phosphor-react-native";
import { StyleSheet, Text, View } from "react-native";

import Avatar from "./Avatar";
import Button from "../buttons/Button";
import IconButton from "../buttons/IconButton";
import ListRow from "../primitives/ListRow";
import { space, typography, useTheme } from "@/theme";

type UserRowTrailing =
  | { kind: "link"; onPress: () => void }
  | { kind: "request"; onAccept: () => void; onDecline: () => void }
  | { kind: "sent"; onCancel: () => void }
  | { kind: "invite"; onInvite: () => void }
  | { kind: "status"; status: "Pending" | "Guest" | "Collaborator" }
  | { kind: "remove"; onRemove: () => void };

function Trailing({ trailing }: { trailing: UserRowTrailing }) {
  const theme = useTheme();

  switch (trailing.kind) {
    case "link":
      return null;
    case "request":
      return (
        <View style={styles.trailingRow}>
          <Button label="Accept" variant="outline" size={36} onPress={trailing.onAccept} />
          <IconButton
            icon={XIcon}
            label="Decline request"
            onPress={trailing.onDecline}
            variant="row"
          />
        </View>
      );
    case "sent":
      return <Button label="Cancel" variant="text" size={36} onPress={trailing.onCancel} />;
    case "invite":
      return <Button label="Invite" variant="outline" size={36} onPress={trailing.onInvite} />;
    case "status":
      return (
        <Text
          style={[
            typography.subheadline,
            { color: theme.colors.textSecondary, paddingEnd: space[2] },
          ]}
        >
          {trailing.status}
        </Text>
      );
    case "remove":
      return <IconButton icon={XIcon} label="Remove" onPress={trailing.onRemove} variant="row" />;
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
      trailing={trailing && <Trailing trailing={trailing} />}
      minHeight={60}
      onPress={trailing?.kind === "link" ? trailing.onPress : undefined}
    />
  );
}

const styles = StyleSheet.create({
  trailingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: space[1],
  },
});
