import { CalendarBlankIcon } from "phosphor-react-native";
import DateTimePicker, { DateTimePickerAndroid } from "@react-native-community/datetimepicker";
import { Platform, StyleSheet, Text } from "react-native";
import { useState } from "react";

import Button from "../buttons/Button";
import FieldLayout from "../primitives/FieldLayout";
import InputFrame, { INPUT_HORIZONTAL_PADDING } from "../primitives/InputFrame";
import ModalCard from "../primitives/ModalCard";
import PressableBase from "../primitives/PressableBase";
import { fieldLabel, formatDateTime } from "@/utils";
import { iconSize, size, space, typography, useTheme, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

export default function DateTimeField({
  label,
  date,
  onChange,
  error,
}: {
  label: string;
  date: Date;
  onChange: (date: Date) => void;
  error?: string;
}) {
  const theme = useTheme();
  const styles = useThemedStyles(createStyles);
  const [iosOpen, setIosOpen] = useState(false);

  function open() {
    if (Platform.OS === "android") {
      openAndroid();
    } else {
      setIosOpen(true);
    }
  }

  function openAndroid() {
    DateTimePickerAndroid.open({
      value: date,
      mode: "date",
      onValueChange: (_event, pickedDate) => {
        DateTimePickerAndroid.open({
          value: pickedDate,
          mode: "time",
          onValueChange: (_event, pickedDateTime) => onChange(pickedDateTime),
        });
      },
    });
  }

  return (
    <FieldLayout label={label} error={error}>
      <InputFrame height={size.button} error={!!error}>
        <PressableBase
          style={styles.pressable}
          onPress={open}
          aria-label={`${fieldLabel(label, error)}, ${formatDateTime(date)}`}
        >
          <Text style={styles.date}>{formatDateTime(date)}</Text>
          <CalendarBlankIcon size={iconSize.label} color={theme.colors.textPrimary} />
        </PressableBase>
      </InputFrame>

      {Platform.OS === "ios" && (
        <ModalCard visible={iosOpen} onClose={() => setIosOpen(false)} style={styles.sheet}>
          <DateTimePicker
            value={date}
            mode="datetime"
            display="inline"
            themeVariant={theme.scheme}
            accentColor={theme.colors.brand}
            onValueChange={(_event, pickedDateTime) => onChange(pickedDateTime)}
          />
          <Button label="Done" size={44} onPress={() => setIosOpen(false)} />
        </ModalCard>
      )}
    </FieldLayout>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    pressable: {
      flex: 1,
      alignSelf: "stretch",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: INPUT_HORIZONTAL_PADDING,
    },
    date: {
      ...typography.body,
      color: theme.colors.textPrimary,
    },
    sheet: {
      padding: space[4],
      gap: space[4],
    },
  });
