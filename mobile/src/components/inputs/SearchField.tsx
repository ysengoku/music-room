import { MagnifyingGlassIcon, XIcon } from "phosphor-react-native";

import FieldInput from "../primitives/FieldInput";
import IconButton from "../buttons/IconButton";
import InputFrame from "../primitives/InputFrame";
import { iconSize, size, useTheme } from "@/theme";
import { useInputFocus } from "@/hooks";

export default function SearchField({
  value,
  placeholder,
  onChangeText,
}: {
  value: string;
  placeholder: string;
  onChangeText: (text: string) => void;
}) {
  const theme = useTheme();
  const { focused, handlers } = useInputFocus();

  return (
    <InputFrame
      height={size.hit}
      shape="pill"
      focused={focused}
      leading={<MagnifyingGlassIcon size={iconSize.sm} color={theme.colors.textSecondary} />}
      trailing={
        !!value && (
          <IconButton
            icon={XIcon}
            label="Clear search"
            onPress={() => onChangeText("")}
            variant="chip"
          />
        )
      }
    >
      <FieldInput
        {...handlers}
        value={value}
        placeholder={placeholder}
        onChangeText={onChangeText}
        aria-label={placeholder}
      />
    </InputFrame>
  );
}
