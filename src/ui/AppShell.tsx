import { ReactNode } from "react";
import { ScrollView, StyleSheet, View } from "react-native";

import { colors, layout, spacing } from "./tokens";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <View style={styles.content}>{children}</View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    backgroundColor: colors.surface,
    flexGrow: 1,
    paddingHorizontal: layout.mobileMargin,
    paddingVertical: spacing.lg
  },
  content: {
    alignSelf: "center",
    gap: spacing.lg,
    maxWidth: layout.contentMaxWidth,
    width: "100%"
  }
});
