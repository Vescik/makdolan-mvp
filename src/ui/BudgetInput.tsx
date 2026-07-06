import { StyleSheet, TextInput, View } from "react-native";

import { BodyText, Label } from "./ScreenText";
import { Chip } from "./Chip";
import { colors, radii, spacing, typography } from "./tokens";

type BudgetInputProps = {
  value: string;
  onChangeText: (value: string) => void;
  error: string | null;
  quickValues: string[];
};

export function BudgetInput({ value, onChangeText, error, quickValues }: BudgetInputProps) {
  return (
    <View style={styles.wrapper}>
      <Label>Budżet</Label>
      <View style={[styles.inputShell, error && styles.invalidInput]}>
        <TextInput
          accessibilityLabel="Kwota budżetu w złotych"
          inputMode="decimal"
          onChangeText={onChangeText}
          placeholder="35"
          placeholderTextColor={colors.inkSoft}
          style={styles.input}
          value={value}
        />
        <BodyText style={styles.currency}>zł</BodyText>
      </View>
      {error ? (
        <BodyText accessibilityLiveRegion="polite" style={styles.errorText}>
          {error}
        </BodyText>
      ) : null}
      <View style={styles.quickChips}>
        {quickValues.map((quickValue) => (
          <Chip
            accessibilityLabel={`Ustaw budżet ${quickValue} zł`}
            accessibilityState={{ selected: value === quickValue }}
            key={quickValue}
            label={`${quickValue} zł`}
            onPress={() => onChangeText(quickValue)}
            selected={value === quickValue}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.xs
  },
  inputShell: {
    alignItems: "center",
    backgroundColor: colors.surfaceRaised,
    borderColor: colors.hairline,
    borderRadius: radii.lg,
    borderWidth: 1,
    flexDirection: "row",
    minHeight: 82,
    paddingHorizontal: spacing.md
  },
  invalidInput: {
    backgroundColor: colors.dangerSoft,
    borderColor: colors.danger
  },
  input: {
    color: colors.ink,
    flex: 1,
    fontSize: typography.display.fontSize,
    fontWeight: "800",
    lineHeight: typography.display.lineHeight,
    minWidth: 0,
    paddingVertical: spacing.sm
  },
  currency: {
    color: colors.inkSoft,
    fontWeight: "800"
  },
  quickChips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs,
    paddingTop: spacing.xs
  },
  errorText: {
    color: colors.danger
  }
});
