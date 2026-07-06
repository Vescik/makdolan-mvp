import { ReactNode } from "react";
import { StyleSheet, View, ViewStyle } from "react-native";

import { colors, radii, shadows, spacing } from "./tokens";

type PanelProps = {
  children: ReactNode;
  accent?: boolean;
  style?: ViewStyle;
};

export function Panel({ children, accent = false, style }: PanelProps) {
  return <View style={[styles.panel, accent && styles.accentPanel, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  panel: {
    ...shadows.card,
    backgroundColor: colors.surfaceRaised,
    borderColor: colors.hairline,
    borderRadius: radii.lg,
    borderWidth: 1,
    gap: spacing.sm,
    padding: spacing.md
  },
  accentPanel: {
    backgroundColor: colors.accentSoft,
    borderColor: colors.accent
  }
});
