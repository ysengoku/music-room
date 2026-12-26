import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { XIcon } from "phosphor-react-native";

import BackButton from "./BackButton";
import IconButton from "../buttons/IconButton";
import { size, typography, useTheme } from "@/theme";

export default function NavBar({
  title,
  subtitle,
  action,
  close,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  close?: boolean;
}) {
  const theme = useTheme();
  const router = useRouter();
  return (
    <View style={styles.navbar}>
      {close ? (
        <IconButton icon={XIcon} label="Close" onPress={() => router.back()} />
      ) : (
        <BackButton />
      )}
      <View style={styles.navbarCenter}>
        <Text
          style={[styles.navbarText, typography.title3, { color: theme.colors.textPrimary }]}
          numberOfLines={1}
          role="heading"
        >
          {title}
        </Text>
        {subtitle && (
          <Text
            style={[styles.navbarText, typography.footnote, { color: theme.colors.textSecondary }]}
            numberOfLines={1}
          >
            {subtitle}
          </Text>
        )}
      </View>
      {action ?? <View style={styles.navbarSide} />}
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: size.hit,
  },
  navbarText: {
    textAlign: "center",
  },
  navbarSide: {
    width: size.hit,
  },
  navbarCenter: {
    flex: 1,
  },
});
