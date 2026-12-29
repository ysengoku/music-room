import { StyleSheet, Text, View } from "react-native";

import Button from "../buttons/Button";
import { size, space, typography, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

type SectionHeaderProps = {
  label: string;
} & (
  | {
      onSeeAll?: () => void;
      caption?: never;
    }
  | {
      onSeeAll?: never;
      caption?: string;
    }
);

export default function SectionHeader({ label, onSeeAll, caption }: SectionHeaderProps) {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={[styles.container, onSeeAll && styles.containerWithLink]}>
      <Text style={styles.label}>{label}</Text>
      {onSeeAll && <Button variant="text" size={36} label="See all" onPress={onSeeAll} />}
      {caption && <Text style={styles.caption}>{caption}</Text>}
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      paddingEnd: space[2],
      gap: space[3],
    },
    containerWithLink: {
      minHeight: size.hit,
    },
    label: {
      ...typography.labelCaps,
      flex: 1,
      paddingLeft: space[4],
      color: theme.colors.textSecondary,
    },
    caption: {
      ...typography.footnote,
      paddingRight: space[2],
      color: theme.colors.textSecondary,
    },
  });
