import { Ionicons } from "@expo/vector-icons";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageTransition } from "@/components/ui/PageTransition";
import { Screen } from "@/components/ui/Screen";
import { useThemeColors } from "@/context/theme";

export default function AiScreen() {
  const colors = useThemeColors();

  return (
    <Screen>
      <PageTransition>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.container}>
        <Card>
          <View style={styles.center}>
            <View style={[styles.iconWrap, { backgroundColor: colors.muted }]}>
              <Ionicons name="sparkles" size={34} color={colors.primary} />
            </View>
            <Text style={[styles.title, { color: colors.cardForeground }]}>AI Coach</Text>
            <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>Premium subscribers can chat with AI for personalized workout and nutrition plans.</Text>
          </View>
        </Card>

        <Card>
          <Text style={[styles.sectionTitle, { color: colors.cardForeground }]}>Premium Features</Text>
          <Text style={[styles.item, { color: colors.mutedForeground }]}>• Personalized daily workout plan</Text>
          <Text style={[styles.item, { color: colors.mutedForeground }]}>• Meal suggestions with macro targets</Text>
          <Text style={[styles.item, { color: colors.mutedForeground }]}>• Progress-aware recovery guidance</Text>
        </Card>

        <Button title="Upgrade to Premium" onPress={() => {}} />
        </ScrollView>
      </PageTransition>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { gap: 12, paddingBottom: 20 },
  center: { alignItems: "center" },
  iconWrap: { width: 72, height: 72, borderRadius: 20, alignItems: "center", justifyContent: "center", marginBottom: 12 },
  title: { fontSize: 28, fontWeight: "700" },
  subtitle: { marginTop: 8, textAlign: "center", fontSize: 14, fontWeight: "500" },
  sectionTitle: { fontSize: 20, fontWeight: "700", marginBottom: 10 },
  item: { fontSize: 14, fontWeight: "500", marginTop: 4 },
});
