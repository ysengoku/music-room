import type { TextInputProps } from "react-native";

import FieldInput from "../primitives/FieldInput";
import FieldLayout from "../primitives/FieldLayout";
import InputFrame from "../primitives/InputFrame";
import { size, space, typography } from "@/theme";
import { useInputFocus } from "@/hooks";
import { fieldLabel } from "@/utils";

const MULTILINE_HEIGHT = typography.body.lineHeight * 3 + space[3] * 2;

export default function TextField({
  label,
  error,
  value,
  multiline,
  maxLength,
  ...props
}: {
  label: string;
  error?: string;
} & TextInputProps) {
  const { focused, handlers } = useInputFocus();
  const counter =
    multiline && maxLength ? `${!value ? "0" : value.length}/${maxLength}` : undefined;

  return (
    <FieldLayout label={label} error={error} counter={counter}>
      <InputFrame
        height={multiline ? MULTILINE_HEIGHT : size.button}
        error={!!error}
        focused={focused}
      >
        <FieldInput
          {...props}
          {...handlers}
          value={value}
          multiline={multiline}
          maxLength={maxLength}
          aria-label={fieldLabel(label, error)}
        />
      </InputFrame>
    </FieldLayout>
  );
}
