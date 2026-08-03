import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  Alert,
  Platform,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import { getVendeurById, createVendeur, updateVendeur } from "../../services/api";

const TYPES = ["FRUITS", "LEGUMES", "ARTISANAT", "VETEMENTS", "AUTRE"];

export default function VendeurForm() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const isEdit = !!id;

  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [datenais, setDatenais] = useState(new Date());
  const [showDate, setShowDate] = useState(false);
  const [photo, setPhoto] = useState<string | null>(null);
  const [typeVendeur, setTypeVendeur] = useState("FRUITS");
  const [emplacement, setEmplacement] = useState("");
  const [statut, setStatut] = useState(true);

  useEffect(() => {
    if (isEdit && id) {
      getVendeurById(id).then((res) => {
        const v = res.data;
        setNom(v.nom);
        setPrenom(v.prenom || "");
        setDatenais(new Date(v.datenais));
        setPhoto(v.photo);
        setTypeVendeur(v.typeVendeur || "FRUITS");
        setEmplacement(v.emplacement || "");
        setStatut(v.statut);
      });
    }
  }, [id]);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      base64: true,
      quality: 0.5,
    });

    if (!result.canceled && result.assets[0].base64) {
      setPhoto(result.assets[0].base64);
    }
  };

  const handleSave = async () => {
    if (!nom.trim() || !prenom.trim()) {
      Alert.alert("Erreur", "Les champs nom et prénom sont obligatoires");
      return;
    }
    const data = {
      nom,
      prenom, // 👈 Added missing prenom field
      datenais: datenais.toISOString().split("T")[0],
      photo,
      typeVendeur,
      emplacement,
      statut,
    };
    try {
      if (isEdit && id) {
        await updateVendeur(id, data);
      } else {
        await createVendeur(data);
      }
      router.back();
    } catch (err) {
      Alert.alert("Erreur", "Impossible d'enregistrer");
    }
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity style={styles.photoPicker} onPress={pickImage}>
        {photo ? (
          <Image source={{ uri: `data:image/jpeg;base64,${photo}` }} style={styles.photo} />
        ) : (
          <Text style={styles.photoText}>Choisir une photo</Text>
        )}
      </TouchableOpacity>

      <Text style={styles.label}>Nom</Text>
      <TextInput
        style={styles.input}
        value={nom}
        onChangeText={setNom}
        placeholder="Ex: Dupont"
        placeholderTextColor="#888"
      />

      <Text style={styles.label}>Prénom</Text>
      <TextInput
        style={styles.input}
        value={prenom}
        onChangeText={setPrenom}
        placeholder="Ex: Jean"
        placeholderTextColor="#888"
      />

      <Text style={styles.label}>Date de naissance</Text>
      <TouchableOpacity style={styles.input} onPress={() => setShowDate(true)}>
        <Text style={{ color: "#fff" }}>{datenais.toISOString().split("T")[0]}</Text>
      </TouchableOpacity>
      {showDate && (
        <DateTimePicker
          value={datenais}
          mode="date"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onValueChange={(event) => {
            setShowDate(false);
            if (event.nativeEvent?.timestamp) {
              setDatenais(new Date(event.nativeEvent.timestamp));
            }
          }}
          onDismiss={() => setShowDate(false)}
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
      <TextInput
        style={styles.input}
        value={emplacement}
        onChangeText={setEmplacement}
        placeholder="Ex: Allée A - Stand 12"
        placeholderTextColor="#888"
      />

      <View style={styles.statutRow}>
        <Text style={styles.label}>Statut actif</Text>
        <TouchableOpacity
          style={[styles.toggle, statut && styles.toggleActive]}
          onPress={() => setStatut(!statut)}
        >
          <View style={[styles.toggleDot, statut && styles.toggleDotActive]} />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
        <Text style={styles.saveBtnText}>Enregistrer</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0D0D0D", padding: 20 },
  photoPicker: {
    height: 160,
    backgroundColor: "#1A1A1A",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    overflow: "hidden",
  },
  photo: { width: "100%", height: "100%" },
  photoText: { color: "#888" },
  label: { color: "#aaa", fontSize: 13, marginBottom: 6, marginTop: 14 },
  input: {
    backgroundColor: "#1A1A1A",
    borderRadius: 12,
    padding: 14,
    color: "#fff",
    borderWidth: 1,
    borderColor: "#2A2A2A",
  },
  typeRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  typeChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#1A1A1A",
    borderWidth: 1,
    borderColor: "#2A2A2A",
  },
  typeChipActive: { backgroundColor: "#fff" },
  typeChipText: { color: "#aaa", fontSize: 12 },
  typeChipTextActive: { color: "#000", fontWeight: "700" },
  statutRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 20 },
  toggle: { width: 50, height: 28, borderRadius: 14, backgroundColor: "#333", padding: 3 },
  toggleActive: { backgroundColor: "#1f4d2e" },
  toggleDot: { width: 22, height: 22, borderRadius: 11, backgroundColor: "#fff" },
  toggleDotActive: { alignSelf: "flex-end" },
  saveBtn: { backgroundColor: "#fff", padding: 16, borderRadius: 12, alignItems: "center", marginTop: 30, marginBottom: 40 },
  saveBtnText: { fontWeight: "700", fontSize: 15 },
});