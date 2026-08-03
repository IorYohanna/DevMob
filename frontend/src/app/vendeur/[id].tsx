import React, { useEffect, useState } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, Alert, ScrollView } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { getVendeurById, deleteVendeur } from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { calculAge, getBadge } from "../../utils/badge";

export default function VendeurDetail() {
  const { id } = useLocalSearchParams();
  const [vendeur, setVendeur] = useState<any>(null);
  const { user } = useAuth();

  useEffect(() => {
    getVendeurById(id as string).then((res) => setVendeur(res.data));
  }, [id]);

  const handleDelete = () => {
    Alert.alert("Confirmer", "Supprimer ce vendeur ?", [
      { text: "Annuler", style: "cancel" },
      {
        text: "Supprimer",
        style: "destructive",
        onPress: async () => {
          await deleteVendeur(id as string);
          router.back();
        },
      },
    ]);
  };

  if (!vendeur) return <View style={styles.container} />;

  const age = calculAge(vendeur.datenais);
  const badge = getBadge(age);

  return (
    <ScrollView style={styles.container}>
      {vendeur.photo ? (
        <Image source={{ uri: `data:image/jpeg;base64,${vendeur.photo}` }} style={styles.photo} />
      ) : (
        <View style={[styles.photo, styles.photoPlaceholder]} />
      )}

      <View style={styles.content}>
        <Text style={styles.npm}>{vendeur.nom} {vendeur.prenom}</Text>

        {badge && (
          <View style={[styles.seniorBadge, { backgroundColor: badge.bg }]}>
            <Text style={[styles.seniorBadgeText, { color: badge.color }]}>{badge.label}</Text>
          </View>
        )}

        <Text style={styles.info}>Âge : {age} ans</Text>
        <Text style={styles.info}>Type : {vendeur.typeVendeur || "N/A"}</Text>
        <Text style={styles.info}>Emplacement : {vendeur.emplacement?.libelle || "N/A"}</Text>
        <Text style={styles.info}>Statut : {vendeur.statut ? "Actif" : "Inactif"}</Text>

        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.editBtn}
            onPress={() => router.push({ pathname: "/vendeur/form", params: { id: vendeur.idVend } })}
          >
            <Text style={styles.btnText}>Modifier</Text>
          </TouchableOpacity>

          {user?.role === "ADMIN" && (
            <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
              <Text style={styles.btnText}>Supprimer</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0D0D0D" },
  photo: { width: "100%", height: 320 },
  photoPlaceholder: { backgroundColor: "#222" },
  content: { padding: 20 },
  npm: { color: "#fff", fontSize: 24, fontWeight: "700", marginBottom: 8 },
  seniorBadge: { alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12, marginBottom: 12 },
  seniorBadgeText: { fontSize: 12, fontWeight: "600" },
  info: { color: "#aaa", fontSize: 14, marginBottom: 6 },
  actions: { flexDirection: "row", gap: 12, marginTop: 20 },
  editBtn: { flex: 1, backgroundColor: "#fff", padding: 14, borderRadius: 12, alignItems: "center" },
  deleteBtn: { flex: 1, backgroundColor: "#ff6b6b", padding: 14, borderRadius: 12, alignItems: "center" },
  btnText: { fontWeight: "700" },
});