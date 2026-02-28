import { Feather, Ionicons } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import { Animated, Easing, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { useThemeColors, useThemeMode } from "@/context/theme";
import { PageTransition } from "@/components/ui/PageTransition";

const settings = [
  { key: "notifications", label: "Notifications", icon: "bell" as const },
  { key: "export", label: "Export Data", icon: "download" as const },
  { key: "share", label: "Share Progress", icon: "share-2" as const },
];

export default function ProfileScreen() {
  const colors = useThemeColors();
  const { resolvedTheme, setMode } = useThemeMode();
  const isDark = resolvedTheme === "dark";
  const knobX = useRef(new Animated.Value(isDark ? 22 : 2)).current;

  useEffect(() => {
    Animated.timing(knobX, {
      toValue: isDark ? 22 : 2,
      duration: 180,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [isDark, knobX]);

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
            <Text style={styles.emoji}>💪</Text>
            <Text style={[styles.statValue, { color: colors.foreground }]}>156</Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Workouts</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.emoji}>🔥</Text>
            <Text style={[styles.statValue, { color: colors.foreground }]}>5d</Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Streak</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.emoji}>🏆</Text>
            <Text style={[styles.statValue, { color: colors.foreground }]}>4</Text>
            <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>Badges</Text>
          </View>
        </View>

        <View style={styles.settingsTitleRow}>
          <Feather name="settings" size={18} color={colors.foreground} />
          <Text style={[styles.settingsTitle, { color: colors.foreground }]}>Settings</Text>
        </View>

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

        {settings.map((item) => (
          <View key={item.key} style={[styles.settingCard, { backgroundColor: colors.card, borderColor: colors.border }]}> 
            <View style={styles.settingLeft}>
              <Feather name={item.icon} size={18} color={colors.foreground} />
              <Text style={[styles.settingLabel, { color: colors.foreground }]}>{item.label}</Text>
            </View>
          </View>
        ))}
        </ScrollView>
      </PageTransition>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { paddingHorizontal: 12, paddingTop: 10, paddingBottom: 24, gap: 14 },
  profileCard: {
    borderWidth: 1,
    borderRadius: 30,
    paddingVertical: 22,
    paddingHorizontal: 16,
    alignItems: "center",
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
  emoji: { fontSize: 20 },
  statValue: { marginTop: 6, fontSize: 34, fontWeight: "700" },
  statLabel: { marginTop: 2, fontSize: 14, fontWeight: "500" },
  settingsTitleRow: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 2, marginBottom: 2 },
  settingsTitle: { fontSize: 24, fontWeight: "700" },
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
