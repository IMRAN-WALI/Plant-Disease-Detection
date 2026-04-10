/* eslint-disable react/no-unescaped-entities */
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState, useEffect } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  Alert,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";

import ScreenBackground from "../components/ScreenBackground";
import { Colors } from "../constants/theme";

// Firebase Imports
import { auth } from "../Config/Firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [generalError, setGeneralError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Clear form jab screen focus ho
  useEffect(() => {
    // Clear previous data
    setEmail("");
    setPassword("");
    setEmailError("");
    setPasswordError("");
    setGeneralError("");
  }, []);

  const handleLogin = async () => {
    // Reset errors
    setEmailError("");
    setPasswordError("");
    setGeneralError("");

    let valid = true;

    if (!email.includes("@")) {
      setEmailError("Please enter a valid email address");
      valid = false;
    }
    if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters");
      valid = false;
    }

    if (!valid) return;

    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      Alert.alert("Success", "Logged in successfully!");
      // Force clear form after successful login
      setEmail("");
      setPassword("");
      router.replace("/select");
    } catch (error) {
      console.log("Login Error:", error.code);

      if (
        error.code === "auth/user-not-found" ||
        error.code === "auth/wrong-password"
      ) {
        setGeneralError("Invalid email or password");
      } else if (error.code === "auth/invalid-email") {
        setEmailError("Invalid email address");
      } else {
        setGeneralError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <ScreenBackground>
        <Pressable style={styles.container} onPress={Keyboard.dismiss}>
          {/* Back Button */}
          <Pressable onPress={() => router.back()} style={styles.back}>
            <Ionicons name="arrow-back" size={24} color="#0F172A" />
          </Pressable>

          <Text style={styles.header}>Welcome Back</Text>

          {/* Logo */}
          <View style={styles.logoCircle}>
            <Ionicons name="leaf" size={40} color="#fff" />
          </View>

          {/* Email Input */}
          <TextInput
            placeholder="Email address"
            style={[styles.input, emailError ? styles.inputError : null]}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />
          {emailError ? (
            <Text style={styles.errorText}>{emailError}</Text>
          ) : null}

          {/* Password Input */}
          <View style={styles.passwordContainer}>
            <TextInput
              placeholder="Password"
              secureTextEntry={!showPassword}
              style={[
                styles.input,
                styles.passwordInput,
                passwordError ? styles.inputError : null,
              ]}
              value={password}
              onChangeText={setPassword}
            />
            <Pressable
              style={styles.eyeIcon}
              onPress={() => setShowPassword(!showPassword)}
            >
              <Ionicons
                name={showPassword ? "eye-off" : "eye"}
                size={22}
                color="#64748B"
              />
            </Pressable>
          </View>
          {passwordError ? (
            <Text style={styles.errorText}>{passwordError}</Text>
          ) : null}

          {/* General Error */}
          {generalError ? (
            <Text style={styles.errorText}>{generalError}</Text>
          ) : null}

          {/* Login Button */}
          <Pressable
            style={styles.primaryBtn}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text style={styles.primaryText}>Login</Text>
            )}
          </Pressable>

          {/* Signup Link */}
          <Pressable onPress={() => router.push("/signup")}>
            <Text style={styles.link}>
              Don't have an account?{" "}
              <Text style={styles.linkHighlight}>Create Account</Text>
            </Text>
          </Pressable>
        </Pressable>
      </ScreenBackground>
    </TouchableWithoutFeedback>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "transparent",
  },
  back: {
    marginTop: 30,
    alignSelf: "flex-start",
  },
  header: {
    textAlign: "center",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 12,
    color: "#0F172A",
  },
  logoCircle: {
    alignSelf: "center",
    backgroundColor: Colors.light.tint,
    padding: 25,
    borderRadius: 50,
    marginBottom: 40,
    shadowColor: Colors.light.tint,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  input: {
    borderWidth: 1.5,
    borderColor: "#E2E8F0",
    borderRadius: 15,
    padding: 15,
    marginBottom: 5,
    fontSize: 15,
    backgroundColor: "#fff",
  },
  passwordContainer: {
    position: "relative",
    marginBottom: 5,
  },
  passwordInput: {
    paddingRight: 50,
  },
  eyeIcon: {
    position: "absolute",
    right: 15,
    top: "40%",
    transform: [{ translateY: -12 }],
    padding: 4,
  },
  inputError: {
    borderColor: "#EF4444",
  },
  errorText: {
    color: "#EF4444",
    fontSize: 13,
    marginBottom: 10,
    marginLeft: 8,
  },
  primaryBtn: {
    backgroundColor: Colors.light.tint,
    paddingVertical: 16,
    borderRadius: 16,
    marginTop: 20,
    shadowColor: Colors.light.tint,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  primaryText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "600",
    fontSize: 17,
  },
  link: {
    textAlign: "center",
    marginTop: 24,
    color: "#64748B",
    fontSize: 15,
  },
  linkHighlight: {
    color: Colors.light.tint,
    fontWeight: "600",
  },
});
