import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import { mockRecommendations } from "../domain/recommendations/mockRecommendations";
import {
  defaultSearchInput,
  parsePreferenceTags,
  scoreCandidate,
  toRecommendationDetails
} from "../domain/recommendations/scoring";
import { formatPreferenceTag } from "../domain/recommendations/tagLabels";
import { AppShell } from "../ui/AppShell";
import { Chip } from "../ui/Chip";
import { Panel } from "../ui/Panel";
import { BodyText, Label, Title } from "../ui/ScreenText";
import { colors, spacing, typography } from "../ui/tokens";
import { validateBudgetInput } from "./budgetValidation";

export function RecommendationDetailsScreen() {
  const params = useLocalSearchParams<{ id?: string; budget?: string; preferences?: string }>();
  const candidate = mockRecommendations.find((item) => item.id === params.id);

  if (!candidate) {
    return (
      <AppShell>
        <Title>Nie znaleziono propozycji</Title>
        <BodyText>Ta pozycja nie jest dostępna w lokalnych danych testowych dla Rzeszowa.</BodyText>
      </AppShell>
    );
  }

  const budgetValidation = validateBudgetInput(params.budget ?? "");
  const budgetAmount = budgetValidation.isValid
    ? budgetValidation.amount
    : Math.max(defaultSearchInput.budgetAmount, candidate.menuItem.basePrice.amount);
  const result = scoreCandidate(candidate, {
    ...defaultSearchInput,
    budgetAmount,
    locationLabel: "Rzeszow",
    selectedTags: parsePreferenceTags(params.preferences)
  });
  const details = toRecommendationDetails(result);

  return (
    <AppShell>
      <View style={styles.header}>
        <Title>{details.itemName}</Title>
        <BodyText style={styles.muted}>Prosta propozycja z kontrolowanych danych testowych w Rzeszowie.</BodyText>
      </View>

      <Panel>
        <Label>Restauracja</Label>
        <Text style={styles.value}>{details.restaurantName}</Text>
      </Panel>

      <Panel accent>
        <Label>Szacowana cena pozycji</Label>
        <Text style={styles.price}>{details.estimatedPrice}</Text>
        <BodyText>{details.priceNote}</BodyText>
      </Panel>

      <Panel>
        <Label>Dlaczego może pasować?</Label>
        <BodyText>Proste powody pomagające szybko zdecydować.</BodyText>
        <View style={styles.reasonChips}>
          {details.reasonChips.map((chip) => (
            <Chip key={chip} label={chip} tone="fit" />
          ))}
        </View>
      </Panel>

      <Panel>
        <Label>Preferencje</Label>
        <View style={styles.tags}>
          {details.displayTags.map((tag) => (
            <Chip key={tag} label={formatPreferenceTag(tag)} />
          ))}
        </View>
      </Panel>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: spacing.xs
  },
  value: {
    color: colors.ink,
    fontSize: typography.title.fontSize,
    fontWeight: "800"
  },
  price: {
    color: colors.accentPress,
    fontSize: typography.price.fontSize,
    fontWeight: "800",
    lineHeight: typography.price.lineHeight
  },
  muted: {
    color: colors.inkSoft
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs
  },
  reasonChips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs
  }
});
