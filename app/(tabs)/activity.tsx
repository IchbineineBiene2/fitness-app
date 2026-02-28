import { ScrollView, StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/Card";
import { PageTransition } from "@/components/ui/PageTransition";
import { Screen } from "@/components/ui/Screen";
import { useAppData } from "@/context/app";
import { useThemeColors } from "@/context/theme";

export default function ActivityScreen() {
  const colors = useThemeColors();
  const { activities } = useAppData();

  return (
    <Screen>
      <PageTransition>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.gapBottom}>
        <Text style={[styles.h1, { color: colors.foreground }]}>Activity</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>Log and review your training sessions.</Text>

        <View style={styles.stack}>
          {activities.map((item) => (
            <Card key={item.id}>
              <View style={styles.rowBetween}>
                <View>
                  <Text style={[styles.itemTitle, { color: colors.cardForeground }]}>{item.name}</Text>
                  <Text style={[styles.small, { color: colors.mutedForeground }]}>{item.time}</Text>
                </View>
                <View style={styles.end}>
                  <Text style={[styles.itemTitle, { color: colors.foreground }]}>{item.calories} cal</Text>
                  <Text style={[styles.small, { color: colors.mutedForeground }]}>{item.duration}</Text>
                </View>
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
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  itemTitle: { fontSize: 18, fontWeight: "700" },
  small: { fontSize: 14, fontWeight: "500", marginTop: 3 },
  end: { alignItems: "flex-end" },
});
