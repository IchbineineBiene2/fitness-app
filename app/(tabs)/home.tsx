import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import Svg, { Circle } from "react-native-svg";

import { Card } from "@/components/ui/Card";
import { PageTransition } from "@/components/ui/PageTransition";
import { Screen } from "@/components/ui/Screen";
import { useAppData } from "@/context/app";
import { useThemeColors } from "@/context/theme";

const statsMeta = [
  { key: "calories", label: "Calories", goal: 2200, unit: "kcal", icon: "flame-outline" as const },
  { key: "steps", label: "Steps", goal: 10000, unit: "steps", icon: "walk-outline" as const },
  { key: "active", label: "Active", goal: 60, unit: "min", icon: "timer-outline" as const },
  { key: "water", label: "Water", goal: 8, unit: "cups", icon: "water-outline" as const },
] as const;

export default function HomeScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const { streak, activities, todayStats, waterGoal, setWaterGoal, addWater, removeWater } = useAppData();
  const [showWaterGoalEditor, setShowWaterGoalEditor] = useState(false);
  const [waterGoalInput, setWaterGoalInput] = useState(String(waterGoal));

  const progressPct = Math.min(100, Math.round((todayStats.calories / 2200) * 100));
  const ringSize = 170;
  const ringStroke = 12;
  const ringRadius = (ringSize - ringStroke) / 2;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - progressPct / 100);

  useEffect(() => {
    setWaterGoalInput(String(waterGoal));
  }, [waterGoal]);

  return (
    <Screen disableTopPadding>
      <PageTransition>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.gapBottom}
          stickyHeaderIndices={[0]}
        >
          <View style={[styles.headerStickyWrap, { backgroundColor: colors.background }]}>
            <View style={[styles.headerCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View>
                <Text style={[styles.h1, { color: colors.foreground }]}>FitTrack</Text>
                <Text style={[styles.muted, { color: colors.mutedForeground }]}>Saturday, January 31</Text>
              </View>
              <Pressable
                onPress={() => router.push("/(tabs)/profile")}
                style={[styles.profileDot, { backgroundColor: colors.muted }]}
              >
                <Ionicons name="person-outline" size={20} color={colors.foreground} />
              </Pressable>
            </View>
          </View>

          <View style={[styles.streak, { backgroundColor: colors.primary }]}>
            <View style={styles.rowBetween}>
              <View style={styles.row12}>
                <View style={[styles.streakIcon, { backgroundColor: "rgba(255,255,255,0.22)" }]}>
                  <Ionicons name="flash" size={18} color={colors.primaryForeground} />
                </View>
                <View>
                  <Text style={[styles.streakTitle, { color: colors.primaryForeground }]}>{streak} Day Streak!</Text>
                  <Text style={[styles.streakSub, { color: colors.primaryForeground }]}>Keep up the great work</Text>
                </View>
              </View>
              <Ionicons name="trophy-outline" size={20} color={colors.primaryForeground} />
            </View>
          </View>

          <Card>
            <View style={styles.row12}>
              <Ionicons name="trending-up-outline" size={18} color={colors.foreground} />
              <Text style={[styles.cardTitle, { color: colors.cardForeground }]}>Daily Progress</Text>
            </View>

            <View style={styles.progressCenter}>
              <View style={styles.ringWrap}>
                <Svg width={ringSize} height={ringSize} style={styles.ringSvg}>
                  <Circle
                    cx={ringSize / 2}
                    cy={ringSize / 2}
                    r={ringRadius}
                    stroke={colors.muted}
                    strokeWidth={ringStroke}
                    fill="none"
                  />
                  <Circle
                    cx={ringSize / 2}
                    cy={ringSize / 2}
                    r={ringRadius}
                    stroke={colors.primary}
                    strokeWidth={ringStroke}
                    fill="none"
                    strokeDasharray={`${ringCircumference} ${ringCircumference}`}
                    strokeDashoffset={ringOffset}
                    strokeLinecap="round"
                    transform={`rotate(-90 ${ringSize / 2} ${ringSize / 2})`}
                  />
                </Svg>
                <View style={[styles.ringInner, { backgroundColor: colors.card }]}>
                  <Text style={[styles.ringPct, { color: colors.foreground }]}>{progressPct}%</Text>
                </View>
              </View>
            </View>

            <View style={styles.progressSummary}>
              <Text style={[styles.progressValue, { color: colors.foreground }]}>
                {todayStats.calories}
                <Text style={[styles.progressGoal, { color: colors.mutedForeground }]}> / 2200</Text>
              </Text>
              <Text style={[styles.muted, { color: colors.mutedForeground }]}>kcal burned today</Text>
            </View>
          </Card>

          <View style={styles.stack12}>
            {statsMeta.map((item) => {
              const value = todayStats[item.key];
              const isWater = item.key === "water";
              const goalValue = isWater ? waterGoal : item.goal;

              return (
                <Card key={item.key}>
                  <View style={styles.rowBetween}>
                    <View style={styles.row12}>
                      <View style={[styles.statIconBox, { backgroundColor: colors.muted }]}>
                        <Ionicons name={item.icon} size={18} color={colors.foreground} />
                      </View>
                      <View>
                        <Text style={[styles.small, { color: colors.mutedForeground }]}>{item.label}</Text>
                        <Text style={[styles.statValue, { color: colors.foreground }]}>
                          {value}
                          <Text style={[styles.statGoal, { color: colors.mutedForeground }]}> / {goalValue}</Text>
                        </Text>
                      </View>
                    </View>

                    {isWater ? (
                      <View style={styles.row8}>
                        <Pressable style={[styles.circle, { backgroundColor: colors.muted }]} onPress={removeWater}>
                          <Text style={[styles.circleLabel, { color: colors.foreground }]}>-</Text>
                        </Pressable>
                        <Pressable style={[styles.circle, { backgroundColor: colors.primary }]} onPress={addWater}>
                          <Text style={[styles.circleLabel, { color: colors.primaryForeground }]}>+</Text>
                        </Pressable>
                      </View>
                    ) : null}
                  </View>

                  {isWater ? (
                    <View style={styles.waterGoalArea}>
                      <Pressable
                        style={[styles.goalToggle, { backgroundColor: colors.muted }]}
                        onPress={() => setShowWaterGoalEditor((prev) => !prev)}
                      >
                        <Text style={[styles.goalToggleText, { color: colors.foreground }]}>
                          {showWaterGoalEditor ? "Hedefi Kapat" : "Su Hedefini Duzenle"}
                        </Text>
                      </Pressable>

                      {showWaterGoalEditor ? (
                        <View style={styles.goalEditorRow}>
                          <TextInput
                            value={waterGoalInput}
                            onChangeText={setWaterGoalInput}
                            keyboardType="number-pad"
                            placeholder="Hedef"
                            placeholderTextColor={colors.mutedForeground}
                            style={[
                              styles.goalInput,
                              {
                                borderColor: colors.border,
                                backgroundColor: colors.inputBackground,
                                color: colors.foreground,
                              },
                            ]}
                          />
                          <Pressable
                            style={[styles.goalSave, { backgroundColor: colors.primary }]}
                            onPress={() => {
                              const parsed = Number(waterGoalInput);
                              setWaterGoal(parsed);
                            }}
                          >
                            <Text style={[styles.goalSaveText, { color: colors.primaryForeground }]}>Kaydet</Text>
                          </Pressable>
                        </View>
                      ) : null}
                    </View>
                  ) : null}
                </Card>
              );
            })}
          </View>

          <View>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Today</Text>
            <View style={styles.stack12}>
              {activities.map((activity) => (
                <Card key={activity.id}>
                  <View style={styles.rowBetween}>
                    <View>
                      <Text style={[styles.itemTitle, { color: colors.cardForeground }]}>{activity.name}</Text>
                      <Text style={[styles.small, { color: colors.mutedForeground }]}>{activity.time}</Text>
                    </View>
                    <View style={styles.end}>
                      <Text style={[styles.itemTitle, { color: colors.cardForeground }]}>{activity.calories} cal</Text>
                      <Text style={[styles.small, { color: colors.mutedForeground }]}>{activity.duration}</Text>
                    </View>
                  </View>
                </Card>
              ))}
            </View>
          </View>
        </ScrollView>
      </PageTransition>
    </Screen>
  );
}

