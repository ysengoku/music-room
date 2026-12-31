import { StyleSheet, Text, View } from "react-native";
import { useId } from "react";

import Button from "../buttons/Button";
import ModalCard from "../primitives/ModalCard";
import { space, typography, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

const CARD_WIDTH = 320;

export default function ConfirmDialog({
  title,
  message,
  cancel,
  confirm,
  visible,
}: {
  title: string;
  message: string;
  cancel: { label: string; onCancel: () => void };
  confirm: { label: string; variant: "primary" | "destructive"; onConfirm: () => void };
  visible: boolean;
}) {
  const styles = useThemedStyles(createStyles);
  const titleId = useId();

  return (
    <ModalCard
      visible={visible}
      onClose={cancel.onCancel}
      style={styles.card}
      role="alertdialog"
      aria-modal
      aria-labelledby={titleId}
    >
      <Text id={titleId} style={styles.title}>
        {title}
      </Text>
      <Text style={styles.message}>{message}</Text>
      <View style={styles.buttonsRow}>
        <View style={styles.buttonCell}>
          <Button label={cancel.label} variant="outline" size={44} onPress={cancel.onCancel} />
        </View>
        <View style={styles.buttonCell}>
          <Button
            label={confirm.label}
            variant={confirm.variant}
            size={44}
            onPress={confirm.onConfirm}
          />
        </View>
      </View>
    </ModalCard>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      width: CARD_WIDTH,
      padding: space[6],
    },
    title: {
      ...typography.title3,
      color: theme.colors.textPrimary,
    },
    message: {
      ...typography.subheadline,
      color: theme.colors.textSecondary,
      marginTop: space[3],
    },
    buttonsRow: {
      flexDirection: "row",
      marginTop: space[4],
      gap: space[2],
    },
    buttonCell: {
      flex: 1,
    },
  });
