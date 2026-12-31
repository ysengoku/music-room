import { StyleSheet, TextInput, type TextInputProps } from "react-native";

import { space, typography, useTheme, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";
import { INPUT_HORIZONTAL_PADDING } from "./InputFrame";

// TextInput for use inside InputFrame. Its background stays transparent: InputFrame draws it.
export default function FieldInput({ style, ...props }: TextInputProps) {
  const theme = useTheme();
  const styles = useThemedStyles(createStyles);

  return (
    <TextInput
      placeholderTextColor={theme.colors.textSecondary}
      {...props}
      style={[styles.input, props.multiline && styles.multiline, style]}
    />
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    input: {
      flex: 1,
      alignSelf: "stretch",
      paddingHorizontal: INPUT_HORIZONTAL_PADDING,
      backgroundColor: "transparent",
      ...typography.body,
      color: theme.colors.textPrimary,
    },
    multiline: {
      paddingVertical: space[3],
      textAlignVertical: "top",
    },
  });
