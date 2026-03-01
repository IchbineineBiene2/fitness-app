import { PropsWithChildren } from "react";
import { SafeAreaView, StatusBar, StyleSheet, View } from "react-native";

import { useThemeColors, useThemeMode } from "@/context/theme";

type ScreenProps = PropsWithChildren<{
  disableTopPadding?: boolean;
}>;

export function Screen({ children, disableTopPadding = false }: ScreenProps) {
  const colors = useThemeColors();
  const { resolvedTheme } = useThemeMode();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={resolvedTheme === "dark" ? "light-content" : "dark-content"} />
      <View style={[styles.content, disableTopPadding && styles.contentNoTop]}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { flex: 1, paddingHorizontal: 12, paddingTop: 10 },
  contentNoTop: { paddingTop: 0 },
});
