import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

import { Card } from "@/components/ui/Card";
import { PageTransition } from "@/components/ui/PageTransition";
import { Screen } from "@/components/ui/Screen";
import { ActivityItem, useAppData } from "@/context/app";
import { useThemeColors } from "@/context/theme";

type ActivityFilter = "All" | ActivityItem["type"];

const filters: ActivityFilter[] = ["All", "Running", "Cycling", "Swimming", "Strength"];
const types: ActivityItem["type"][] = ["Running", "Cycling", "Swimming", "Strength"];

export default function ActivityScreen() {
  const colors = useThemeColors();
  const { activities, addActivity } = useAppData();
  const [selectedFilter, setSelectedFilter] = useState<ActivityFilter>("All");
  const [search, setSearch] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [activityName, setActivityName] = useState("");
  const [activityType, setActivityType] = useState<ActivityItem["type"]>("Running");
  const [durationMin, setDurationMin] = useState("30");
  const [calories, setCalories] = useState("300");

  const filteredActivities = useMemo(
    () =>
      activities.filter((item) => {
        const byFilter = selectedFilter === "All" || item.type === selectedFilter;
        const bySearch = item.name.toLowerCase().includes(search.trim().toLowerCase());
        return byFilter && bySearch;
      }),
    [activities, selectedFilter, search],
  );

  const weeklyActivityCount = activities.length;
  const weeklyCalories = activities.reduce((sum, item) => sum + item.calories, 0);

  const handleAddActivity = () => {
    const parsedDuration = Number(durationMin);
    const parsedCalories = Number(calories);
    if (!activityName.trim() || !Number.isFinite(parsedDuration) || !Number.isFinite(parsedCalories)) return;

    addActivity({
      name: activityName,
      type: activityType,
      durationMin: parsedDuration,
      calories: parsedCalories,
    });

    setActivityName("");
    setActivityType("Running");
    setDurationMin("30");
    setCalories("300");
    setIsAddOpen(false);
  };

  return (
    <Screen>
      <PageTransition>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.gapBottom}>
          <Card style={styles.headerCard}>
            <View style={styles.rowBetween}>
              <View>
                <Text style={[styles.h1, { color: colors.cardForeground }]}>Activity</Text>
                <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>Your workout history</Text>
              </View>
              <Pressable style={[styles.addButton, { backgroundColor: colors.muted }]} onPress={() => setIsAddOpen(true)}>
                <Ionicons name="add" size={22} color={colors.foreground} />
              </Pressable>
            </View>
          </Card>

          <View style={[styles.searchBox, { borderColor: colors.border, backgroundColor: colors.background }]}>
            <Ionicons name="search-outline" size={18} color={colors.mutedForeground} />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search activities..."
              placeholderTextColor={colors.mutedForeground}
              style={[styles.searchInput, { color: colors.foreground }]}
            />
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtersRow}>
            {filters.map((filter) => {
              const active = filter === selectedFilter;
              return (
                <Pressable
                  key={filter}
                  onPress={() => setSelectedFilter(filter)}
                  style={[
                    styles.filterChip,
                    {
                      borderColor: active ? colors.muted : colors.border,
                      backgroundColor: active ? colors.muted : colors.background,
                    },
                  ]}
                >
                  <Text style={[styles.filterText, { color: active ? colors.foreground : colors.mutedForeground }]}>
                    {filter}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <Card style={styles.weekCard}>
            <Text style={[styles.weekTitle, { color: colors.cardForeground }]}>This Week</Text>
            <View style={styles.weekStatsRow}>
              <View style={styles.weekStatItem}>
                <Text style={[styles.weekValue, { color: colors.foreground }]}>{weeklyActivityCount}</Text>
                <Text style={[styles.weekLabel, { color: colors.mutedForeground }]}>Activities</Text>
              </View>
              <View style={styles.weekStatItem}>
                <Text style={[styles.weekValue, { color: colors.foreground }]}>{weeklyCalories}</Text>
                <Text style={[styles.weekLabel, { color: colors.mutedForeground }]}>Calories</Text>
              </View>
            </View>
          </Card>

          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Recent Activities</Text>
          <View style={styles.stack}>
            {filteredActivities.map((item) => (
              <Card key={item.id} style={styles.activityCard}>
                <View style={styles.rowBetween}>
                  <Text style={[styles.itemTitle, { color: colors.cardForeground }]}>{item.name}</Text>
                  <View style={styles.end}>
                    <Text style={[styles.calorieValue, { color: colors.foreground }]}>{item.calories}</Text>
                    <Text style={[styles.small, { color: colors.mutedForeground }]}>calories</Text>
                  </View>
                </View>

                <View style={styles.metaRow}>
                  <View style={[styles.typeChip, { backgroundColor: colors.muted }]}>
                    <Text style={[styles.typeChipText, { color: colors.foreground }]}>{item.type}</Text>
                  </View>
                  <Text style={[styles.small, { color: colors.mutedForeground }]}>{item.duration}</Text>
                </View>

                <Text style={[styles.dateText, { color: colors.mutedForeground }]}>
                  {item.time} • {item.date}
                </Text>
              </Card>
            ))}
          </View>
        </ScrollView>
      </PageTransition>

      <Modal visible={isAddOpen} transparent animationType="slide" onRequestClose={() => setIsAddOpen(false)}>
        <View style={styles.modalBackdrop}>
          <Pressable style={styles.backdropTapZone} onPress={() => setIsAddOpen(false)} />
          <View style={[styles.sheet, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.rowBetween}>
              <Text style={[styles.sheetTitle, { color: colors.foreground }]}>Add Activity</Text>
              <Pressable style={[styles.closeButton, { backgroundColor: colors.muted }]} onPress={() => setIsAddOpen(false)}>
                <Ionicons name="close" size={18} color={colors.foreground} />
              </Pressable>
            </View>

            <Text style={[styles.fieldLabel, { color: colors.foreground }]}>Activity Name</Text>
            <View style={[styles.inputRow, { backgroundColor: colors.muted }]}>
              <Ionicons name="create-outline" size={16} color={colors.mutedForeground} />
              <TextInput
                value={activityName}
                onChangeText={setActivityName}
                placeholder="e.g., Morning Run"
                placeholderTextColor={colors.mutedForeground}
                style={[styles.fieldInput, { color: colors.foreground }]}
              />
            </View>

            <Text style={[styles.fieldLabel, { color: colors.foreground }]}>Type</Text>
            <View style={styles.typeOptions}>
              {types.map((type) => {
                const isActive = activityType === type;
                return (
                  <Pressable
                    key={type}
                    onPress={() => setActivityType(type)}
                    style={[
                      styles.typeOptionChip,
                      {
                        backgroundColor: isActive ? colors.primary : colors.muted,
                        borderColor: isActive ? colors.primary : colors.border,
                      },
                    ]}
                  >
                    <Text style={[styles.typeOptionText, { color: isActive ? colors.primaryForeground : colors.foreground }]}>
                      {type}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.twoColRow}>
              <View style={styles.fieldCol}>
                <Text style={[styles.fieldLabel, { color: colors.foreground }]}>Duration (min)</Text>
                <View style={[styles.inputRow, { backgroundColor: colors.muted }]}>
                  <Ionicons name="time-outline" size={16} color={colors.mutedForeground} />
                  <TextInput
                    value={durationMin}
                    onChangeText={setDurationMin}
                    keyboardType="number-pad"
                    placeholder="30"
                    placeholderTextColor={colors.mutedForeground}
                    style={[styles.fieldInput, { color: colors.foreground }]}
                  />
                </View>
              </View>

              <View style={styles.fieldCol}>
                <Text style={[styles.fieldLabel, { color: colors.foreground }]}>Calories</Text>
                <View style={[styles.inputRow, { backgroundColor: colors.muted }]}>
                  <Ionicons name="flame-outline" size={16} color={colors.mutedForeground} />
                  <TextInput
                    value={calories}
                    onChangeText={setCalories}
                    keyboardType="number-pad"
                    placeholder="300"
                    placeholderTextColor={colors.mutedForeground}
                    style={[styles.fieldInput, { color: colors.foreground }]}
                  />
                </View>
              </View>
            </View>

            <Pressable style={[styles.submitButton, { backgroundColor: colors.primary }]} onPress={handleAddActivity}>
              <Text style={[styles.submitText, { color: colors.primaryForeground }]}>Add Activity</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  gapBottom: { paddingBottom: 20 },
  headerCard: { borderRadius: 28, paddingHorizontal: 18, paddingVertical: 20 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  h1: { fontSize: 34, fontWeight: "700" },
  subtitle: { fontSize: 14, fontWeight: "500", marginTop: 3 },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  searchBox: {
    marginTop: 12,
    borderWidth: 1,
    borderRadius: 16,
    minHeight: 50,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 16, fontWeight: "500" },
  filtersRow: { gap: 10, marginTop: 14, paddingRight: 10 },
  filterChip: {
    borderWidth: 1,
    borderRadius: 22,
    minHeight: 38,
    paddingHorizontal: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  filterText: { fontSize: 15, fontWeight: "600" },
  weekCard: { marginTop: 14, borderRadius: 24, padding: 18 },
  weekTitle: { fontSize: 28, fontWeight: "700" },
  weekStatsRow: { marginTop: 14, flexDirection: "row" },
  weekStatItem: { flex: 1, alignItems: "center" },
  weekValue: { fontSize: 34, fontWeight: "700" },
  weekLabel: { fontSize: 14, fontWeight: "500", marginTop: 4 },
  sectionTitle: { fontSize: 24, fontWeight: "700", marginTop: 18, marginBottom: 10 },
  stack: { gap: 12 },
  activityCard: { borderRadius: 24, paddingHorizontal: 16, paddingVertical: 18 },
  itemTitle: { fontSize: 18, fontWeight: "700", maxWidth: "62%" },
  calorieValue: { fontSize: 30, fontWeight: "700" },
  small: { fontSize: 14, fontWeight: "500" },
  metaRow: { marginTop: 10, flexDirection: "row", alignItems: "center", gap: 8 },
  typeChip: {
    minHeight: 30,
    borderRadius: 16,
    paddingHorizontal: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  typeChipText: { fontSize: 13, fontWeight: "700" },
  dateText: { marginTop: 12, fontSize: 14, fontWeight: "500" },
  end: { alignItems: "flex-end" },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "flex-end",
  },
  backdropTapZone: { flex: 1 },
  sheet: {
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    borderWidth: 1,
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 24,
    gap: 10,
  },
  sheetTitle: { fontSize: 33, fontWeight: "700" },
  closeButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  fieldLabel: { marginTop: 4, fontSize: 20, fontWeight: "600" },
  inputRow: {
    marginTop: 6,
    minHeight: 50,
    borderRadius: 14,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  fieldInput: { flex: 1, fontSize: 19, fontWeight: "500" },
  typeOptions: { marginTop: 6, flexDirection: "row", flexWrap: "wrap", gap: 8 },
  typeOptionChip: {
    minHeight: 36,
    borderRadius: 18,
    paddingHorizontal: 14,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  typeOptionText: { fontSize: 14, fontWeight: "700" },
  twoColRow: { flexDirection: "row", gap: 10 },
  fieldCol: { flex: 1 },
  submitButton: {
    marginTop: 6,
    minHeight: 54,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  submitText: { fontSize: 18, fontWeight: "700" },
});
