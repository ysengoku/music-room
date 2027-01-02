import { StyleSheet, Text, View } from "react-native";

import PressableBase from "../primitives/PressableBase";
import { fontWeight, size, space, typography, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

type FilterOption<T extends string> = {
  value: T;
  label: string;
};

export default function FilterTabs<T extends string>({
  options,
  selected,
  onChange,
}: {
  options: FilterOption<T>[];
  selected: T;
  onChange: (value: T) => void;
}) {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.container} role="tablist">
      {options.map((option) => {
        const active = option.value === selected;

        return (
          <PressableBase
            key={option.value}
            style={[styles.tab, active && styles.tabSelected]}
            onPress={() => onChange(option.value)}
            role="tab"
            aria-selected={active}
          >
            <Text style={[styles.label, active && styles.labelSelected]}>{option.label}</Text>
          </PressableBase>
        );
      })}
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      height: size.hit,
      flexDirection: "row",
      gap: space[5],
    },
    tab: {
      justifyContent: "center",
      paddingTop: 2,
      borderBottomWidth: 2,
      borderBottomColor: "transparent",
    },
    tabSelected: {
      borderBottomColor: theme.colors.brand,
    },
    label: {
      ...typography.subheadline,
      color: theme.colors.textSecondary,
    },
    labelSelected: {
      color: theme.colors.textPrimary,
      fontWeight: fontWeight.semibold,
    },
  });
