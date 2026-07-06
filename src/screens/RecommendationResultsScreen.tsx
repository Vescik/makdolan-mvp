import { Link, router, useLocalSearchParams } from "expo-router";
import { StyleSheet, View } from "react-native";

import { mockRecommendations } from "../domain/recommendations/mockRecommendations";
import {
  defaultSearchInput,
  getRecommendationResponse,
  parsePreferenceTags,
  toRecommendationCard
} from "../domain/recommendations/scoring";
import { AppShell } from "../ui/AppShell";
import { Button } from "../ui/Button";
import { Chip } from "../ui/Chip";
import { Panel } from "../ui/Panel";
import { RecommendationCard } from "../ui/RecommendationCard";
import { BodyText, Subtitle, Title } from "../ui/ScreenText";
import { colors, spacing } from "../ui/tokens";
import { validateBudgetInput } from "./budgetValidation";

export function RecommendationResultsScreen() {
  const params = useLocalSearchParams<{ budget?: string; location?: string; preferences?: string }>();
  const budgetValidation = validateBudgetInput(params.budget ?? "");
  const selectedTags = parsePreferenceTags(params.preferences);

  if (!budgetValidation.isValid) {
    return (
      <AppShell>
        <Title>Potrzebujemy budżetu</Title>
        <Subtitle>{budgetValidation.message}</Subtitle>
        <Button label="Wpisz budżet" onPress={() => router.replace("/")} />
      </AppShell>
    );
  }

  const safeBudget = budgetValidation.amount;

  const response = getRecommendationResponse(mockRecommendations, {
    ...defaultSearchInput,
    budgetAmount: safeBudget,
    locationLabel: "Rzeszow",
    selectedTags
  });
  const { results } = response;

  return (
    <AppShell>
      <View style={styles.header}>
        <View style={styles.summaryRow}>
          <Chip label={`${safeBudget.toFixed(2)} zł`} tone="accent" />
          <Chip label="Rzeszów MVP" />
        </View>
        <Title>Propozycje w Twoim budżecie</Title>
        <Subtitle>Szacunkowe ceny pozycji z kontrolowanych danych testowych. Bez dostawy i zamawiania w MVP.</Subtitle>
      </View>

      {results.length === 0 ? (
        <Panel>
          <Title>Brak pasujących propozycji</Title>
          <BodyText>
            Nie znaleźliśmy opcji do {safeBudget.toFixed(0)} PLN w obecnych danych testowych dla Rzeszowa.
          </BodyText>
          <View style={styles.emptyTips}>
            <BodyText>• Zwiększ budżet</BodyText>
            <BodyText>• Usuń część preferencji</BodyText>
            <BodyText>• Spróbuj prostszego wyboru, np. szybka opcja lub mały posiłek</BodyText>
          </View>
          <View style={styles.actions}>
            <Button label="Zmień budżet" onPress={() => router.replace("/")} variant="secondary" />
            <Button
              label="Zmień preferencje"
              onPress={() =>
                router.replace({
                  pathname: "/preferences",
                  params: {
                    budget: budgetValidation.normalizedInput
                  }
                })
              }
            />
          </View>
        </Panel>
      ) : (
        <View style={styles.list}>
          {results.map((result, index) => {
            const card = toRecommendationCard(result);
            return (
              <Link
                accessibilityLabel={`Otwórz szczegóły: ${card.itemName}`}
                href={{
                  pathname: "/recommendations/[id]",
                  params: {
                    id: result.id,
                    budget: budgetValidation.normalizedInput,
                    preferences: params.preferences ?? ""
                  }
                }}
                key={result.id}
                style={styles.cardLink}
              >
                <RecommendationCard card={card} emphasis={index === 0 ? "hero" : "compact"} />
              </Link>
            );
          })}
        </View>
      )}
    </AppShell>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: spacing.sm
  },
  summaryRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs
  },
  emptyTips: {
    gap: spacing.xs
  },
  actions: {
    gap: spacing.xs,
    marginTop: spacing.xs
  },
  list: {
    gap: spacing.sm
  },
  cardLink: {
    borderRadius: 16,
    overflow: "hidden",
    textDecorationLine: "none"
  },
  muted: {
    color: colors.inkSoft
  }
});
