import React, { useState, useCallback } from "react";
import { View, Text, FlatList, TextInput, TouchableOpacity, Alert, Modal } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import { getUtilisateurs, createUtilisateur, deleteUtilisateur } from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { Header } from "../../components/Header";
import { utilisateursStyle as styles } from "../../styles/utilisateursStyle";
import { colors } from "../../theme/colors";

export default function UtilisateursList() {
  const [utilisateurs, setUtilisateurs] = useState<any[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // State pour voir/masquer le mot de passe
  const { user: currentUser } = useAuth();

  const loadData = async () => {
    const res = await getUtilisateurs();
    setUtilisateurs(res.data);
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const handleCreate = async () => {
    if (!username || !password) {
      Alert.alert("Erreur", "Tous les champs sont obligatoires");
      return;
    }
    try {
      await createUtilisateur({ username, password, role: "ADMIN" });
      setModalVisible(false);
      setUsername("");
      setPassword("");
      setShowPassword(false);
      loadData();
    } catch (err) {
      Alert.alert("Erreur", "Impossible de créer le compte (nom déjà pris ?)");
    }
  };

  const handleDelete = (id: string) => {
    if (id === currentUser?.id.toString()) {
      Alert.alert("Erreur", "Vous ne pouvez pas supprimer votre propre compte");
      return;
    }
    Alert.alert("Confirmer", "Supprimer ce compte ?", [
      { text: "Annuler", style: "cancel" },
      {
        text: "Supprimer",
        style: "destructive",
        onPress: async () => {
          await deleteUtilisateur(id);
          loadData();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Header
        title="Administrateurs"
        showBack
        rightIcon="add"
        rightLabel="Ajouter"
        rightColor={colors.primary}
        rightBg={colors.successBg}
        onRightPress={() => {
          setShowPassword(false);
          setModalVisible(true);
        }}
      />

      <FlatList
        data={utilisateurs}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="people-outline" size={32} color={colors.textMuted} />
            <Text style={styles.empty}>Aucun administrateur</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardAvatar}>
              <Text style={styles.cardAvatarText}>{item.username.charAt(0).toUpperCase()}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.username}>{item.username}</Text>
              <Text style={styles.role}>{item.role}</Text>
            </View>
            <TouchableOpacity onPress={() => handleDelete(item.id.toString())} style={styles.iconBtn} hitSlop={8}>
              <Ionicons name="trash-outline" size={18} color={colors.danger} />
            </TouchableOpacity>
          </View>
        )}
      />

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Nouvel administrateur</Text>
            
            <TextInput
              style={styles.input}
              placeholder="Nom d'utilisateur"
              placeholderTextColor={colors.textMuted}
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />

            {/* Champ Mot de passe avec toggle Voir/Masquer */}
            <View
              style={[
                styles.input,
                {
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingRight: 10,
                },
              ]}
            >
              <TextInput
                style={{ flex: 1, paddingVertical: 0, color: colors.textPrimary }}
                placeholder="Mot de passe"
                placeholderTextColor={colors.textMuted}
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={{ padding: 4 }}>
                <Ionicons
                  name={showPassword ? "eye-outline" : "eye-off-outline"}
                  size={20}
                  color={colors.textMuted}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => {
                  setModalVisible(false);
                  setShowPassword(false);
                }}
              >
                <Text style={styles.cancelBtnText}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={handleCreate}>
                <Text style={styles.saveBtnText}>Créer</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}