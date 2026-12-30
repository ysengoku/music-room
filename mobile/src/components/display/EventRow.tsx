import { CalendarBlankIcon } from "phosphor-react-native";
import { StyleSheet, Text, View } from "react-native";

import ListRow from "../primitives/ListRow";
import LiveBadge from "./LiveBadge";
import Tile from "../primitives/Tile";
import VisibilityLabel from "./VisibilityLabel";
import { formatDateTimeRange } from "@/utils";
import { space, typography, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";
import type { Visibility } from "@/types";

type EventSchedule = { start: Date; end: Date; place: string };

function Subtitle({
  schedule,
  host,
  visibility,
}: {
  schedule?: EventSchedule;
  host: string;
  visibility: Visibility;
}) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.subtitleBlock}>
      {schedule && (
        <Text
          style={styles.schedule}
          numberOfLines={1}
        >{`${formatDateTimeRange(schedule.start, schedule.end)} · ${schedule.place}`}</Text>
      )}
      <View style={styles.subtitleRow}>
        <Text style={styles.host} numberOfLines={1}>{`by ${host} ·`}</Text>
        <VisibilityLabel variant={visibility} />
      </View>
    </View>
  );
}

export default function EventRow({
  name,
  schedule,
  host,
  visibility,
  isLive,
  onPress,
}: {
  name: string;
  schedule?: EventSchedule;
  host: string;
  visibility: Visibility;
  isLive: boolean;
  onPress: () => void;
}) {
  return (
    <ListRow
      leading={<Tile size={48} icon={CalendarBlankIcon} />}
      title={name}
      badge={isLive && <LiveBadge />}
      subtitle={<Subtitle schedule={schedule} host={host} visibility={visibility} />}
      onPress={onPress}
    />
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    subtitleBlock: {
      marginTop: space[1],
    },
    subtitleRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: space[1],
    },
    schedule: {
      ...typography.subheadline,
      color: theme.colors.textSecondary,
    },
    host: {
      ...typography.footnote,
      color: theme.colors.textSecondary,
      flexShrink: 1,
    },
  });
