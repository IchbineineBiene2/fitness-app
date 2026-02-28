import { Pressable, StyleSheet, Text } from "react-native";

import { useThemeColors } from "@/context/theme";

type ButtonVariant = "primary" | "secondary" | "muted";

type ButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: ButtonVariant;
};

export function Button({ title, onPress, disabled = false, variant = "primary" }: ButtonProps) {
  const colors = useThemeColors();

  const backgroundColor =
    variant === "secondary" ? colors.secondary : variant === "muted" ? colors.muted : colors.primary;

  const textColor =
    variant === "secondary"
      ? colors.secondaryForeground
      : variant === "muted"
        ? colors.foreground
        : colors.primaryForeground;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[styles.button, { backgroundColor, opacity: disabled ? 0.55 : 1 }]}
    >
      <Text style={[styles.label, { color: textColor }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: "700",
  },
});
