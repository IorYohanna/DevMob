import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Image,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons"; 
import { router } from "expo-router";
import { login } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); 
  const [loading, setLoading] = useState(false);
  const { setUser } = useAuth();

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert("Erreur", "Remplis tous les champs");
      return;
    }
    setLoading(true);
    try {
      const res = await login(username, password);
      setUser(res.data);
      router.replace("/(tabs)" as any);
    } catch (err) {
      Alert.alert("Erreur", "Identifiants incorrects");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} bounces={false}>
        <View style={styles.headerSection}>
          <Image
            source={require("../../assets/images/login.png")}
            style={styles.topImage}
            resizeMode="cover" 
          />
        </View>

        <View style={styles.cardContainer}>
          <Text style={styles.title}>Connexion</Text>
          <Text style={styles.subtitle}>Accédez à la gestion de vos vendeurs</Text>

          <View style={styles.inputWrapper}>
            <Ionicons name="mail-outline" size={20} color="#8DAEA8" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Nom d'utilisateur"
              placeholderTextColor="#A0C0B9"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputWrapper}>
            <Ionicons name="lock-closed-outline" size={20} color="#8DAEA8" style={styles.inputIcon} />
            <TextInput
              style={[styles.input, { flex: 1 }]}
              placeholder="Mot de passe"
              placeholderTextColor="#A0C0B9"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeIconContainer}
            >
              <Ionicons
                name={showPassword ? "eye-outline" : "eye-off-outline"}
                size={22}
                color="#8DAEA8"
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
            <Text style={styles.buttonText}>{loading ? "Connexion..." : "Connectez-vous"}</Text>
          </TouchableOpacity>

          
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F7F6", 
  },
  headerSection: {
    height: 280,
    width: "100%",
  },
  topImage: {
    width: "100%",
    height: "100%",
  },
  logo: {
    color: "#E0F2F1",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 2,
  },
  imageContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    height: 160,
  },

  cardContainer: {
    flex: 1,
    backgroundColor: "#F7FAF9",
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    marginTop: -35, 
    paddingHorizontal: 28,
    paddingTop: 32,
    paddingBottom: 40,
    shadowColor: "#004D40",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 8,
  },
  title: {
    color: "#004D40",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 22,
  },
  subtitle: {
    color: "#6A8E87",
    fontSize: 13,
    marginBottom: 28,
  },

  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: Platform.OS === "ios" ? 14 : 4,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E1EDE9",
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: "#004D40",
    fontSize: 14,
  },
  eyeIconContainer: {
    padding: 6,
  },

  button: {
    backgroundColor: "#007A70",
    marginTop: 15,
    borderRadius: 25,
    paddingVertical: 16,
    alignItems: "center",
    shadowColor: "#007A70",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 16,
  },

});