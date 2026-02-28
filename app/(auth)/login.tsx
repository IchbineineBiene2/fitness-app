import { Feather, Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

import { Card } from "@/components/ui/Card";
import { Screen } from "@/components/ui/Screen";
import { useThemeColors } from "@/context/theme";

export default function LoginScreen() {
  const colors = useThemeColors();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Card style={[styles.shell, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.header}>
            <View style={[styles.logo, { backgroundColor: colors.muted }]}> 
              <Ionicons name="flash" size={34} color={colors.foreground} />
            </View>
            <Text style={[styles.title, { color: colors.foreground }]}>Welcome Back</Text>
            <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>Sign in to continue your fitness journey</Text>
          </View>

          <View style={[styles.formCard, { borderColor: colors.border }]}> 
            <Text style={[styles.label, { color: colors.foreground }]}>Email</Text>
            <View style={[styles.inputWrap, { backgroundColor: colors.muted, borderColor: colors.border }]}> 
              <Feather name="mail" size={18} color={colors.mutedForeground} />
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="you@example.com"
                placeholderTextColor={colors.mutedForeground}
                autoCapitalize="none"
                keyboardType="email-address"
                style={[styles.input, { color: colors.foreground }]}
              />
            </View>

            <Text style={[styles.label, styles.mt16, { color: colors.foreground }]}>Password</Text>
            <View style={[styles.inputWrap, { backgroundColor: colors.muted, borderColor: colors.border }]}> 
              <Feather name="lock" size={18} color={colors.mutedForeground} />
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                placeholderTextColor={colors.mutedForeground}
                secureTextEntry={!showPassword}
                style={[styles.input, { color: colors.foreground }]}
              />
              <Pressable onPress={() => setShowPassword((v) => !v)}>
                <Feather name={showPassword ? "eye-off" : "eye"} size={18} color={colors.mutedForeground} />
              </Pressable>
            </View>

            <Pressable style={styles.forgotWrap}>
              <Text style={[styles.forgot, { color: colors.primary }]}>Forgot password?</Text>
            </Pressable>

            <Pressable
              onPress={() => router.replace("/(tabs)/home")}
              style={[styles.signInBtn, { backgroundColor: colors.primary }]}
            >
              <Text style={[styles.signInText, { color: colors.primaryForeground }]}>Sign In  →</Text>
            </Pressable>

            <View style={styles.socialRow}>
              <Pressable style={[styles.socialBtn, { backgroundColor: colors.muted, borderColor: colors.border }]}>
                <Ionicons name="logo-google" size={18} color={colors.foreground} />
                <Text style={[styles.socialText, { color: colors.foreground }]}>Google</Text>
              </Pressable>

              <Pressable style={[styles.socialBtn, { backgroundColor: colors.muted, borderColor: colors.border }]}>
                <Ionicons name="logo-apple" size={18} color={colors.foreground} />
                <Text style={[styles.socialText, { color: colors.foreground }]}>Apple</Text>
              </Pressable>
            </View>

            <View style={styles.signupRow}>
              <Text style={[styles.signupMuted, { color: colors.mutedForeground }]}>Don't have an account? </Text>
              <Text style={[styles.signupLink, { color: colors.primary }]}>Sign up</Text>
            </View>

            <View style={[styles.demo, { backgroundColor: colors.muted }]}> 
              <Text style={[styles.demoText, { color: colors.mutedForeground }]}>Demo: Use any email & password to login</Text>
            </View>
          </View>
        </Card>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    paddingBottom: 20,
  },
  shell: {
    borderRadius: 32,
    padding: 14,
  },
  header: {
    alignItems: "center",
    paddingVertical: 14,
  },
  logo: {
    width: 82,
    height: 82,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  title: {
    fontSize: 42,
    fontWeight: "800",
  },
  subtitle: {
    marginTop: 6,
    fontSize: 16,
    fontWeight: "500",
  },
  formCard: {
    marginTop: 8,
    borderWidth: 1,
    borderRadius: 28,
    padding: 16,
  },
  label: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 8,
  },
  mt16: {
    marginTop: 10,
  },
  inputWrap: {
    height: 54,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 18,
    fontWeight: "500",
  },
  forgotWrap: {
    marginTop: 12,
    alignSelf: "flex-end",
  },
  forgot: {
    fontSize: 15,
    fontWeight: "700",
  },
  signInBtn: {
    marginTop: 16,
    height: 56,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  signInText: {
    fontSize: 26,
    fontWeight: "800",
  },
  socialRow: {
    marginTop: 12,
    flexDirection: "row",
    gap: 10,
  },
  socialBtn: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
  },
  socialText: {
    fontSize: 16,
    fontWeight: "700",
  },
  signupRow: {
    marginTop: 14,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  signupMuted: {
    fontSize: 15,
    fontWeight: "500",
  },
  signupLink: {
    fontSize: 15,
    fontWeight: "700",
  },
  demo: {
    marginTop: 12,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 10,
  },
  demoText: {
    textAlign: "center",
    fontSize: 14,
    fontWeight: "500",
  },
});
