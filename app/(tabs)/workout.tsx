import { ScrollView, StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/Card";
import { PageTransition } from "@/components/ui/PageTransition";
import { Screen } from "@/components/ui/Screen";
import { useThemeColors } from "@/context/theme";

const workoutPlan = [
  { name: "Push Day", detail: "Chest, Shoulders, Triceps", time: "45 min" },
  { name: "Pull Day", detail: "Back, Biceps", time: "50 min" },
  { name: "Leg Day", detail: "Quads, Hamstrings, Glutes", time: "55 min" },
];

export default function WorkoutScreen() {
  const colors = useThemeColors();

  return (
    <Screen>
      <PageTransition>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.gapBottom}>
        <Text style={[styles.h1, { color: colors.foreground }]}>Workout</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>Track sets, reps, and rest timers.</Text>

        <View style={styles.stack}>
          {workoutPlan.map((item) => (
            <Card key={item.name}>
              <Text style={[styles.itemTitle, { color: colors.cardForeground }]}>{item.name}</Text>
              <Text style={[styles.small, { color: colors.mutedForeground }]}>{item.detail}</Text>
              <Text style={[styles.time, { color: colors.primary }]}>{item.time}</Text>
            </Card>
          ))}
        </View>
        </ScrollView>
      </PageTransition>
    </Screen>
  );
}

const styles = StyleSheet.create({
  gapBottom: { paddingBottom: 20 },
  h1: { fontSize: 34, fontWeight: "700" },
  subtitle: { fontSize: 14, fontWeight: "500", marginTop: 4, marginBottom: 14 },
  stack: { gap: 12 },
  itemTitle: { fontSize: 20, fontWeight: "700" },
  small: { marginTop: 4, fontSize: 14, fontWeight: "500" },
  time: { marginTop: 12, fontSize: 15, fontWeight: "700" },
});
