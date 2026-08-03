import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { useAuth } from "../../context/AuthContext";
import { changePassword } from "../../services/api";

export default function Profile() {
  const { user, logout } = useAuth();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChangePassword = async () => {
    if (!newPassword || newPassword.length < 4) {
      Alert.alert("Erreur", "Le mot de passe doit faire au moins 4 caractères");
      return;
    }
    if (newPassword !== confirmPassword) {
      Alert.alert("Erreur", "Les mots de passe ne correspondent pas");
      return;
    }
    setLoading(true);
    try {
      await changePassword(user!.id.toString(), newPassword);
      Alert.alert("Succès", "Mot de passe mis à jour");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      Alert.alert("Erreur", "Impossible de mettre à jour le mot de passe");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profil</Text>

      <View style={styles.infoCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user?.username.charAt(0).toUpperCase()}</Text>
        </View>
        <Text style={styles.username}>{user?.username}</Text>
        <View style={styles.roleBadge}>
          <Text style={styles.roleText}>{user?.role}</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Changer le mot de passe</Text>
      <TextInput
        style={styles.input}
        placeholder="Nouveau mot de passe"
        placeholderTextColor="#888"
        secureTextEntry
        value={newPassword}
        onChangeText={setNewPassword}
      />
      <TextInput
        style={styles.input}
        placeholder="Confirmer le mot de passe"
        placeholderTextColor="#888"
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />
      <TouchableOpacity style={styles.saveBtn} onPress={handleChangePassword} disabled={loading}>
        <Text style={styles.saveBtnText}>{loading ? "..." : "Mettre à jour"}</Text>
      </TouchableOpacity>

      {user?.role === "ADMIN" && (
        <>
          <Text style={styles.sectionTitle}>Administration</Text>
          <TouchableOpacity
            style={styles.adminBtn}
            onPress={() => router.push("/admin/utilisateurs" as any)}
          >
            <Text style={styles.adminBtnText}>Gérer les comptes administrateurs</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.adminBtn}
            onPress={() => router.push("/emplacement" as any)}
          >
            <Text style={styles.adminBtnText}>Gérer les emplacements</Text>
          </TouchableOpacity>
        </>
      )}

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutBtnText}>Déconnexion</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0D0D0D", paddingTop: 60, paddingHorizontal: 20 },
  title: { color: "#fff", fontSize: 26, fontWeight: "700", marginBottom: 24 },
  infoCard: {
    backgroundColor: "#1A1A1A",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    marginBottom: 30,
    borderWidth: 1,
    borderColor: "#2A2A2A",
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  avatarText: { fontSize: 26, fontWeight: "700" },
  username: { color: "#fff", fontSize: 18, fontWeight: "600" },
  roleBadge: { backgroundColor: "#2A2A2A", borderRadius: 20, paddingHorizontal: 12, paddingVertical: 4, marginTop: 8 },
  roleText: { color: "#aaa", fontSize: 12 },
  sectionTitle: { color: "#fff", fontSize: 15, fontWeight: "600", marginBottom: 12, marginTop: 10 },
  input: {
    backgroundColor: "#1A1A1A",
    borderRadius: 12,
    padding: 14,
    color: "#fff",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#2A2A2A",
  },
  saveBtn: { backgroundColor: "#fff", padding: 14, borderRadius: 12, alignItems: "center", marginBottom: 10 },
  saveBtnText: { fontWeight: "700" },
  adminBtn: { backgroundColor: "#1A1A1A", padding: 14, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: "#2A2A2A" },
  adminBtnText: { color: "#fff", fontWeight: "600" },
  logoutBtn: { padding: 14, borderRadius: 12, alignItems: "center", marginTop: 20, marginBottom: 40 },
  logoutBtnText: { color: "#ff6b6b", fontWeight: "600" },
});