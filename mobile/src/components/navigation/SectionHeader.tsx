import { StyleSheet, Text, View } from "react-native";

import Button from "../buttons/Button";
import { size, space, typography, useTheme } from "@/theme";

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
  const theme = useTheme();

  return (
    <View style={[styles.container, onSeeAll && styles.containerWithLink]}>
      <Text style={[typography.labelCaps, styles.label, { color: theme.colors.textSecondary }]}>
        {label}
      </Text>
      {onSeeAll && <Button variant="text" size={36} label="See all" onPress={onSeeAll} />}
      {caption && (
        <Text style={[typography.footnote, styles.caption, { color: theme.colors.textSecondary }]}>
          {caption}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: space[3],
  },
  containerWithLink: {
    minHeight: size.hit,
  },
  label: {
    flex: 1,
    paddingLeft: space[4],
  },
  caption: {
    paddingRight: space[4],
  },
});
