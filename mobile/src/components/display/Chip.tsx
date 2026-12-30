import { StyleSheet, Text, View } from "react-native";
import { XIcon } from "phosphor-react-native";

import IconButton from "../buttons/IconButton";
import { radius, size, space, typography, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

export default function Chip({ label, onRemove }: { label: string; onRemove: () => void }) {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <IconButton icon={XIcon} label={`Remove ${label}`} onPress={onRemove} variant="chip" />
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      height: size.chip,
      flexDirection: "row",
      alignItems: "center",
      paddingStart: space[4],
      paddingEnd: space[1],
      backgroundColor: theme.colors.bgSelected,
      borderRadius: radius.pill,
    },
    label: {
      ...typography.subheadline,
      color: theme.colors.textPrimary,
    },
  });
