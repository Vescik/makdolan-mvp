import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { StyleSheet, View } from "react-native";

import { defaultSearchInput } from "../domain/recommendations/scoring";
import { formatPreferenceTag } from "../domain/recommendations/tagLabels";
import { PreferenceTag } from "../domain/recommendations/types";
import { AppShell } from "../ui/AppShell";
import { Button } from "../ui/Button";
import { Chip } from "../ui/Chip";
import { Panel } from "../ui/Panel";
import { BodyText, Subtitle, Title } from "../ui/ScreenText";
import { colors, spacing } from "../ui/tokens";

const PREFERENCE_OPTIONS: PreferenceTag[] = [
  "chicken",
  "burger",
  "pizza",
  "kebab",
  "vegetarian",
  "small",
  "filling",
  "quick"
];

export function PreferencesScreen() {
  const params = useLocalSearchParams<{ budget?: string }>();
  const [selectedTags, setSelectedTags] = useState<PreferenceTag[]>([]);
  const budget = params.budget ?? `${defaultSearchInput.budgetAmount}`;

  const selectedCsv = useMemo(() => selectedTags.join(","), [selectedTags]);

  function toggleTag(tag: PreferenceTag) {
    setSelectedTags((current) =>
      current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag]
    );
  }

  return (
    <AppShell>
      <View style={styles.header}>
        <BodyText style={styles.budgetLine}>Budżet: {budget} zł · Rzeszów</BodyText>
        <Title>Na co masz ochotę?</Title>
        <Subtitle>
          Wybierz kilka prostych preferencji albo zostaw pusto, żeby zobaczyć wszystkie propozycje w budżecie.
        </Subtitle>
      </View>

      <Panel>
        <BodyText style={styles.panelTitle}>Typ jedzenia albo sytuacja</BodyText>
        <View style={styles.grid}>
          {PREFERENCE_OPTIONS.map((tag) => {
            const selected = selectedTags.includes(tag);
            const label = formatPreferenceTag(tag);
            return (
              <Chip
                accessibilityLabel={`Preferencja: ${label}`}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: selected }}
                key={tag}
                label={label}
                onPress={() => toggleTag(tag)}
                selected={selected}
              />
            );
          })}
        </View>
      </Panel>

      <Button
        label="Pokaż propozycje"
        onPress={() =>
          router.push({
            pathname: "/results",
            params: {
              budget,
              location: "Rzeszow",
              preferences: selectedCsv
            }
          })
        }
      />
    </AppShell>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: spacing.xs
  },
  budgetLine: {
    color: colors.accentPress,
    fontWeight: "800"
  },
  panelTitle: {
    fontWeight: "800"
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs
  }
});
