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
  getEmplacements,
  createEmplacement,
  updateEmplacement,
  deleteEmplacement,
} from "../../services/api";
import { checkEmplacementUsage } from "../../services/api";

export default function EmplacementList() {
  const [emplacements, setEmplacements] = useState<any[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [libelle, setLibelle] = useState("");
  const [description, setDescription] = useState("");

  const loadData = async () => {
    const res = await getEmplacements();
    setEmplacements(res.data);
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const openCreate = () => {
    setEditing(null);
    setLibelle("");
    setDescription("");
    setModalVisible(true);
  };

  const openEdit = (item: any) => {
    setEditing(item);
    setLibelle(item.libelle);
    setDescription(item.description || "");
    setModalVisible(true);
  };

  const handleSave = async () => {
    if (!libelle) {
      Alert.alert("Erreur", "Le libellé est obligatoire");
      return;
    }
    try {
      if (editing) {
        await updateEmplacement(editing.idEmplacement, { libelle, description });
      } else {
        await createEmplacement({ libelle, description });
      }
      setModalVisible(false);
      loadData();
    } catch (err) {
      Alert.alert("Erreur", "Impossible d'enregistrer");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const usageRes = await checkEmplacementUsage(id);
      if (usageRes.data.used) {
        Alert.alert(
          "Impossible de supprimer",
          `Cet emplacement est utilisé par ${usageRes.data.count} vendeur(s). Réassignez-les avant de le supprimer.`
        );
        return;
      }
    } catch (err) {

    }

    Alert.alert("Confirmer", "Supprimer cet emplacement ?", [
      { text: "Annuler", style: "cancel" },
      {
        text: "Supprimer",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteEmplacement(id);
            loadData();
          } catch (err: any) {
            if (err.response?.status === 409) {
              Alert.alert("Impossible", err.response.data.message);
            } else {
              Alert.alert("Erreur", "Une erreur est survenue");
            }
          }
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
        <Text style={styles.title}>Emplacements</Text>
        <TouchableOpacity onPress={openCreate}>
          <Text style={styles.addBtn}>+ Ajouter</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={emplacements}
        keyExtractor={(item) => item.idEmplacement.toString()}
        ListEmptyComponent={<Text style={styles.empty}>Aucun emplacement</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.libelle}>{item.libelle}</Text>
              {item.description ? (
                <Text style={styles.description}>{item.description}</Text>
              ) : null}
            </View>
            <TouchableOpacity onPress={() => openEdit(item)} style={styles.iconBtn}>
              <Text style={styles.iconText}>✎</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleDelete(item.idEmplacement)}
              style={styles.iconBtn}
            >
              <Text style={[styles.iconText, { color: "#ff6b6b" }]}>✕</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {editing ? "Modifier l'emplacement" : "Nouvel emplacement"}
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Libellé (ex: Allée A - Stand 12)"
              placeholderTextColor="#888"
              value={libelle}
              onChangeText={setLibelle}
            />
            <TextInput
              style={styles.input}
              placeholder="Description (optionnel)"
              placeholderTextColor="#888"
              value={description}
              onChangeText={setDescription}
            />
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelBtnText}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                <Text style={styles.saveBtnText}>Enregistrer</Text>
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
  empty: { color: "#666", textAlign: "center", marginTop: 40 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A1A1A",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    gap: 10,
  },
  libelle: { color: "#fff", fontWeight: "600", fontSize: 15 },
  description: { color: "#999", fontSize: 12, marginTop: 2 },
  iconBtn: { padding: 8 },
  iconText: { color: "#fff", fontSize: 16 },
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