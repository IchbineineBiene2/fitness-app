import { Stack } from "expo-router";

import { AppProvider } from "@/context/app";
import { ThemeProvider } from "@/context/theme";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AppProvider>
        <Stack
          screenOptions={{
            headerShown: false,
            animation: "fade_from_bottom",
          }}
        />
      </AppProvider>
    </ThemeProvider>
  );
}
