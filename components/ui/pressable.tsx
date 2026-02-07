import { useThemeColor } from "@/hooks/use-theme-color";
import { Pressable, type PressableProps, type ViewStyle } from "react-native";

export type ThemedPressableProps = Omit<PressableProps, "style"> & {
  lightColor?: string;
  darkColor?: string;
  style?: ViewStyle;
};

export function ThemedPressable({
  style,
  lightColor,
  darkColor,
  ...otherProps
}: ThemedPressableProps) {
  const backgroundColor = useThemeColor(
    { light: lightColor, dark: darkColor },
    "background",
  );

  return <Pressable style={[{ backgroundColor }, style]} {...otherProps} />;
}
