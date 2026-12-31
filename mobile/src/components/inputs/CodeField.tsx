import { Platform, StyleSheet } from "react-native";

import FieldInput from "../primitives/FieldInput";
import FieldLayout from "../primitives/FieldLayout";
import InputFrame from "../primitives/InputFrame";
import { fontWeight, typography } from "@/theme";
import { useInputFocus } from "@/hooks";
import { fieldLabel } from "@/utils";

const LABEL = "Verification code";
const FIELD_HEIGHT = 56;
const CODE_LENGTH = 6;

export default function CodeField({
  value,
  onChangeText,
  error,
}: {
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
}) {
  const { focused, handlers } = useInputFocus();

  return (
    <FieldLayout error={error}>
      <InputFrame height={FIELD_HEIGHT} error={!!error} focused={focused}>
        <FieldInput
          value={value}
          onChangeText={(text) => onChangeText(text.replace(/\D/g, ""))}
          inputMode="numeric"
          autoComplete={Platform.OS === "android" ? "sms-otp" : "one-time-code"}
          textContentType="oneTimeCode"
          {...handlers}
          maxLength={CODE_LENGTH}
          aria-label={fieldLabel(LABEL, error)}
          style={styles.code}
        />
      </InputFrame>
    </FieldLayout>
  );
}

const styles = StyleSheet.create({
  code: {
    ...typography.title2,
    fontWeight: fontWeight.semibold,
    letterSpacing: typography.title2.fontSize * 0.2,
  },
});
