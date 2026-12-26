import { SectionList, Text } from "react-native";

import ListHeader from "@/components/ListHeader";
import Screen from "@/components/Screen";
import { useScreenPadding } from "@/hooks/useScreenPadding";
import { useTheme } from "@/theme";

export default function FriendsScreen() {
  const theme = useTheme();
  const { paddingBottom } = useScreenPadding();

  return (
    <Screen list>
      <SectionList
        // TODO: data from the API
        sections={[]}
        ListHeaderComponent={
          <ListHeader glow>
            {/* TODO: replace with LargeTitleHeader ("Friends") and the Find users entry */}
            <Text style={{ color: theme.colors.textPrimary }}>Friends</Text>
          </ListHeader>
        }
        contentContainerStyle={{ paddingBottom }}
      />
    </Screen>
  );
}
