import { Pressable, StyleSheet, Text } from "react-native";

import { colors, radii, spacing, typography } from "./tokens";

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "ghost";
  disabled?: boolean;
  accessibilityLabel?: string;
};

export function Button({ label, onPress, variant = "primary", disabled = false, accessibilityLabel }: ButtonProps) {
  return (
    <Pressable
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        variant === "secondary" && styles.secondary,
        variant === "ghost" && styles.ghost,
        variant === "primary" && styles.primary,
        pressed && !disabled && styles.pressed,
        disabled && styles.disabled
      ]}
    >
      <Text
        style={[
          styles.label,
          variant === "secondary" && styles.secondaryLabel,
          variant === "ghost" && styles.ghostLabel,
          disabled && styles.disabledLabel
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    borderRadius: radii.md,
    minHeight: 48,
    justifyContent: "center",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm
  },
  primary: {
    backgroundColor: colors.accentPress
  },
  secondary: {
    backgroundColor: colors.surfaceRaised,
    borderColor: colors.hairline,
    borderWidth: 1
  },
  ghost: {
    backgroundColor: "transparent"
  },
  label: {
    color: colors.white,
    fontSize: typography.heading.fontSize,
    fontWeight: "700"
  },
  secondaryLabel: {
    color: colors.ink
  },
  ghostLabel: {
    color: colors.accentPress
  },
  pressed: {
    opacity: 0.76
  },
  disabled: {
    backgroundColor: colors.hairline,
    borderColor: colors.hairline
  },
  disabledLabel: {
    color: colors.inkSoft
  }
});
