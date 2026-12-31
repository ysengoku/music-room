import { CheckIcon, XIcon } from "phosphor-react-native";
import { StyleSheet, Text, View } from "react-native";

import { fontWeight, iconSize, space, typography, useTheme, type Theme } from "@/theme";
import { useThemedStyles } from "@/hooks";

const GAP = 6;

export type PasswordRule = {
  label: string;
  met: boolean;
  hint?: string;
};
type Styles = ReturnType<typeof createStyles>;

function RuleRow({
  met,
  message,
  hint,
  styles,
  colors,
}: {
  met: boolean;
  message: string;
  hint?: string;
  styles: Styles;
  colors: Pick<Theme["colors"], "successText" | "dangerText">;
}) {
  return (
    <View style={styles.ruleRow}>
      {met ? (
        <CheckIcon size={iconSize.label} color={colors.successText} />
      ) : (
        <XIcon size={iconSize.label} color={colors.dangerText} />
      )}
      <View>
        <Text
          style={met ? styles.met : styles.notMet}
          aria-label={`${message} ${met ? "(done)" : "(not yet)"}`}
        >
          {message}
        </Text>
        {!met && !!hint && <Text style={styles.hint}>{hint}</Text>}
      </View>
    </View>
  );
}

export default function PasswordChecklist({ rules }: { rules: PasswordRule[] }) {
  const theme = useTheme();
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.list} aria-live="polite">
      {rules.map((rule) => (
        <RuleRow
          key={rule.label}
          met={rule.met}
          message={rule.label}
          hint={rule.hint}
          styles={styles}
          colors={theme.colors}
        />
      ))}
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    list: {
      marginTop: space[1],
      gap: GAP,
    },
    ruleRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: space[1],
    },
    met: {
      ...typography.footnote,
      color: theme.colors.textSecondary,
    },
    notMet: {
      ...typography.footnote,
      color: theme.colors.textPrimary,
      fontWeight: fontWeight.semibold,
    },
    hint: {
      ...typography.footnote,
      color: theme.colors.textSecondary,
    },
  });