const styles = StyleSheet.create({
  gapBottom: { paddingBottom: 20 },
  headerStickyWrap: { paddingBottom: 8, marginHorizontal: -12 },
  headerCard: {
    borderWidth: 0,
    borderRadius: 0,
    borderBottomWidth: 1,
    paddingHorizontal: 18,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  profileDot: { width: 42, height: 42, borderRadius: 21, alignItems: "center", justifyContent: "center" },
  h1: { fontSize: 34, fontWeight: "700" },
  muted: { fontSize: 14, fontWeight: "500", marginTop: 4 },
  streak: { borderRadius: 20, padding: 16, marginBottom: 12 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  row12: { flexDirection: "row", alignItems: "center", gap: 10 },
  row8: { flexDirection: "row", gap: 8 },
  streakIcon: { width: 38, height: 38, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  streakTitle: { fontSize: 26, fontWeight: "700" },
  streakSub: { fontSize: 14, fontWeight: "500", marginTop: 2 },
  cardTitle: { fontSize: 28, fontWeight: "700" },
  progressCenter: { alignItems: "center", marginTop: 14, marginBottom: 10 },
  ringWrap: {
    width: 170,
    height: 170,
    borderRadius: 85,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  ringSvg: {
    position: "absolute",
    top: 0,
    left: 0,
  },
  ringInner: {
    width: 136,
    height: 136,
    borderRadius: 68,
    alignItems: "center",
    justifyContent: "center",
  },
  ringPct: { fontSize: 42, fontWeight: "700" },
  progressSummary: { alignItems: "center" },
  progressValue: { fontSize: 44, fontWeight: "700" },
  progressGoal: { fontSize: 30, fontWeight: "700" },
  stack12: { gap: 12, marginTop: 12 },
  statIconBox: { width: 38, height: 38, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  circle: { width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center" },
  circleLabel: { fontSize: 20, fontWeight: "700" },
  small: { fontSize: 14, fontWeight: "500", marginTop: 3 },
  statValue: { fontSize: 30, fontWeight: "700", marginTop: 2 },
  statGoal: { fontSize: 20, fontWeight: "600" },
  waterGoalArea: { marginTop: 10, gap: 8 },
  goalToggle: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  goalToggleText: { fontSize: 13, fontWeight: "700" },
  goalEditorRow: { flexDirection: "row", gap: 8, alignItems: "center" },
  goalInput: {
    flex: 1,
    minHeight: 42,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    fontSize: 15,
    fontWeight: "600",
  },
  goalSave: {
    minHeight: 42,
    borderRadius: 12,
    paddingHorizontal: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  goalSaveText: { fontSize: 14, fontWeight: "700" },
  sectionTitle: { fontSize: 24, fontWeight: "700", marginTop: 14, marginBottom: 10 },
  itemTitle: { fontSize: 18, fontWeight: "700" },
  end: { alignItems: "flex-end" },
});
