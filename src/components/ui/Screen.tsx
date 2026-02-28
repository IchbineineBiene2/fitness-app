import { PropsWithChildren } from "react";
import { SafeAreaView, StatusBar, StyleSheet, View } from "react-native";

import { useThemeColors, useThemeMode } from "@/context/theme";

export function Screen({ children }: PropsWithChildren) {
  const colors = useThemeColors();
  const { resolvedTheme } = useThemeMode();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={resolvedTheme === "dark" ? "light-content" : "dark-content"} />
      <View style={styles.content}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { flex: 1, paddingHorizontal: 12, paddingTop: 10 },
});
