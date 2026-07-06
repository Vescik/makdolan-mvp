import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

import { AppShell } from "../ui/AppShell";
import { BudgetInput } from "../ui/BudgetInput";
import { Button } from "../ui/Button";
import { Panel } from "../ui/Panel";
import { BodyText, Label, Subtitle, Title } from "../ui/ScreenText";
import { colors, spacing } from "../ui/tokens";
import { validateBudgetInput } from "./budgetValidation";

const QUICK_BUDGETS = ["20", "30", "35", "50"];

export function HomeBudgetScreen() {
  const [budget, setBudget] = useState("35");
  const [budgetError, setBudgetError] = useState<string | null>(null);

  function updateBudget(value: string) {
    setBudget(value);
    setBudgetError(null);
  }

  function continueToPreferences() {
    const validation = validateBudgetInput(budget);

    if (!validation.isValid) {
      setBudgetError(validation.message);
      return;
    }

    router.push({
      pathname: "/preferences",
      params: {
        budget: validation.normalizedInput,
        location: "Rzeszow"
      }
    });
  }

  return (
    <AppShell>
      <View style={styles.hero}>
        <BodyText style={styles.eyebrow}>Makdolan · Rzeszów MVP</BodyText>
        <Title>Ile dziś wydajesz?</Title>
        <Subtitle>Wpisz budżet, a pokażemy krótką listę prostych propozycji z kontrolowanych danych testowych.</Subtitle>
      </View>

      <Panel accent>
        <BudgetInput error={budgetError} onChangeText={updateBudget} quickValues={QUICK_BUDGETS} value={budget} />
      </Panel>

      <Panel>
        <Label>Rynek testowy</Label>
        <BodyText style={styles.marketName}>Rzeszów</BodyText>
        <BodyText>Na razie pokazujemy tylko lokalne dane testowe. Bez dostawy, zamawiania i ukrytych opłat.</BodyText>
      </Panel>

      <Button
        accessibilityLabel="Dalej do wyboru preferencji"
        label="Dalej: wybierz ochotę"
        onPress={continueToPreferences}
      />

      <BodyText style={styles.note}>Ceny są szacunkowe i mogą różnić się zależnie od lokalu.</BodyText>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  hero: {
    gap: spacing.xs
  },
  eyebrow: {
    color: colors.accentPress,
    fontWeight: "800"
  },
  marketName: {
    fontWeight: "800"
  },
  note: {
    color: colors.inkSoft
  }
});
