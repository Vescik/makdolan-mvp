import { StyleSheet, Text, TextProps } from "react-native";

import { colors, typography } from "./tokens";

export function Title({ style, ...props }: TextProps) {
  return <Text {...props} style={[styles.title, style]} />;
}

export function Subtitle({ style, ...props }: TextProps) {
  return <Text {...props} style={[styles.subtitle, style]} />;
}

export function BodyText({ style, ...props }: TextProps) {
  return <Text {...props} style={[styles.body, style]} />;
}

export function Label({ style, ...props }: TextProps) {
  return <Text {...props} style={[styles.label, style]} />;
}

const styles = StyleSheet.create({
  title: {
    color: colors.ink,
    fontSize: typography.display.fontSize,
    fontWeight: typography.display.fontWeight,
    lineHeight: typography.display.lineHeight
  },
  subtitle: {
    color: colors.inkSoft,
    fontSize: typography.heading.fontSize,
    lineHeight: typography.heading.lineHeight
  },
  body: {
    color: colors.ink,
    fontSize: typography.body.fontSize,
    lineHeight: typography.body.lineHeight
  },
  label: {
    color: colors.ink,
    fontSize: typography.small.fontSize,
    fontWeight: "700",
    marginBottom: 6
  }
});
