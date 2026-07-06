import { StyleSheet } from "react-native";

import { AppShell } from "../ui/AppShell";
import { Panel } from "../ui/Panel";
import { BodyText, Label, Subtitle, Title } from "../ui/ScreenText";
import { spacing } from "../ui/tokens";

export function ProfilePreferencesScreen() {
  return (
    <AppShell>
      <Title>Lokalne preferencje</Title>
      <Subtitle>Ta sekcja jest ukryta z głównego przepływu, dopóki nie daje realnej wartości użytkownikowi.</Subtitle>

      <Panel style={styles.panel}>
        <Label>Możliwe ustawienia później</Label>
        <BodyText>• Domyślny budżet</BodyText>
        <BodyText>• Ulubione proste preferencje</BodyText>
        <BodyText>• Mały lub sycący posiłek</BodyText>
      </Panel>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  panel: {
    gap: spacing.xs
  }
});
