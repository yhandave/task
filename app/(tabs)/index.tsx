import { Image } from "expo-image";
import { useState } from "react";
import { Dimensions, StyleSheet, TextInput, View } from "react-native";

import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { ThemedButton } from "@/components/ui/button";
import { ThemedPressable } from "@/components/ui/pressable";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  const [email, setEmail] = useState("");

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#2D2D2D", dark: "#000000" }}
      headerImage={
        <Image
          source="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1000"
          style={styles.headerImage}
        />
      }
    >
      <ThemedView style={styles.loginContainer}>
        
        <View style={styles.welcomeSection}>
          <ThemedText type="title" style={styles.title}>
            Welcome!!!
          </ThemedText>
          <ThemedText style={styles.subtitle}>
            Enter your credentials to access your account
          </ThemedText>
        </View>

      
        <View style={styles.form}>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Email Address"
            placeholderTextColor="#999"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <ThemedButton
            title="Sign In"
            onPress={() => alert("Login successful")}
            style={styles.loginButton}
          />

          <View style={styles.footer}>
            <ThemedText>Don't have an account?</ThemedText>
            <ThemedPressable
              onPress={() => alert("Sign Up pressed")}
              style={styles.signUpPressable}
            >
              <ThemedText style={styles.signUpText}>Create Account</ThemedText>
            </ThemedPressable>
          </View>
        </View>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    width: "100%",
    height: "100%",
    opacity: 0.6,
  },
  loginContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  welcomeSection: {
    marginBottom: 32,
    alignItems: "flex-start",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.7,
  },
  form: {
    width: "100%",
    gap: 16,
  },
  input: {
    height: 56,
    borderColor: "#333",
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 16,
    backgroundColor: "#121212",
    color: "white",
    fontSize: 16,
  },
  loginButton: {
    height: 56,
    borderRadius: 12,
    marginTop: 10,
    backgroundColor: "#007AFF", 
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
    gap: 8,
  },
  signUpPressable: {
    paddingVertical: 4,
  },
  signUpText: {
    color: "#007AFF",
    fontWeight: "600",
  },
});
