import { StyleSheet, Text, View } from "react-native";

import PressableBase from "../primitives/PressableBase";
import { fontWeight, size, space, typography, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

type FilterOption<T extends string> = {
  value: T;
  label: string;
};

type Styles = ReturnType<typeof createStyles>;

function FilterTab({
  label,
  active,
  onPress,
  styles,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
  styles: Styles;
}) {
  return (
    <PressableBase
      style={[styles.tab, active && styles.tabSelected]}
      onPress={onPress}
      role="tab"
      aria-selected={active}
    >
      <Text style={[styles.label, active && styles.labelSelected]}>{label}</Text>
    </PressableBase>
  );
}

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
      {options.map((option) => (
        <FilterTab
          key={option.value}
          label={option.label}
          active={option.value === selected}
          onPress={() => onChange(option.value)}
          styles={styles}
        />
      ))}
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
