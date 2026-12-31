import { EyeIcon, EyeSlashIcon } from "phosphor-react-native";
import { useState } from "react";

import FieldInput from "../primitives/FieldInput";
import FieldLayout from "../primitives/FieldLayout";
import IconButton from "../buttons/IconButton";
import InputFrame from "../primitives/InputFrame";
import { size } from "@/theme";
import { useInputFocus } from "@/hooks";
import { fieldLabel } from "@/utils";

export default function PasswordField({
  label,
  error,
  value,
  onChangeText,
  autoComplete,
  returnKeyType,
  onSubmitEditing,
}: {
  label: string;
  error?: string;
  value: string;
  onChangeText: (text: string) => void;
  autoComplete: "current-password" | "new-password";
  returnKeyType?: "next" | "done";
  onSubmitEditing?: () => void;
}) {
  const { focused, handlers } = useInputFocus();
  const [hidden, setHidden] = useState(true);

  return (
    <FieldLayout label={label} error={error}>
      <InputFrame
        height={size.button}
        error={!!error}
        focused={focused}
        trailing={
          <IconButton
            icon={hidden ? EyeIcon : EyeSlashIcon}
            label={hidden ? "Show password" : "Hide password"}
            onPress={() => setHidden(!hidden)}
            variant="row"
          />
        }
      >
        <FieldInput
          value={value}
          onChangeText={onChangeText}
          autoComplete={autoComplete}
          returnKeyType={returnKeyType}
          onSubmitEditing={onSubmitEditing}
          secureTextEntry={hidden}
          autoCapitalize="none"
          autoCorrect={false}
          {...handlers}
          aria-label={fieldLabel(label, error)}
        />
      </InputFrame>
    </FieldLayout>
  );
}
