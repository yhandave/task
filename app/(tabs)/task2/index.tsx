import { Image } from "expo-image";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

import ParallaxScrollView from "@/components/parallax-scroll-view";
import { Task2Button } from "@/components/task2-button";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

export default function HomeScreen() {
  const [showShape, setShowShape] = useState(false);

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
      <ThemedView style={styles.container}>
        {}
        <View style={styles.textSection}>
          <ThemedText type="title">Shape Preview</ThemedText>
          <ThemedText style={styles.subtitle}>
            {showShape ? "Tap the button to hide the shape." : "Tap the button to show the shape."}
          </ThemedText>
        </View>

        
        <Task2Button
          title={showShape ? "Hide Shape" : "Show Shape"}
          onPress={() => setShowShape(!showShape)}
          variant="primary"
        />

        
        {showShape && (
          <View style={styles.shapeWrapper}>
            <View style={styles.square} />
          </View>
        )}
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    gap: 16,
  },
  textSection: {
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.6,
  },
  shapeWrapper: {
    marginTop: 30,
    height: 150,
    backgroundColor: "rgba(120, 120, 120, 0.05)",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(120, 120, 120, 0.1)",
  },
  square: {
    width: 80,
    height: 80,
    backgroundColor: "#4ecdc4",
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});