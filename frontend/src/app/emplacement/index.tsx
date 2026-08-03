import React, { useState, useCallback } from "react";
import { View, Text, FlatList, TextInput, TouchableOpacity, Alert, Modal } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import {
  getEmplacements,
  createEmplacement,
  updateEmplacement,
  deleteEmplacement,
  checkEmplacementUsage,
} from "../../services/api";
import { Header } from "../../components/Header";
import { emplacementStyle as styles } from "../../styles/emplacementStyle";
import { colors } from "../../theme/colors";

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
      // on tente quand même la suppression, le back renverra 409 si besoin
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
      <Header
        title="Emplacements"
        showBack
        rightIcon="add"
        rightLabel="Ajouter"
        rightColor={colors.primary}
        rightBg={colors.successBg}
        onRightPress={openCreate}
      />

      <FlatList
        data={emplacements}
        keyExtractor={(item) => item.idEmplacement.toString()}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="location-outline" size={32} color={colors.textMuted} />
            <Text style={styles.empty}>Aucun emplacement</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardIconBox}>
              <Ionicons name="location-outline" size={18} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.libelle}>{item.libelle}</Text>
              {item.description ? <Text style={styles.description}>{item.description}</Text> : null}
            </View>
            <TouchableOpacity onPress={() => openEdit(item)} style={styles.iconBtn} hitSlop={8}>
              <Ionicons name="create-outline" size={18} color={colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleDelete(item.idEmplacement)} style={styles.iconBtn} hitSlop={8}>
              <Ionicons name="trash-outline" size={18} color={colors.danger} />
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
              placeholderTextColor={colors.textMuted}
              value={libelle}
              onChangeText={setLibelle}
            />
            <TextInput
              style={styles.input}
              placeholder="Description (optionnel)"
              placeholderTextColor={colors.textMuted}
              value={description}
              onChangeText={setDescription}
            />
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setModalVisible(false)}>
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
