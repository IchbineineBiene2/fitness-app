import { PropsWithChildren, useEffect } from "react";
import { Easing } from "react-native-reanimated";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { useIsFocused } from "@react-navigation/native";

export function PageTransition({ children }: PropsWithChildren) {
  const isFocused = useIsFocused();
  const opacity = useSharedValue(isFocused ? 1 : 0.85);
  const translateY = useSharedValue(isFocused ? 0 : 8);
  const scale = useSharedValue(isFocused ? 1 : 0.985);

  useEffect(() => {
    opacity.value = withTiming(isFocused ? 1 : 0.85, {
      duration: 180,
      easing: Easing.out(Easing.cubic),
    });
    translateY.value = withTiming(isFocused ? 0 : 8, {
      duration: 200,
      easing: Easing.out(Easing.cubic),
    });
    scale.value = withTiming(isFocused ? 1 : 0.985, {
      duration: 200,
      easing: Easing.out(Easing.cubic),
    });
  }, [isFocused, opacity, scale, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }, { scale: scale.value }],
  }));

  return <Animated.View style={[{ flex: 1 }, animatedStyle]}>{children}</Animated.View>;
}

