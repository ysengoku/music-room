import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { XIcon } from "phosphor-react-native";

import BackButton from "./BackButton";
import IconButton from "../buttons/IconButton";
import { size, typography, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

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
  const styles = useThemedStyles(createStyles);
  const router = useRouter();
  return (
    <View style={styles.navbar}>
      {close ? (
        <IconButton icon={XIcon} label="Close" onPress={() => router.back()} />
      ) : (
        <BackButton />
      )}
      <View style={styles.navbarCenter}>
        <Text style={styles.title} numberOfLines={1} role="heading">
          {title}
        </Text>
        {subtitle && (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        )}
      </View>
      {action ?? <View style={styles.navbarSide} />}
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    navbar: {
      flexDirection: "row",
      alignItems: "center",
      minHeight: size.hit,
    },
    navbarSide: {
      width: size.hit,
    },
    navbarCenter: {
      flex: 1,
    },
    title: {
      ...typography.title3,
      textAlign: "center",
      color: theme.colors.textPrimary,
    },
    subtitle: {
      ...typography.footnote,
      textAlign: "center",
      color: theme.colors.textSecondary,
    },
  });
