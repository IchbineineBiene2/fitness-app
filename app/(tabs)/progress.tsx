import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/Card";
import { PageTransition } from "@/components/ui/PageTransition";
import { Screen } from "@/components/ui/Screen";
import { useThemeColors } from "@/context/theme";

const weeklyData = [
  { label: "Mon", calories: 1950, weight: "75.2" },
  { label: "Tue", calories: 2100, weight: "75.1" },
  { label: "Wed", calories: 1850, weight: "75.0" },
  { label: "Thu", calories: 2200, weight: "74.9" },
  { label: "Fri", calories: 1900, weight: "74.8" },
  { label: "Sat", calories: 2150, weight: "74.7" },
  { label: "Sun", calories: 1847, weight: "74.5" },
];

const monthlyData = [
  { label: "W1", calories: 14200, weight: "75.5" },
  { label: "W2", calories: 14800, weight: "75.2" },
  { label: "W3", calories: 14500, weight: "74.9" },
  { label: "W4", calories: 15100, weight: "74.5" },
];

export default function ProgressScreen() {
  const colors = useThemeColors();
  const [timeRange, setTimeRange] = useState<"week" | "month">("week");
  const data = timeRange === "week" ? weeklyData : monthlyData;

  return (
    <Screen>
      <PageTransition>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.gapBottom}>
        <Text style={[styles.h1, { color: colors.foreground }]}>Progress</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>Track your journey</Text>

        <View style={[styles.toggleWrap, { backgroundColor: colors.muted }]}> 
          <Pressable
            onPress={() => setTimeRange("week")}
            style={[styles.toggleBtn, timeRange === "week" && { backgroundColor: colors.card }]}
          >
            <Text style={[styles.toggleText, { color: colors.foreground }]}>Week</Text>
          </Pressable>
          <Pressable
            onPress={() => setTimeRange("month")}
            style={[styles.toggleBtn, timeRange === "month" && { backgroundColor: colors.card }]}
          >
            <Text style={[styles.toggleText, { color: colors.foreground }]}>Month</Text>
          </Pressable>
        </View>

        <Card>
          <Text style={[styles.cardTitle, { color: colors.cardForeground }]}>Current Stats</Text>
          <View style={styles.rowEven}>
            {[
              { value: "74.5", label: "kg" },
              { value: "7", label: "streak" },
              { value: "12", label: "workouts" },
            ].map((x) => (
              <View key={x.label} style={styles.center}>
                <Text style={[styles.value, { color: colors.foreground }]}>{x.value}</Text>
                <Text style={[styles.small, { color: colors.mutedForeground }]}>{x.label}</Text>
              </View>
            ))}
          </View>
        </Card>

        <View style={styles.stack}>
          {data.map((item) => {
            const percent = Math.min(100, Math.round((item.calories / 2200) * 100));
            return (
              <Card key={item.label}>
                <View style={styles.rowBetween}>
                  <Text style={[styles.itemTitle, { color: colors.cardForeground }]}>{item.label}</Text>
                  <Text style={[styles.small, { color: colors.mutedForeground }]}>{item.weight} kg - {item.calories} kcal</Text>
                </View>
                <View style={[styles.track, { backgroundColor: colors.muted }]}> 
                  <View style={[styles.fill, { width: `${percent}%`, backgroundColor: colors.primary }]} />
                </View>
              </Card>
            );
          })}
        </View>
        </ScrollView>
      </PageTransition>
    </Screen>
  );
}

const styles = StyleSheet.create({
  gapBottom: { paddingBottom: 20 },
  h1: { fontSize: 34, fontWeight: "700" },
  subtitle: { fontSize: 14, fontWeight: "500", marginTop: 4, marginBottom: 12 },
  toggleWrap: { flexDirection: "row", padding: 4, borderRadius: 14, marginBottom: 14 },
  toggleBtn: { flex: 1, borderRadius: 10, alignItems: "center", paddingVertical: 10 },
  toggleText: { fontSize: 14, fontWeight: "700" },
  cardTitle: { fontSize: 21, fontWeight: "700", marginBottom: 12 },
  rowEven: { flexDirection: "row", justifyContent: "space-between" },
  center: { alignItems: "center", flex: 1 },
  value: { fontSize: 34, fontWeight: "700" },
  small: { fontSize: 13, fontWeight: "500", marginTop: 3 },
  stack: { marginTop: 12, gap: 12 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  itemTitle: { fontSize: 16, fontWeight: "700" },
  track: { height: 8, borderRadius: 999, marginTop: 10, overflow: "hidden" },
  fill: { height: 8, borderRadius: 999 },
});
