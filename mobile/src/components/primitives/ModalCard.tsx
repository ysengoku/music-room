import { Modal, Pressable, StyleSheet, View, type ViewProps } from "react-native";

import { radius, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

const BACKDROP_COLOR = "rgba(0,0,0,0.6)";

// Backdrop + centered card. Tapping the backdrop, Android back and web Escape call onClose.
export default function ModalCard({
  visible,
  onClose,
  children,
  style,
  ...cardProps
}: {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
} & ViewProps) {
  const styles = useThemedStyles(createStyles);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} focusable={false} aria-hidden />
      <View style={styles.container}>
        <View style={[styles.card, style]} {...cardProps}>
          {children}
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
      backgroundColor: theme.colors.bgSurface,
      borderRadius: radius.xl,
      boxShadow: theme.shadow.sheet,
    },
  });
