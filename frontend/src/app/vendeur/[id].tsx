import React, { useState, useCallback } from "react"; // <-- Ajout de useCallback
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Alert,
  ScrollView,
  ActivityIndicator,
  Platform,
} from "react-native";
import { useLocalSearchParams, router, useFocusEffect } from "expo-router"; // <-- Ajout de useFocusEffect
import { Ionicons } from "@expo/vector-icons";
import { getVendeurById, deleteVendeur } from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { calculAge, getBadge } from "../../utils/badge";
import { vendeurDetailStyle as styles } from "../../styles/vendeurDetailStyle";

export default function VendeurDetail() {
  const { id } = useLocalSearchParams();
  const [vendeur, setVendeur] = useState<any>(null);
  const { user } = useAuth();

  // 🔄 Recharger les informations du vendeur à chaque fois que la page redevient active
  useFocusEffect(
    useCallback(() => {
      if (id) {
        getVendeurById(id as string).then((res) => setVendeur(res.data));
      }
    }, [id])
  );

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

  if (!vendeur) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color="#2D5A3F" />
      </View>
    );
  }

  const age = calculAge(vendeur.datenais);
  const badge = getBadge(age);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.heroSection}>
        {vendeur.photo ? (
          <Image
            source={{ uri: `data:image/jpeg;base64,${vendeur.photo}` }}
            style={styles.heroImage}
            blurRadius={Platform.OS === "ios" ? 10 : 5}
          />
        ) : (
          <View style={styles.heroPlaceholder} />
        )}
        <View style={styles.heroOverlay} />

        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={20} color="#1B3022" />
        </TouchableOpacity>

        <View style={styles.avatarContainer}>
          {vendeur.photo ? (
            <Image
              source={{ uri: `data:image/jpeg;base64,${vendeur.photo}` }}
              style={styles.avatar}
            />
          ) : (
            <View style={[styles.avatar, styles.avatarPlaceholder]}>
              <Ionicons name="person" size={40} color="#8FA395" />
            </View>
          )}
        </View>
      </View>

      <View style={styles.profileHeader}>
        <Text style={styles.name}>
          {vendeur.nom} {vendeur.prenom || ""}
        </Text>
        <Text style={styles.subtitle}>
          {vendeur.typeVendeur || "Commerçant"} · {age} ans
        </Text>

        {badge && (
          <View style={[styles.seniorBadge, { backgroundColor: badge.bg }]}>
            <Text style={[styles.seniorBadgeText, { color: badge.color }]}>
              {badge.label}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.cardGroup}>
        <View style={styles.row}>
          <View style={styles.rowIconContainer}>
            <Ionicons name="location-outline" size={18} color="#2D5A3F" />
          </View>
          <View style={styles.rowContent}>
            <Text style={styles.rowTitle}>Emplacement</Text>
            <Text style={styles.rowValue}>
              {vendeur.emplacement?.libelle || "Non assigné"}
            </Text>
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.rowIconContainer}>
            <Ionicons name="calendar-outline" size={18} color="#2D5A3F" />
          </View>
          <View style={styles.rowContent}>
            <Text style={styles.rowTitle}>Date de Naissance</Text>
            <Text style={styles.rowValue}>
              {vendeur.datenais ? vendeur.datenais : "Non renseignée"}
            </Text>
          </View>
        </View>

        <View style={[styles.row, { borderBottomWidth: 0 }]}>
          <View style={styles.rowIconContainer}>
            <Ionicons name="time-outline" size={18} color="#2D5A3F" />
          </View>
          <View style={styles.rowContent}>
            <Text style={styles.rowTitle}>Âge calculé</Text>
            <Text style={styles.rowValue}>{age} ans</Text>
          </View>
        </View>
      </View>

      <View style={styles.cardGroup}>
        {/* Type de Vendeur */}
        <View style={styles.row}>
          <View style={styles.rowIconContainer}>
            <Ionicons name="basket-outline" size={18} color="#2D5A3F" />
          </View>
          <View style={styles.rowContent}>
            <Text style={styles.rowTitle}>Catégorie</Text>
            <Text style={styles.rowValue}>{vendeur.typeVendeur || "N/A"}</Text>
          </View>
        </View>

        <View style={[styles.row, { borderBottomWidth: 0 }]}>
          <View style={styles.rowIconContainer}>
            <Ionicons
              name={vendeur.statut ? "checkmark-circle-outline" : "close-circle-outline"}
              size={18}
              color={vendeur.statut ? "#2D5A3F" : "#C85A4B"}
            />
          </View>
          <View style={styles.rowContent}>
            <Text style={styles.rowTitle}>Statut du compte</Text>
            <Text
              style={[
                styles.rowValue,
                { color: vendeur.statut ? "#2D5A3F" : "#C85A4B", fontWeight: "700" },
              ]}
            >
              {vendeur.statut ? "Actif" : "Inactif"}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={styles.editBtn}
          onPress={() =>
            router.push({ pathname: "/vendeur/form", params: { id: vendeur.idVend } })
          }
        >
          <Ionicons name="create-outline" size={18} color="#FFFFFF" />
          <Text style={styles.editBtnText}>Modifier le profil</Text>
        </TouchableOpacity>

        {user?.role === "ADMIN" && (
          <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
            <Ionicons name="trash-outline" size={18} color="#C85A4B" />
            <Text style={styles.deleteBtnText}>Supprimer ce vendeur</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
}