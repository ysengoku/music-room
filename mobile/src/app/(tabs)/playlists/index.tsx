import { FlatList, Text } from "react-native";

import ListHeader from "@/components/ListHeader";
import Screen from "@/components/Screen";
import { useScreenPadding } from "@/hooks/useScreenPadding";
import { useTheme } from "@/theme";

export default function PlaylistsScreen() {
  const theme = useTheme();
  const { paddingBottom } = useScreenPadding();

  // List screen pattern: Screen list + FlatList + ListHeader. See COMPONENTS.md, Screen. (Remove this comment)
  return (
    <Screen list miniPlayer>
      <FlatList
        // TODO: playlists from the API
        data={[]}
        ListHeaderComponent={
          <ListHeader glow>
            {/* TODO: replace with LargeTitleHeader ("Playlists", Create button) */}
            <Text style={{ color: theme.colors.textPrimary }}>Playlists</Text>
          </ListHeader>
        }
        contentContainerStyle={{ paddingBottom }}
      />
    </Screen>
  );
}
