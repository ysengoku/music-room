import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { useId } from "react";

import Button from "../buttons/Button";
import { radius, space, typography, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

const CARD_WIDTH = 320;
const BACKDROP_COLOR = "rgba(0,0,0,0.6)";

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
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={cancel.onCancel}
    >
      <Pressable style={styles.backdrop} onPress={cancel.onCancel} focusable={false} aria-hidden />
      <View style={styles.container}>
        <View style={styles.card} role="alertdialog" aria-modal aria-labelledby={titleId}>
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
        </View>
      </View>
    </Modal>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    backdrop: {
      ...StyleSheet.absoluteFill,
      backgroundColor: BACKDROP_COLOR,
    },
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      pointerEvents: "box-none",
    },
    card: {
      width: CARD_WIDTH,
      backgroundColor: theme.colors.bgSurface,
      borderRadius: radius.xl,
      padding: space[6],
      boxShadow: theme.shadow.sheet,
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
