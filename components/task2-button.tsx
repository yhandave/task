import { ThemedText } from "@/components/themed-text";
import { useThemeColor } from "@/hooks/use-theme-color";
import * as Haptics from "expo-haptics";
import React from "react";
import { Pressable, StyleSheet, TextStyle, ViewStyle } from "react-native";
import Animated, {
    runOnJS,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming,
} from "react-native-reanimated";

export type Task2ButtonProps = {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary";
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
};

export function Task2Button({
  title,
  onPress,
  variant = "primary",
  disabled = false,
  style,
  textStyle,
}: Task2ButtonProps) {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const tintColor = useThemeColor({}, "tint");
  const backgroundColor = useThemeColor({}, "background");
  const textColor = useThemeColor({}, "text");

  const handlePressIn = () => {
    scale.value = withSpring(0.95);
    opacity.value = withTiming(0.8);
    runOnJS(Haptics.impactAsync)(Haptics.ImpactFeedbackStyle.Light);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
    opacity.value = withTiming(1);
  };

  const handlePress = () => {
    runOnJS(Haptics.notificationAsync)(
      Haptics.NotificationFeedbackType.Success,
    );
    runOnJS(onPress)();
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const getButtonStyle = () => {
    const baseStyle = [styles.button, animatedStyle];

    if (variant === "primary") {
      return [
        ...baseStyle,
        { backgroundColor: tintColor },
        disabled && styles.disabled,
        style,
      ];
    } else {
      return [
        ...baseStyle,
        { backgroundColor, borderColor: tintColor, borderWidth: 2 },
        disabled && styles.disabled,
        style,
      ];
    }
  };

  const getTextStyle = () => {
    if (variant === "primary") {
      return [styles.text, { color: backgroundColor }, textStyle];
    } else {
      return [styles.text, { color: textColor }, textStyle];
    }
  };

  return (
    <Animated.View style={getButtonStyle()}>
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={handlePress}
        disabled={disabled}
        style={styles.pressable}
      >
        <ThemedText style={getTextStyle()}>{title}</ThemedText>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 16,
    paddingHorizontal: 24,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    minWidth: 120,
  },
  pressable: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  disabled: {
    opacity: 0.5,
  },
});
