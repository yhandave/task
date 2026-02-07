import { ThemedText } from "@/components/themed-text";
import { useThemeColor } from "@/hooks/use-theme-color";
import {
    Pressable,
    StyleSheet,
    type PressableProps,
    type ViewStyle,
} from "react-native";

export type ThemedButtonProps = Omit<PressableProps, "style"> & {
  lightColor?: string;
  darkColor?: string;
  title: string;
  type?: "primary" | "secondary";
  style?: ViewStyle;
};

export function ThemedButton({
  style,
  lightColor,
  darkColor,
  title,
  type = "primary",
  ...rest
}: ThemedButtonProps) {
  const backgroundColor = useThemeColor(
    { light: lightColor, dark: darkColor },
    type === "primary" ? "tint" : "background",
  );
  const textColor = useThemeColor(
    {},
    type === "primary" ? "background" : "text",
  );

  return (
    <Pressable
      style={[
        { backgroundColor },
        type === "primary" ? styles.primary : styles.secondary,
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
  primary: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  secondary: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#ccc",
  },
  text: {
    fontWeight: "600",
  },
});
