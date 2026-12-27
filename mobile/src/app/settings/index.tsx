import { Text, View } from "react-native";
import { useRouter } from "expo-router";

import { Button, NavBar, Screen } from "@/components";
import { space, useTheme } from "@/theme";

export default function SettingsScreen() {
  const theme = useTheme();
  const router = useRouter();

  return (
    <Screen scroll header={<NavBar title="Settings" />}>
      {/* TODO: Settings groups (Email, Password, Google account, Profile) */}
      <Text style={{ color: theme.colors.textPrimary }}>Settings</Text>

      {__DEV__ && (
        <View style={{ padding: space[4] }}>
          <Button
            label="Component samples (dev only)"
            variant="outline"
            onPress={() => router.push("/dev")}
          />
        </View>
      )}
    </Screen>
  );
}
