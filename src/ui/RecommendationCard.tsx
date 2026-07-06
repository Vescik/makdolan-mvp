import { StyleSheet, Text, View } from "react-native";

import { RecommendationCardView } from "../domain/recommendations/types";
import { formatPreferenceTag } from "../domain/recommendations/tagLabels";
import { Chip } from "./Chip";
import { colors, radii, shadows, spacing, typography } from "./tokens";

type RecommendationCardProps = {
  card: RecommendationCardView;
  emphasis?: "hero" | "compact";
};

export function RecommendationCard({ card, emphasis = "compact" }: RecommendationCardProps) {
  const isHero = emphasis === "hero";

  return (
    <View style={[styles.card, isHero && styles.heroCard]}>
      <View style={styles.headerRow}>
        <View style={styles.titleBlock}>
          <Text style={styles.restaurant}>{card.restaurantName}</Text>
          <Text numberOfLines={2} style={[styles.itemName, isHero && styles.heroItemName]}>
            {card.itemName}
          </Text>
        </View>
        <Text style={[styles.price, isHero && styles.heroPrice]}>{card.estimatedPrice}</Text>
      </View>

      <View style={styles.reasonChips}>
        {card.reasonChips.map((chip) => (
          <Chip key={chip} label={chip} tone="fit" />
        ))}
      </View>

      <View style={styles.tags}>
        {card.displayTags.map((tag) => (
          <Chip key={tag} label={formatPreferenceTag(tag)} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    ...shadows.card,
    backgroundColor: colors.surfaceRaised,
    borderColor: colors.hairline,
    borderRadius: radii.lg,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.md
  },
  heroCard: {
    backgroundColor: colors.accentSoft,
    borderColor: colors.accent,
    padding: spacing.lg
  },
  headerRow: {
    alignItems: "flex-start",
    flexDirection: "row",
    gap: spacing.md,
    justifyContent: "space-between"
  },
  titleBlock: {
    flex: 1,
    gap: spacing.xxs,
    minWidth: 0
  },
  restaurant: {
    color: colors.inkSoft,
    fontSize: typography.small.fontSize,
    fontWeight: "800",
    lineHeight: typography.small.lineHeight
  },
  itemName: {
    color: colors.ink,
    fontSize: typography.title.fontSize,
    fontWeight: "800",
    lineHeight: typography.title.lineHeight
  },
  heroItemName: {
    fontSize: 24,
    lineHeight: 30
  },
  price: {
    color: colors.ink,
    flexShrink: 0,
    fontSize: typography.title.fontSize,
    fontWeight: "800",
    lineHeight: typography.title.lineHeight,
    textAlign: "right"
  },
  heroPrice: {
    color: colors.accentPress,
    fontSize: typography.price.fontSize,
    lineHeight: typography.price.lineHeight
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
