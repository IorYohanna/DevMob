import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Modal,
} from "react-native";
import { router, useFocusEffect } from "expo-router";
import {
  getUtilisateurs,
  createUtilisateur,
  deleteUtilisateur,
} from "../../services/api";
import { useAuth } from "../../context/AuthContext";

export default function UtilisateursList() {
  const [utilisateurs, setUtilisateurs] = useState<any[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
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
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>← Retour</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Administrateurs</Text>
        <TouchableOpacity onPress={() => setModalVisible(true)}>
          <Text style={styles.addBtn}>+ Ajouter</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={utilisateurs}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.username}>{item.username}</Text>
              <Text style={styles.role}>{item.role}</Text>
            </View>
            <TouchableOpacity onPress={() => handleDelete(item.id.toString())} style={styles.iconBtn}>
              <Text style={[styles.iconText, { color: "#ff6b6b" }]}>✕</Text>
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
              placeholderTextColor="#888"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />
            <TextInput
              style={styles.input}
              placeholder="Mot de passe"
              placeholderTextColor="#888"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setModalVisible(false)}>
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

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0D0D0D", paddingTop: 60, paddingHorizontal: 20 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  back: { color: "#aaa", fontSize: 14 },
  title: { color: "#fff", fontSize: 18, fontWeight: "700" },
  addBtn: { color: "#4ade80", fontSize: 14, fontWeight: "600" },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A1A1A",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  username: { color: "#fff", fontWeight: "600", fontSize: 15 },
  role: { color: "#999", fontSize: 12, marginTop: 2 },
  iconBtn: { padding: 8 },
  iconText: { fontSize: 16 },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.6)", justifyContent: "flex-end" },
  modalContent: { backgroundColor: "#1A1A1A", borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 24 },
  modalTitle: { color: "#fff", fontSize: 18, fontWeight: "700", marginBottom: 16 },
  input: {
    backgroundColor: "#0D0D0D",
    borderRadius: 12,
    padding: 14,
    color: "#fff",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#2A2A2A",
  },
  modalActions: { flexDirection: "row", gap: 10, marginTop: 10 },
  cancelBtn: { flex: 1, padding: 14, borderRadius: 12, alignItems: "center", backgroundColor: "#2A2A2A" },
  cancelBtnText: { color: "#fff", fontWeight: "600" },
  saveBtn: { flex: 1, padding: 14, borderRadius: 12, alignItems: "center", backgroundColor: "#fff" },
  saveBtnText: { fontWeight: "700" },
});