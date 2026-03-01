import { ScrollView, StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/Card";
import { PageTransition } from "@/components/ui/PageTransition";
import { Screen } from "@/components/ui/Screen";
import { useAppData } from "@/context/app";
import { useThemeColors } from "@/context/theme";

export default function NutritionScreen() {
  const colors = useThemeColors();
  const { meals, mealPlan } = useAppData();
  const hasMealPlan = mealPlan.some(
    (day) => day.breakfast.trim() || day.lunch.trim() || day.dinner.trim() || day.snack.trim(),
  );

  return (
    <Screen>
      <PageTransition>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.gapBottom}>
        <Text style={[styles.h1, { color: colors.foreground }]}>Nutrition</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>Keep your meals and macros on track.</Text>

        {hasMealPlan ? (
          <Card>
            <Text style={[styles.itemTitle, { color: colors.cardForeground }]}>My Weekly Meal Program</Text>
            <View style={styles.planStack}>
              {mealPlan.map((day) => (
                <View key={day.day} style={styles.dayRow}>
                  <Text style={[styles.dayLabel, { color: colors.foreground }]}>{day.day}</Text>
                  <Text style={[styles.customProgram, { color: colors.foreground }]}>
                    Kahvalti: {day.breakfast || "-"}{"\n"}
                    Ogle: {day.lunch || "-"}{"\n"}
                    Aksam: {day.dinner || "-"}{"\n"}
                    Ara Ogun: {day.snack || "-"}
                  </Text>
                </View>
              ))}
            </View>
          </Card>
        ) : null}

        <View style={styles.stack}>
          {meals.map((meal) => (
            <Card key={meal.id}>
              <Text style={[styles.itemTitle, { color: colors.cardForeground }]}>{meal.name}</Text>
              <Text style={[styles.small, { color: colors.mutedForeground }]}>{meal.mealType}</Text>

              <View style={styles.rowBetween}>
                <Text style={[styles.smallStrong, { color: colors.foreground }]}>{meal.calories} kcal</Text>
                <Text style={[styles.small, { color: colors.mutedForeground }]}>P {meal.protein}g · C {meal.carbs}g · F {meal.fat}g</Text>
              </View>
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
  small: { fontSize: 14, fontWeight: "500", marginTop: 4 },
  smallStrong: { fontSize: 15, fontWeight: "700", marginTop: 12 },
  planStack: { marginTop: 8, gap: 10 },
  dayRow: { gap: 4 },
  dayLabel: { fontSize: 15, fontWeight: "700" },
  customProgram: { marginTop: 8, fontSize: 14, fontWeight: "500", lineHeight: 20 },
  rowBetween: { marginTop: 8, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
});
