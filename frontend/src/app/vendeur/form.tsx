import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  Platform,
  Modal,
  FlatList,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Ionicons } from "@expo/vector-icons";
import { getVendeurById, createVendeur, updateVendeur, getEmplacements } from "../../services/api";
import { formStyle as styles } from "../../styles/formStyle";
import { Header } from "../../components/Header";

const TYPES = ["FRUITS", "LEGUMES", "ARTISANAT", "VETEMENTS", "AUTRE"];

export default function VendeurForm() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const isEdit = !!id;

  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [selectedEmplacement, setSelectedEmplacement] = useState<any>(null);
  const [showEmplacementModal, setShowEmplacementModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false); // State pour la modale de succès
  const [datenais, setDatenais] = useState(new Date());
  const [showDate, setShowDate] = useState(false);
  const [photo, setPhoto] = useState<string | null>(null);
  const [typeVendeur, setTypeVendeur] = useState("FRUITS");
  const [emplacements, setEmplacements] = useState<any[]>([]);
  const [statut, setStatut] = useState(true);

  useEffect(() => {
    getEmplacements().then((res) => setEmplacements(res.data));

    if (isEdit) {
      getVendeurById(id as string).then((res) => {
        const v = res.data;
        setNom(v.nom);
        setPrenom(v.prenom);
        setDatenais(new Date(v.datenais));
        setPhoto(v.photo);
        setTypeVendeur(v.typeVendeur || "FRUITS");
        setSelectedEmplacement(v.emplacement || null);
        setStatut(v.statut);
      });
    }
  }, [id]);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      base64: true,
      quality: 0.5,
    });

    if (!result.canceled && result.assets[0].base64) {
      setPhoto(result.assets[0].base64);
    }
  };

  const handleSave = async () => {
    if (!nom || !prenom) {
      Alert.alert("Erreur", "Le nom et le prénom sont obligatoires");
      return;
    }
    const data = {
      nom,
      prenom,
      datenais: datenais.toISOString().split("T")[0],
      photo,
      typeVendeur,
      emplacement: selectedEmplacement,
      statut,
    };
    try {
      if (isEdit) {
        await updateVendeur(id as string, data);
      } else {
        await createVendeur(data);
      }
      // On affiche la modale de succès au lieu de rediriger directement
      setShowSuccessModal(true);
    } catch (err) {
      Alert.alert("Erreur", "Impossible d'enregistrer");
    }
  };

  // Redirection selon le mode (Ajout -> Liste, Modification -> Détail)
  const handleSuccessClose = () => {
    setShowSuccessModal(false);
    if (isEdit) {
      // Retour au détail du vendeur
      router.back();
    } else {
      // Retour à la liste principale des vendeurs
      router.back(); // Ou router.replace("/(tabs)") si besoin
    }
  };

  return (
    <View style={styles.container}>
      <Header title={isEdit ? "Modifier le vendeur" : "Nouveau vendeur"} showBack />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Sélecteur de photo */}
        <TouchableOpacity style={styles.photoPicker} onPress={pickImage}>
          {photo ? (
            <Image source={{ uri: `data:image/jpeg;base64,${photo}` }} style={styles.photo} />
          ) : (
            <View style={styles.photoPlaceholder}>
              <Ionicons name="camera-outline" size={32} color="#627869" />
              <Text style={styles.photoText}>Choisir une photo</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* Formulaire */}
        <Text style={styles.label}>Nom</Text>
        <TextInput
          style={styles.input}
          value={nom}
          onChangeText={setNom}
          placeholder="Ex: Dupont"
          placeholderTextColor="#8FA395"
        />

        <Text style={styles.label}>Prénom</Text>
        <TextInput
          style={styles.input}
          value={prenom}
          onChangeText={setPrenom}
          placeholder="Ex: Jean"
          placeholderTextColor="#8FA395"
        />

        <Text style={styles.label}>Date de naissance</Text>
        <TouchableOpacity style={styles.selectBtn} onPress={() => setShowDate(true)}>
          <Ionicons name="calendar-outline" size={18} color="#2D5A3F" style={styles.inputIcon} />
          <Text style={styles.selectBtnText}>{datenais.toISOString().split("T")[0]}</Text>
        </TouchableOpacity>

        {showDate && (
          <DateTimePicker
            value={datenais}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={(event, selectedDate) => {
              setShowDate(false);
              if (selectedDate) setDatenais(selectedDate);
            }}
          />
        )}

        <Text style={styles.label}>Type de vendeur</Text>
        <View style={styles.typeRow}>
          {TYPES.map((t) => (
            <TouchableOpacity
              key={t}
              style={[styles.typeChip, typeVendeur === t && styles.typeChipActive]}
              onPress={() => setTypeVendeur(t)}
            >
              <Text style={[styles.typeChipText, typeVendeur === t && styles.typeChipTextActive]}>
                {t}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Emplacement</Text>
        <TouchableOpacity style={styles.selectBtn} onPress={() => setShowEmplacementModal(true)}>
          <Ionicons name="location-outline" size={18} color="#2D5A3F" style={styles.inputIcon} />
          <Text style={selectedEmplacement ? styles.selectBtnText : styles.placeholderText}>
            {selectedEmplacement ? selectedEmplacement.libelle : "Sélectionner un emplacement"}
          </Text>
          <Ionicons name="chevron-down" size={18} color="#627869" style={{ marginLeft: "auto" }} />
        </TouchableOpacity>

        {/* Switch Statut */}
        <View style={styles.statutCard}>
          <View>
            <Text style={styles.statutTitle}>Statut actif</Text>
            <Text style={styles.statutSubtitle}>
              {statut ? "Le vendeur est actuellement visible" : "Le vendeur est désactivé"}
            </Text>
          </View>
          <TouchableOpacity
            style={[styles.toggle, statut && styles.toggleActive]}
            onPress={() => setStatut(!statut)}
          >
            <View style={[styles.toggleDot, statut && styles.toggleDotActive]} />
          </TouchableOpacity>
        </View>

        {/* Bouton d'enregistrement */}
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Ionicons name="checkmark-circle-outline" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.saveBtnText}>Enregistrer</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Modal choix de l'emplacement */}
      <Modal visible={showEmplacementModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Choisir un emplacement</Text>
            <FlatList
              data={emplacements}
              keyExtractor={(item) => item.idEmplacement.toString()}
              ListEmptyComponent={
                <Text style={styles.emptyText}>Aucun emplacement disponible</Text>
              }
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.emplacementOption}
                  onPress={() => {
                    setSelectedEmplacement(item);
                    setShowEmplacementModal(false);
                  }}
                >
                  <Ionicons name="pin-outline" size={18} color="#2D5A3F" style={{ marginRight: 10 }} />
                  <Text style={styles.emplacementOptionText}>{item.libelle}</Text>
                </TouchableOpacity>
              )}
            />
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => setShowEmplacementModal(false)}
            >
              <Text style={styles.cancelBtnText}>Fermer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* --- MODALE SUCCÈS --- */}
      <Modal visible={showSuccessModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { alignItems: "center", paddingVertical: 28 }]}>
            {/* Icône de succès */}
            <View
              style={{
                width: 64,
                height: 64,
                borderRadius: 32,
                backgroundColor: "#D8EAD6",
                justifyContent: "center",
                alignItems: "center",
                marginBottom: 16,
              }}
            >
              <Ionicons name="checkmark-circle" size={40} color="#2D5A3F" />
            </View>

            {/* Titre dynamique */}
            <Text style={[styles.modalTitle, { textAlign: "center", marginBottom: 8 }]}>
              {isEdit ? "Modifié avec succès !" : "Ajouté avec succès !"}
            </Text>

            {/* Subtitle */}
            <Text style={{ color: "#627869", fontSize: 13, textAlign: "center", marginBottom: 24 }}>
              {isEdit
                ? "Les modifications du vendeur ont bien été enregistrées."
                : "Le nouveau vendeur a été créé et ajouté au marché."}
            </Text>

            {/* Bouton de confirmation */}
            <TouchableOpacity
              style={[styles.saveBtn, { width: "100%", marginTop: 0 }]}
              onPress={handleSuccessClose}
            >
              <Text style={styles.saveBtnText}>Continuer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}