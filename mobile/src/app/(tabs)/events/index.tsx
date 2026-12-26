import { FlatList, Text } from "react-native";

import { ListHeader, Screen } from "@/components";
import { useScreenPadding } from "@/hooks/useScreenPadding";
import { useTheme } from "@/theme";

export default function EventsScreen() {
  const theme = useTheme();
  const { paddingBottom } = useScreenPadding();

  // List screen pattern: Screen list + FlatList + ListHeader. See COMPONENTS.md, Screen. (Remove this comment)
  return (
    <Screen list>
      <FlatList
        // TODO: events from the API
        data={[]}
        ListHeaderComponent={
          <ListHeader glow>
            {/* TODO: replace with LargeTitleHeader ("Events", Create button) */}
            <Text style={{ color: theme.colors.textPrimary }}>Events</Text>
          </ListHeader>
        }
        contentContainerStyle={{ paddingBottom }}
      />
    </Screen>
  );
}
