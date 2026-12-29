import { CheckIcon, DotsSixVerticalIcon, TrashIcon } from "phosphor-react-native";
import { StyleSheet, Text, View } from "react-native";

import Artwork from "./Artwork";
import Button from "../buttons/Button";
import IconButton from "../buttons/IconButton";
import ListRow from "../primitives/ListRow";
import PressableBase from "../primitives/PressableBase";
import VoteButton from "../buttons/VoteButton";
import { useThemedStyles } from "@/hooks";
import { iconSize, radius, size, space, typography, useTheme, type Theme } from "@/theme";

type TrackRowTrailing =
  | { kind: "vote"; voted: boolean; voteCount: number; onPress: () => void }
  | { kind: "edit"; onRemove: () => void; onDragStart: () => void }
  | { kind: "add"; inList: boolean; onAdd: () => void };

function Trailing({ trailing, name }: { trailing: TrackRowTrailing; name: string }) {
  const theme = useTheme();
  const styles = useThemedStyles(createStyles);

  switch (trailing.kind) {
    case "vote":
      return (
        <VoteButton
          voted={trailing.voted}
          voteCount={trailing.voteCount}
          onPress={trailing.onPress}
        />
      );
    case "edit":
      return (
        <View style={styles.trailingRow}>
          <IconButton
            icon={TrashIcon}
            label={`Remove ${name}`}
            onPress={trailing.onRemove}
            variant="row"
          />
          <PressableBase
            style={styles.dragHandle}
            onPressIn={trailing.onDragStart}
            aria-label={`Reorder ${name}`}
          >
            <DotsSixVerticalIcon size={iconSize.xs} color={theme.colors.textSecondary} />
          </PressableBase>
        </View>
      );
    case "add":
      return trailing.inList ? (
        <View style={styles.inListRow}>
          <CheckIcon size={iconSize.xxs} color={theme.colors.textSecondary} />
          <Text style={styles.inList}>In list</Text>
        </View>
      ) : (
        <Button
          label="Add"
          variant="outline"
          size={36}
          onPress={trailing.onAdd}
          accessibilityLabel={`Add ${name}`}
        />
      );
  }
}

export default function TrackRow({
  name,
  artist,
  image,
  trailing,
  highlighted,
}: {
  name: string;
  artist: string;
  image?: string;
  trailing?: TrackRowTrailing;
  highlighted?: boolean;
}) {
  return (
    <ListRow
      leading={<Artwork size={48} image={image} icon="musicNote" />}
      title={name}
      subtitle={artist}
      trailing={trailing && <Trailing trailing={trailing} name={name} />}
      highlighted={highlighted}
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
    dragHandle: {
      width: size.hit,
      height: size.hit,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius.pill,
    },
    inListRow: {
      flexDirection: "row",
      alignItems: "center",
      paddingEnd: space[2],
      gap: space[1],
    },
    inList: {
      ...typography.subheadline,
      color: theme.colors.textSecondary,
      paddingEnd: space[2],
    },
  });
