import { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

import { Card } from "@/components/ui/Card";
import { PageTransition } from "@/components/ui/PageTransition";
import { Screen } from "@/components/ui/Screen";
import { useAppData } from "@/context/app";
import { useThemeColors } from "@/context/theme";

type Range = "week" | "month";

function clampPct(value: number, min: number, max: number) {
  if (max <= min) return 60;
  return Math.max(12, Math.min(100, Math.round(((value - min) / (max - min)) * 100)));
}

export default function ProgressScreen() {
  const colors = useThemeColors();
  const { measurements, addMeasurementEntry } = useAppData();
  const [timeRange, setTimeRange] = useState<Range>("week");
  const [dateInput, setDateInput] = useState(new Date().toISOString().slice(0, 10));
  const [weightInput, setWeightInput] = useState("");
  const [waistInput, setWaistInput] = useState("");
  const [chestInput, setChestInput] = useState("");
  const [hipInput, setHipInput] = useState("");

  const sorted = useMemo(
    () => [...measurements].sort((a, b) => a.date.localeCompare(b.date)),
    [measurements],
  );

  const rangeData = useMemo(() => {
    if (timeRange === "week") return sorted.slice(-7);
    return sorted.slice(-12);
  }, [sorted, timeRange]);

  const current = sorted[sorted.length - 1];
  const first = sorted[0];
  const weightDelta = current && first ? Number((current.weightKg - first.weightKg).toFixed(1)) : 0;
  const waistDelta = current && first ? Number((current.waistCm - first.waistCm).toFixed(1)) : 0;

  const minWeight = Math.min(...rangeData.map((x) => x.weightKg));
  const maxWeight = Math.max(...rangeData.map((x) => x.weightKg));
  const minWaist = Math.min(...rangeData.map((x) => x.waistCm));
  const maxWaist = Math.max(...rangeData.map((x) => x.waistCm));

  const canSave =
    dateInput.trim().length === 10 &&
    Number(weightInput) > 0 &&
    Number(waistInput) > 0 &&
    Number(chestInput) > 0 &&
    Number(hipInput) > 0;

  return (
    <Screen>
      <PageTransition>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.gapBottom}>
          <Text style={[styles.h1, { color: colors.foreground }]}>Progress</Text>
          <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>Track weight and body measurements over time.</Text>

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
              <View style={styles.center}>
                <Text style={[styles.value, { color: colors.foreground }]}>{current ? current.weightKg : "-"}</Text>
                <Text style={[styles.small, { color: colors.mutedForeground }]}>kg</Text>
              </View>
              <View style={styles.center}>
                <Text style={[styles.value, { color: colors.foreground }]}>{current ? current.waistCm : "-"}</Text>
                <Text style={[styles.small, { color: colors.mutedForeground }]}>waist cm</Text>
              </View>
              <View style={styles.center}>
                <Text style={[styles.value, { color: colors.foreground }]}>{current ? current.chestCm : "-"}</Text>
                <Text style={[styles.small, { color: colors.mutedForeground }]}>chest cm</Text>
              </View>
            </View>
            <View style={styles.deltaRow}>
              <Text style={[styles.small, { color: weightDelta <= 0 ? colors.primary : "#ef4444" }]}>
                Weight change: {weightDelta > 0 ? "+" : ""}
                {weightDelta} kg
              </Text>
              <Text style={[styles.small, { color: waistDelta <= 0 ? colors.primary : "#ef4444" }]}>
                Waist change: {waistDelta > 0 ? "+" : ""}
                {waistDelta} cm
              </Text>
            </View>
          </Card>

          <Card style={styles.chartCard}>
            <Text style={[styles.cardTitle, { color: colors.cardForeground }]}>Weight Trend</Text>
            <View style={styles.chartRow}>
              {rangeData.map((item) => {
                const h = clampPct(item.weightKg, minWeight, maxWeight);
                return (
                  <View key={`w-${item.date}`} style={styles.barCol}>
                    <View style={[styles.barTrack, { backgroundColor: colors.muted }]}>
                      <View style={[styles.barFill, { height: `${h}%`, backgroundColor: colors.primary }]} />
                    </View>
                    <Text style={[styles.barValue, { color: colors.foreground }]}>{item.weightKg}</Text>
                    <Text style={[styles.barLabel, { color: colors.mutedForeground }]}>{item.date.slice(5)}</Text>
                  </View>
                );
              })}
            </View>
          </Card>

          <Card style={styles.chartCard}>
            <Text style={[styles.cardTitle, { color: colors.cardForeground }]}>Waist Trend</Text>
            <View style={styles.chartRow}>
              {rangeData.map((item) => {
                const h = clampPct(item.waistCm, minWaist, maxWaist);
                return (
                  <View key={`wa-${item.date}`} style={styles.barCol}>
                    <View style={[styles.barTrack, { backgroundColor: colors.muted }]}>
                      <View style={[styles.barFill, { height: `${h}%`, backgroundColor: colors.foreground }]} />
                    </View>
                    <Text style={[styles.barValue, { color: colors.foreground }]}>{item.waistCm}</Text>
                    <Text style={[styles.barLabel, { color: colors.mutedForeground }]}>{item.date.slice(5)}</Text>
                  </View>
                );
              })}
            </View>
          </Card>

          <Card>
            <Text style={[styles.cardTitle, { color: colors.cardForeground }]}>Add Measurement</Text>
            <TextInput
              value={dateInput}
              onChangeText={setDateInput}
              placeholder="YYYY-MM-DD"
              placeholderTextColor={colors.mutedForeground}
              style={[
                styles.input,
                { borderColor: colors.border, backgroundColor: colors.inputBackground, color: colors.foreground },
              ]}
            />
            <View style={styles.twoCol}>
              <TextInput
                value={weightInput}
                onChangeText={setWeightInput}
                keyboardType="decimal-pad"
                placeholder="Weight (kg)"
                placeholderTextColor={colors.mutedForeground}
                style={[
                  styles.inputHalf,
                  { borderColor: colors.border, backgroundColor: colors.inputBackground, color: colors.foreground },
                ]}
              />
              <TextInput
                value={waistInput}
                onChangeText={setWaistInput}
                keyboardType="decimal-pad"
                placeholder="Waist (cm)"
                placeholderTextColor={colors.mutedForeground}
                style={[
                  styles.inputHalf,
                  { borderColor: colors.border, backgroundColor: colors.inputBackground, color: colors.foreground },
                ]}
              />
            </View>
            <View style={styles.twoCol}>
              <TextInput
                value={chestInput}
                onChangeText={setChestInput}
                keyboardType="decimal-pad"
                placeholder="Chest (cm)"
                placeholderTextColor={colors.mutedForeground}
                style={[
                  styles.inputHalf,
                  { borderColor: colors.border, backgroundColor: colors.inputBackground, color: colors.foreground },
                ]}
              />
              <TextInput
                value={hipInput}
                onChangeText={setHipInput}
                keyboardType="decimal-pad"
                placeholder="Hip (cm)"
                placeholderTextColor={colors.mutedForeground}
                style={[
                  styles.inputHalf,
                  { borderColor: colors.border, backgroundColor: colors.inputBackground, color: colors.foreground },
                ]}
              />
            </View>
            <Pressable
              disabled={!canSave}
              onPress={() => {
                addMeasurementEntry({
                  date: dateInput.trim(),
                  weightKg: Number(weightInput),
                  waistCm: Number(waistInput),
                  chestCm: Number(chestInput),
                  hipCm: Number(hipInput),
                });
                setWeightInput("");
                setWaistInput("");
                setChestInput("");
                setHipInput("");
              }}
              style={[
                styles.saveButton,
                { backgroundColor: colors.primary, opacity: canSave ? 1 : 0.55 },
              ]}
            >
              <Text style={[styles.saveText, { color: colors.primaryForeground }]}>Save Measurement</Text>
            </Pressable>
          </Card>

          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>History</Text>
          <View style={styles.stack}>
            {[...sorted].reverse().map((item) => (
              <Card key={item.id}>
                <View style={styles.rowBetween}>
                  <Text style={[styles.itemTitle, { color: colors.cardForeground }]}>{item.date}</Text>
                  <Text style={[styles.small, { color: colors.mutedForeground }]}>{item.weightKg} kg</Text>
                </View>
                <Text style={[styles.small, { color: colors.mutedForeground }]}>
                  Waist {item.waistCm} cm • Chest {item.chestCm} cm • Hip {item.hipCm} cm
                </Text>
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
  subtitle: { fontSize: 14, fontWeight: "500", marginTop: 4, marginBottom: 12 },
  toggleWrap: { flexDirection: "row", padding: 4, borderRadius: 14, marginBottom: 14 },
  toggleBtn: { flex: 1, borderRadius: 10, alignItems: "center", paddingVertical: 10 },
  toggleText: { fontSize: 14, fontWeight: "700" },
  cardTitle: { fontSize: 20, fontWeight: "700", marginBottom: 12 },
  rowEven: { flexDirection: "row", justifyContent: "space-between" },
  center: { alignItems: "center", flex: 1 },
  value: { fontSize: 34, fontWeight: "700" },
  small: { fontSize: 13, fontWeight: "500", marginTop: 3 },
  deltaRow: { marginTop: 10, flexDirection: "row", justifyContent: "space-between", gap: 8 },
  chartCard: { marginTop: 12 },
  chartRow: { flexDirection: "row", gap: 8, alignItems: "flex-end" },
  barCol: { flex: 1, alignItems: "center" },
  barTrack: {
    width: "100%",
    height: 88,
    borderRadius: 10,
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  barFill: { width: "100%", borderRadius: 10 },
  barValue: { marginTop: 6, fontSize: 12, fontWeight: "700" },
  barLabel: { marginTop: 2, fontSize: 11, fontWeight: "500" },
  input: {
    minHeight: 46,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
    fontSize: 15,
    fontWeight: "500",
    marginBottom: 10,
  },
  twoCol: { flexDirection: "row", gap: 8, marginBottom: 10 },
  inputHalf: {
    flex: 1,
    minHeight: 46,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
    fontSize: 15,
    fontWeight: "500",
  },
  saveButton: {
    minHeight: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  saveText: { fontSize: 15, fontWeight: "700" },
  sectionTitle: { fontSize: 24, fontWeight: "700", marginTop: 14, marginBottom: 10 },
  stack: { gap: 12 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  itemTitle: { fontSize: 16, fontWeight: "700" },
});
