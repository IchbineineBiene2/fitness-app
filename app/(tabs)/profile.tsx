import { Feather, Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Animated, Easing, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageTransition } from "@/components/ui/PageTransition";
import { useAppData } from "@/context/app";
import { useThemeColors, useThemeMode } from "@/context/theme";

const settings = [
  { key: "notifications", label: "Notifications", icon: "bell" as const },
  { key: "export", label: "Export Data", icon: "download" as const },
  { key: "share", label: "Share Progress", icon: "share-2" as const },
];

const visibleTabs = [
  { key: "home", label: "Home", icon: "home-outline" as const, route: "/(tabs)/home" as const },
  { key: "activity", label: "Activity", icon: "pulse-outline" as const, route: "/(tabs)/activity" as const },
  { key: "ai", label: "AI", icon: "sparkles" as const, route: "/(tabs)/ai" as const },
  { key: "progress", label: "Progress", icon: "trending-up-outline" as const, route: "/(tabs)/progress" as const },
  { key: "profile", label: "Profile", icon: "person-outline" as const, route: "/(tabs)/profile" as const },
];

type ProgramTab = "meal" | "workout";

export default function ProfileScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const { resolvedTheme, setMode } = useThemeMode();
  const { mealPlan, workoutPlan, updateMealPlanDay, updateWorkoutPlanDay } = useAppData();
  const isDark = resolvedTheme === "dark";
  const knobX = useRef(new Animated.Value(isDark ? 22 : 2)).current;

  const [programTab, setProgramTab] = useState<ProgramTab>("meal");
  const [selectedMealDay, setSelectedMealDay] = useState(mealPlan[0]?.day ?? "Pazartesi");
  const [selectedWorkoutDay, setSelectedWorkoutDay] = useState(workoutPlan[0]?.day ?? "Pazartesi");
  const [showSettingsTabs, setShowSettingsTabs] = useState(false);

  useEffect(() => {
    Animated.timing(knobX, {
      toValue: isDark ? 22 : 2,
      duration: 180,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [isDark, knobX]);

  const activeMealPlan = useMemo(
    () => mealPlan.find((item) => item.day === selectedMealDay) ?? mealPlan[0],
    [mealPlan, selectedMealDay],
  );
  const activeWorkoutPlan = useMemo(
    () => workoutPlan.find((item) => item.day === selectedWorkoutDay) ?? workoutPlan[0],
    [workoutPlan, selectedWorkoutDay],
  );

  const mealCompletion = useMemo(
    () =>
      mealPlan.filter((day) => day.breakfast || day.lunch || day.dinner || day.snack).length,
    [mealPlan],
  );
  const workoutCompletion = useMemo(
    () => workoutPlan.filter((day) => day.workout.trim()).length,
    [workoutPlan],
  );

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <PageTransition>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={[styles.profileCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.avatar, { backgroundColor: colors.muted }]}>
              <Ionicons name="person-outline" size={38} color={colors.foreground} />
            </View>
            <Text style={[styles.username, { color: colors.foreground }]}>yukselahmet740</Text>
            <Text style={[styles.email, { color: colors.mutedForeground }]}>yukselahmet740@gmail.com</Text>
          </View>

          <View style={[styles.statsCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.statItem}>
              <Ionicons name="barbell-outline" size={20} color={colors.primary} />
              <Text style={[styles.statValue, { color: colors.foreground }]}>156</Text>
              <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Workouts</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="flame-outline" size={20} color={colors.primary} />
              <Text style={[styles.statValue, { color: colors.foreground }]}>5d</Text>
              <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Streak</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="trophy-outline" size={20} color={colors.primary} />
              <Text style={[styles.statValue, { color: colors.foreground }]}>4</Text>
              <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Badges</Text>
            </View>
          </View>

          <Card>
            <View style={styles.programHeader}>
              <View>
                <Text style={[styles.sectionTitle, { color: colors.cardForeground }]}>My Programs</Text>
                <Text style={[styles.sectionSubtitle, { color: colors.mutedForeground }]}>
                  Meal ve workout planini mobil akista duzenle.
                </Text>
              </View>
            </View>

            <View style={styles.programSummaryRow}>
              <View style={[styles.programSummaryCard, { borderColor: colors.border, backgroundColor: colors.background }]}>
                <Text style={[styles.programSummaryTitle, { color: colors.foreground }]}>Meal Plan</Text>
                <Text style={[styles.programSummaryValue, { color: colors.primary }]}>{mealCompletion}/7</Text>
                <Text style={[styles.programSummarySub, { color: colors.mutedForeground }]}>day filled</Text>
              </View>
              <View style={[styles.programSummaryCard, { borderColor: colors.border, backgroundColor: colors.background }]}>
                <Text style={[styles.programSummaryTitle, { color: colors.foreground }]}>Workout Plan</Text>
                <Text style={[styles.programSummaryValue, { color: colors.primary }]}>{workoutCompletion}/7</Text>
                <Text style={[styles.programSummarySub, { color: colors.mutedForeground }]}>day filled</Text>
              </View>
            </View>

            <View style={[styles.segmentWrap, { backgroundColor: colors.muted }]}>
              <Pressable
                onPress={() => setProgramTab("meal")}
                style={[styles.segmentBtn, programTab === "meal" && { backgroundColor: colors.card }]}
              >
                <Text style={[styles.segmentText, { color: colors.foreground }]}>Meal Plan</Text>
              </Pressable>
              <Pressable
                onPress={() => setProgramTab("workout")}
                style={[styles.segmentBtn, programTab === "workout" && { backgroundColor: colors.card }]}
              >
                <Text style={[styles.segmentText, { color: colors.foreground }]}>Workout Plan</Text>
              </Pressable>
            </View>

            {programTab === "meal" ? (
              <View style={styles.editorBlock}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dayChipsRow}>
                  {mealPlan.map((day) => {
                    const selected = day.day === selectedMealDay;
                    return (
                      <Pressable
                        key={day.day}
                        onPress={() => setSelectedMealDay(day.day)}
                        style={[
                          styles.dayChip,
                          {
                            backgroundColor: selected ? colors.primary : colors.background,
                            borderColor: selected ? colors.primary : colors.border,
                          },
                        ]}
                      >
                        <Text style={[styles.dayChipText, { color: selected ? colors.primaryForeground : colors.foreground }]}>
                          {day.day}
                        </Text>
                      </Pressable>
                    );
                  })}
                </ScrollView>

                {activeMealPlan ? (
                  <View style={[styles.mobileEditorCard, { borderColor: colors.border, backgroundColor: colors.background }]}>
                    <Text style={[styles.dayTitle, { color: colors.foreground }]}>{activeMealPlan.day}</Text>
                    <TextInput
                      value={activeMealPlan.breakfast}
                      onChangeText={(value) => updateMealPlanDay(activeMealPlan.day, "breakfast", value)}
                      placeholder="Breakfast"
                      placeholderTextColor={colors.mutedForeground}
                      style={[
                        styles.editorInput,
                        { borderColor: colors.border, backgroundColor: colors.inputBackground, color: colors.foreground },
                      ]}
                    />
                    <TextInput
                      value={activeMealPlan.lunch}
                      onChangeText={(value) => updateMealPlanDay(activeMealPlan.day, "lunch", value)}
                      placeholder="Lunch"
                      placeholderTextColor={colors.mutedForeground}
                      style={[
                        styles.editorInput,
                        { borderColor: colors.border, backgroundColor: colors.inputBackground, color: colors.foreground },
                      ]}
                    />
                    <TextInput
                      value={activeMealPlan.dinner}
                      onChangeText={(value) => updateMealPlanDay(activeMealPlan.day, "dinner", value)}
                      placeholder="Dinner"
                      placeholderTextColor={colors.mutedForeground}
                      style={[
                        styles.editorInput,
                        { borderColor: colors.border, backgroundColor: colors.inputBackground, color: colors.foreground },
                      ]}
                    />
                    <TextInput
                      value={activeMealPlan.snack}
                      onChangeText={(value) => updateMealPlanDay(activeMealPlan.day, "snack", value)}
                      placeholder="Snack"
                      placeholderTextColor={colors.mutedForeground}
                      style={[
                        styles.editorInput,
                        { borderColor: colors.border, backgroundColor: colors.inputBackground, color: colors.foreground },
                      ]}
                    />
                  </View>
                ) : null}

                <Button title="Open Nutrition" variant="secondary" onPress={() => router.push("/(tabs)/nutrition")} />
              </View>
            ) : (
              <View style={styles.editorBlock}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.dayChipsRow}>
                  {workoutPlan.map((day) => {
                    const selected = day.day === selectedWorkoutDay;
                    return (
                      <Pressable
                        key={day.day}
                        onPress={() => setSelectedWorkoutDay(day.day)}
                        style={[
                          styles.dayChip,
                          {
                            backgroundColor: selected ? colors.primary : colors.background,
                            borderColor: selected ? colors.primary : colors.border,
                          },
                        ]}
                      >
                        <Text style={[styles.dayChipText, { color: selected ? colors.primaryForeground : colors.foreground }]}>
                          {day.day}
                        </Text>
                      </Pressable>
                    );
                  })}
                </ScrollView>

                {activeWorkoutPlan ? (
                  <View style={[styles.mobileEditorCard, { borderColor: colors.border, backgroundColor: colors.background }]}>
                    <Text style={[styles.dayTitle, { color: colors.foreground }]}>{activeWorkoutPlan.day}</Text>
                    <TextInput
                      value={activeWorkoutPlan.workout}
                      onChangeText={(value) => updateWorkoutPlanDay(activeWorkoutPlan.day, value)}
                      placeholder="Workout details (sets, reps, cardio...)"
                      placeholderTextColor={colors.mutedForeground}
                      multiline
                      numberOfLines={5}
                      textAlignVertical="top"
                      style={[
                        styles.editorInput,
                        styles.workoutInput,
                        { borderColor: colors.border, backgroundColor: colors.inputBackground, color: colors.foreground },
                      ]}
                    />
                  </View>
                ) : null}

                <Button title="Open Workout" variant="secondary" onPress={() => router.push("/(tabs)/workout")} />
              </View>
            )}
          </Card>

          <View style={styles.settingsSection}>
            <Pressable
              style={[styles.settingsButton, { backgroundColor: colors.card, borderColor: colors.border }]}
              onPress={() => setShowSettingsTabs((prev) => !prev)}
            >
              <View style={styles.settingLeft}>
                <Feather name="settings" size={18} color={colors.foreground} />
                <Text style={[styles.settingLabel, { color: colors.foreground }]}>Settings</Text>
              </View>
              <Ionicons
                name={showSettingsTabs ? "chevron-up" : "chevron-down"}
                size={18}
                color={colors.mutedForeground}
              />
            </Pressable>

            <View style={[styles.settingCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={styles.settingLeft}>
                <Ionicons name="moon-outline" size={18} color={colors.foreground} />
                <Text style={[styles.settingLabel, { color: colors.foreground }]}>Dark Mode</Text>
              </View>
              <Pressable
                onPress={() => setMode(isDark ? "light" : "dark")}
                style={[styles.switchTrack, { backgroundColor: isDark ? colors.primary : colors.switchBackground }]}
              >
                <Animated.View
                  style={[
                    styles.switchKnob,
                    {
                      backgroundColor: isDark ? "#0b0d12" : "#ffffff",
                      transform: [{ translateX: knobX }],
                    },
                  ]}
                />
              </Pressable>
            </View>

            {showSettingsTabs ? (
              <View style={styles.tabLinksStack}>
                {visibleTabs.map((tab) => (
                  <Pressable
                    key={tab.key}
                    style={[styles.settingCard, { backgroundColor: colors.card, borderColor: colors.border }]}
                    onPress={() => router.push(tab.route)}
                  >
                    <View style={styles.settingLeft}>
                      <Ionicons name={tab.icon} size={18} color={colors.foreground} />
                      <Text style={[styles.settingLabel, { color: colors.foreground }]}>{tab.label}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={18} color={colors.mutedForeground} />
                  </Pressable>
                ))}
              </View>
            ) : null}

            {settings.map((item) => (
              <View key={item.key} style={[styles.settingCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <View style={styles.settingLeft}>
                  <Feather name={item.icon} size={18} color={colors.foreground} />
                  <Text style={[styles.settingLabel, { color: colors.foreground }]}>{item.label}</Text>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      </PageTransition>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { paddingHorizontal: 12, paddingTop: 22, paddingBottom: 24, gap: 14 },
  profileCard: {
    borderWidth: 1,
    borderRadius: 30,
    paddingVertical: 22,
    paddingHorizontal: 16,
    alignItems: "center",
    marginTop: 33,
  },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  username: { fontSize: 34, fontWeight: "700" },
  email: { marginTop: 4, fontSize: 15, fontWeight: "500" },
  statsCard: {
    borderWidth: 1,
    borderRadius: 28,
    paddingVertical: 16,
    paddingHorizontal: 12,
    flexDirection: "row",
  },
  statItem: { flex: 1, alignItems: "center" },
  statValue: { marginTop: 6, fontSize: 34, fontWeight: "700" },
  statLabel: { marginTop: 2, fontSize: 14, fontWeight: "500" },
  programHeader: { marginBottom: 8 },
  sectionTitle: { fontSize: 22, fontWeight: "700" },
  sectionSubtitle: { marginTop: 4, fontSize: 14, fontWeight: "500" },
  programSummaryRow: { flexDirection: "row", gap: 8, marginTop: 8, marginBottom: 10 },
  programSummaryCard: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 10,
  },
  programSummaryTitle: { fontSize: 14, fontWeight: "600" },
  programSummaryValue: { marginTop: 4, fontSize: 22, fontWeight: "700" },
  programSummarySub: { marginTop: 2, fontSize: 12, fontWeight: "500" },
  segmentWrap: { flexDirection: "row", padding: 4, borderRadius: 14, marginBottom: 10 },
  segmentBtn: { flex: 1, borderRadius: 10, alignItems: "center", paddingVertical: 10 },
  segmentText: { fontSize: 14, fontWeight: "700" },
  editorBlock: { gap: 10 },
  dayChipsRow: { gap: 8, paddingRight: 10 },
  dayChip: {
    minHeight: 34,
    paddingHorizontal: 12,
    borderRadius: 17,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  dayChipText: { fontSize: 13, fontWeight: "700" },
  mobileEditorCard: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 10,
    gap: 8,
  },
  dayTitle: { fontSize: 16, fontWeight: "700" },
  editorInput: {
    minHeight: 44,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
    fontWeight: "500",
  },
  workoutInput: { minHeight: 110 },
  settingsSection: { marginTop: 2, gap: 10 },
  settingsButton: {
    borderWidth: 1,
    borderRadius: 24,
    minHeight: 62,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  tabLinksStack: { gap: 10 },
  settingCard: {
    borderWidth: 1,
    borderRadius: 24,
    minHeight: 68,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  settingLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  settingLabel: { fontSize: 18, fontWeight: "600" },
  switchTrack: {
    width: 46,
    height: 26,
    borderRadius: 13,
    justifyContent: "center",
  },
  switchKnob: {
    width: 22,
    height: 22,
    borderRadius: 11,
  },
});
