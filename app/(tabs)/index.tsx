import { Image } from "expo-image";
import { useState } from "react";
import { StyleSheet, TextInput } from "react-native";

import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { ThemedButton } from "@/components/ui/button";
import { ThemedPressable } from "@/components/ui/pressable";

export default function HomeScreen() {
  const [text, setText] = useState("");

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#2a7e97", dark: "#23809c" }}
      headerImage={
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">hello!!</ThemedText>
        <ThemedButton
          title="Button"
          onPress={() => alert("ginpindot mo")}
          style={{ marginBottom: 8 }}
        />
        <ThemedPressable
          onPress={() => alert("Pressable pressed!")}
          style={{
            padding: 16,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: "#ccc",
          }}
        />
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder="Enter text here"
          placeholderTextColor="white"
        />
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  input: {
    height: 40,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
