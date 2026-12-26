import { GearIcon } from "phosphor-react-native";
import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";

import IconButton from "@/components/IconButton";
import Screen from "@/components/Screen";
import { space, useTheme } from "@/theme";

export default function ProfileScreen() {
  const theme = useTheme();
  const router = useRouter();
  return (
    <Screen glow scroll>
      <View style={styles.settingsButton}>
        <IconButton icon={GearIcon} label="Settings" onPress={() => router.push("/settings")} />
      </View>
      <Text style={{ color: theme.colors.textPrimary }}>Profile</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  settingsButton: {
    alignItems: "flex-end",
    paddingStart: space[2],
    paddingEnd: space[2],
  },
});
