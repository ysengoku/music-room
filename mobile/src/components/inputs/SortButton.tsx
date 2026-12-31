import { CaretDownIcon, CheckIcon } from "phosphor-react-native";
import { StyleSheet, Text } from "react-native";
import { useState } from "react";

import ModalCard from "../primitives/ModalCard";
import PressableBase from "../primitives/PressableBase";
import { iconSize, size, space, typography, useTheme, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

type SortOption<T extends string> = {
  value: T;
  label: string;
};

const MENU_WIDTH = 240;

export default function SortButton<T extends string>({
  options,
  selected,
  onChange,
}: {
  options: SortOption<T>[];
  selected: T;
  onChange: (value: T) => void;
}) {
  const theme = useTheme();
  const styles = useThemedStyles(createStyles);
  const [open, setOpen] = useState(false);

  const current = options.find((option) => option.value === selected);

  function select(value: T) {
    setOpen(false);
    if (value !== selected) {
      onChange(value);
    }
  }

  return (
    <>
      <PressableBase
        style={styles.button}
        onPress={() => setOpen(true)}
        aria-label={`Sort by ${current?.label}`}
      >
        <Text style={styles.current}>{current?.label}</Text>
        <CaretDownIcon size={iconSize.label} color={theme.colors.textSecondary} />
      </PressableBase>

      <ModalCard
        visible={open}
        onClose={() => setOpen(false)}
        style={styles.menu}
        role="radiogroup"
        aria-label="Sort by"
      >
        {options.map((option) => (
          <PressableBase
            key={option.value}
            style={styles.option}
            onPress={() => select(option.value)}
            role="radio"
            aria-checked={option.value === selected}
            pressedEffect="fill"
          >
            <Text style={styles.optionLabel}>{option.label}</Text>
            {option.value === selected && (
              <CheckIcon size={iconSize.label} color={theme.colors.brand} />
            )}
          </PressableBase>
        ))}
      </ModalCard>
    </>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    button: {
      flexDirection: "row",
      alignItems: "center",
      gap: space[1],
      minHeight: size.hit,
    },
    current: {
      ...typography.subheadline,
      color: theme.colors.textSecondary,
    },
    menu: {
      width: MENU_WIDTH,
      paddingVertical: space[2],
    },
    option: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      minHeight: size.hit,
      paddingHorizontal: space[6],
    },
    optionLabel: {
      ...typography.body,
      color: theme.colors.textPrimary,
    },
  });
