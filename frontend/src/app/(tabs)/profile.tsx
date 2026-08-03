import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useAuth } from "../../context/AuthContext";
import { changePassword } from "../../services/api";
import { Header } from "../../components/Header";
import { profileStyle as styles } from "../../styles/profileStyle";
import { colors } from "../../theme/colors";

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
    Alert.alert(
      "Déconnexion",
      "Voulez-vous vraiment vous déconnecter ?",
      [
        { text: "Annuler", style: "cancel" },
        {
          text: "Déconnexion",
          style: "destructive",
          onPress: () => {
            logout();
            router.replace("/login");
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Header
        title="Profil"
        rightIcon="log-out-outline"
        rightColor={colors.textPrimary}
        rightBg={colors.surface}
        onRightPress={handleLogout}
      />

      <View style={styles.content}>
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
        <View style={styles.formCard}>
          <TextInput
            style={styles.input}
            placeholder="Nouveau mot de passe"
            placeholderTextColor={colors.textMuted}
            secureTextEntry
            value={newPassword}
            onChangeText={setNewPassword}
          />
          <TextInput
            style={styles.input}
            placeholder="Confirmer le mot de passe"
            placeholderTextColor={colors.textMuted}
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
          <TouchableOpacity
            style={styles.saveBtn}
            onPress={handleChangePassword}
            disabled={loading}
            activeOpacity={0.85}
          >
            <Ionicons name="checkmark-circle-outline" size={18} color={colors.white} style={{ marginRight: 8 }} />
            <Text style={styles.saveBtnText}>{loading ? "..." : "Mettre à jour"}</Text>
          </TouchableOpacity>
        </View>

        {user?.role === "ADMIN" && (
          <>
            <Text style={styles.sectionTitle}>Administration</Text>
            <View style={styles.adminGroup}>
              <TouchableOpacity
                style={styles.adminRow}
                onPress={() => router.push("/admin/utilisateurs" as any)}
                activeOpacity={0.7}
              >
                <View style={styles.adminIconBox}>
                  <Ionicons name="people-outline" size={18} color={colors.primary} />
                </View>
                <Text style={styles.adminRowText}>Gérer les comptes administrateurs</Text>
                <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.adminRow, { borderBottomWidth: 0 }]}
                onPress={() => router.push("/emplacement" as any)}
                activeOpacity={0.7}
              >
                <View style={styles.adminIconBox}>
                  <Ionicons name="location-outline" size={18} color={colors.primary} />
                </View>
                <Text style={styles.adminRowText}>Gérer les emplacements</Text>
                <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
              </TouchableOpacity>
            </View>
          </>
        )}

        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.8}>
          <Ionicons name="log-out-outline" size={18} color={colors.danger} style={{ marginRight: 8 }} />
          <Text style={styles.logoutBtnText}>Déconnexion</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}