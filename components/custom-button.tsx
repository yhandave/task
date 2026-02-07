import { ThemedText } from "@/components/themed-text";
import { useThemeColor } from "@/hooks/use-theme-color";
import {
    Pressable,
    StyleSheet,
    type PressableProps,
    type ViewStyle,
} from "react-native";

export type CustomButtonProps = Omit<PressableProps, "style"> & {
  lightColor?: string;
  darkColor?: string;
  title: string;
  variant?: "primary" | "secondary" | "success" | "danger";
  size?: "small" | "medium" | "large";
  style?: ViewStyle;
};

export function CustomButton({
  style,
  lightColor,
  darkColor,
  title,
  variant = "primary",
  size = "medium",
  ...rest
}: CustomButtonProps) {
  const getBackgroundColor = () => {
    switch (variant) {
      case "primary":
        return useThemeColor({ light: lightColor, dark: darkColor }, "tint");
      case "secondary":
        return useThemeColor(
          { light: lightColor, dark: darkColor },
          "background",
        );
      case "success":
        return "#28a745";
      case "danger":
        return "#dc3545";
      default:
        return useThemeColor({ light: lightColor, dark: darkColor }, "tint");
    }
  };

  const getTextColor = () => {
    switch (variant) {
      case "primary":
        return useThemeColor({}, "background");
      case "secondary":
        return useThemeColor({}, "text");
      case "success":
      case "danger":
        return "white";
      default:
        return useThemeColor({}, "background");
    }
  };

  const backgroundColor = getBackgroundColor();
  const textColor = getTextColor();

  const getSizeStyles = () => {
    switch (size) {
      case "small":
        return styles.small;
      case "large":
        return styles.large;
      default:
        return styles.medium;
    }
  };

  return (
    <Pressable
      style={[
        styles.base,
        getSizeStyles(),
        { backgroundColor },
        variant === "secondary" && styles.secondary,
        style,
      ]}
      {...rest}
    >
      <ThemedText style={[{ color: textColor }, styles.text]}>
        {title}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
  },
  small: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  medium: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  large: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  secondary: {
    borderWidth: 1,
    borderColor: "#ccc",
  },
  text: {
    fontWeight: "600",
  },
});
