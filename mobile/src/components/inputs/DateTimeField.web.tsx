import FieldLayout from "../primitives/FieldLayout";
import InputFrame, { INPUT_HORIZONTAL_PADDING } from "../primitives/InputFrame";
import { size, typography, type Theme } from "@/theme";
import { useInputFocus, useThemedStyles } from "@/hooks";
import { fieldLabel } from "@/utils";

// "YYYY-MM-DDTHH:mm" in local time, the format datetime-local uses.
function toInputValue(date: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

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
  const inputStyle = useThemedStyles(createInputStyle);
  const { focused, handlers } = useInputFocus();

  return (
    <FieldLayout label={label} error={error}>
      <InputFrame height={size.button} error={!!error} focused={focused}>
        <input
          type="datetime-local"
          value={toInputValue(date)}
          onChange={(event) => {
            if (event.target.value) {
              onChange(new Date(event.target.value));
            }
          }}
          {...handlers}
          aria-label={fieldLabel(label, error)}
          style={inputStyle}
        />
      </InputFrame>
    </FieldLayout>
  );
}

const createInputStyle = (theme: Theme): React.CSSProperties => ({
  flex: 1,
  alignSelf: "stretch",
  minWidth: 0,
  padding: `0 ${INPUT_HORIZONTAL_PADDING}px`,
  border: "none",
  outline: "none",
  background: "transparent",
  color: theme.colors.textPrimary,
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  fontSize: typography.body.fontSize,
  colorScheme: theme.scheme,
});
