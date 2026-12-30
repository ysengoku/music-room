import { StyleSheet, Text, View } from "react-native";
import { useEffect, useState } from "react";

import PressableBase from "../primitives/PressableBase";
import { fontWeight, size, typography, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";
import { formatCountdown } from "@/utils";

export default function ResendButton({
  availableAt,
  onResend,
  message,
}: {
  availableAt: Date;
  onResend: () => void;
  message?: string;
}) {
  const styles = useThemedStyles(createStyles);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const remaining = Math.max(0, Math.ceil((availableAt.getTime() - now) / 1000));
  const timeText = remaining > 0 ? `Resend in ${formatCountdown(remaining)}` : "Resend";
  const hitSlop = (size.hit - typography.footnote.lineHeight) / 2;

  return (
    <View style={styles.container}>
      {!!message && <Text style={styles.text}>{`${message} `}</Text>}
      <PressableBase
        onPress={onResend}
        disabled={remaining > 0}
        hitSlop={{ top: hitSlop, bottom: hitSlop }}
      >
        <Text style={[styles.timer, remaining === 0 && styles.available]}>{timeText}</Text>
      </PressableBase>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
    },
    text: {
      ...typography.footnote,
      color: theme.colors.textSecondary,
    },
    timer: {
      ...typography.footnote,
      color: theme.colors.textSecondary,
      fontWeight: fontWeight.semibold,
    },
    available: {
      color: theme.colors.brandText,
    },
  });
