import {
  AccessibilityRole,
  AccessibilityState,
  Pressable,
  StyleSheet,
  Text,
  View,
  ViewStyle
} from "react-native";

import { colors, radii, spacing, typography } from "./tokens";

type ChipTone = "neutral" | "fit" | "accent" | "over";

type ChipProps = {
  label: string;
  selected?: boolean;
  tone?: ChipTone;
  onPress?: () => void;
  accessibilityLabel?: string;
  accessibilityRole?: AccessibilityRole;
  accessibilityState?: AccessibilityState;
  style?: ViewStyle;
};

export function Chip({
  label,
  selected = false,
  tone = "neutral",
  onPress,
  accessibilityLabel,
  accessibilityRole,
  accessibilityState,
  style
}: ChipProps) {
  const chipStyle = [
    styles.chip,
    tone === "fit" && styles.fitChip,
    tone === "accent" && styles.accentChip,
    tone === "over" && styles.overChip,
    selected && styles.selectedChip,
    style
  ];
  const textStyle = [
    styles.text,
    tone === "fit" && styles.fitText,
    tone === "accent" && styles.accentText,
    tone === "over" && styles.overText,
    selected && styles.selectedText
  ];

  if (!onPress) {
    return (
      <View style={chipStyle}>
        <Text style={textStyle}>{label}</Text>
      </View>
    );
  }

  return (
    <Pressable
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityRole={accessibilityRole ?? "button"}
      accessibilityState={accessibilityState}
      onPress={onPress}
      style={({ pressed }) => [chipStyle, pressed && styles.pressed]}
    >
      <Text style={textStyle}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    alignItems: "center",
    backgroundColor: colors.surfaceRaised,
    borderColor: colors.hairline,
    borderRadius: radii.pill,
    borderWidth: 1,
    justifyContent: "center",
    minHeight: 44,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs
  },
  selectedChip: {
    backgroundColor: colors.ink,
    borderColor: colors.ink
  },
  fitChip: {
    backgroundColor: colors.fitSoft,
    borderColor: colors.fit
  },
  accentChip: {
    backgroundColor: colors.accentSoft,
    borderColor: colors.accent
  },
  overChip: {
    backgroundColor: colors.overSoft,
    borderColor: colors.over
  },
  text: {
    color: colors.ink,
    fontSize: typography.small.fontSize,
    fontWeight: "700",
    lineHeight: typography.small.lineHeight
  },
  selectedText: {
    color: colors.white
  },
  fitText: {
    color: colors.ink
  },
  accentText: {
    color: colors.accentPress
  },
  overText: {
    color: colors.ink
  },
  pressed: {
    opacity: 0.76
  }
});
