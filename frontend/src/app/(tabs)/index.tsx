import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  Modal,
} from "react-native";
import { router, useFocusEffect } from "expo-router";
import { filterVendeurs, getStats, getEmplacements } from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { calculAge, getBadge } from "../../utils/badge";

const TYPES = ["FRUITS", "LEGUMES", "ARTISANAT", "VETEMENTS", "AUTRE"];
const SORT_OPTIONS = [
  { key: "nom_asc", label: "Nom (A-Z)" },
  { key: "nom_desc", label: "Nom (Z-A)" },
  { key: "age_asc", label: "Âge (croissant)" },
  { key: "age_desc", label: "Âge (décroissant)" },
];

export default function Home() {
  const [vendeurs, setVendeurs] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [stats, setStats] = useState<any>(null);
  const [refreshing, setRefreshing] = useState(false);
  const { logout, user } = useAuth();

  // Filtres
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedStatut, setSelectedStatut] = useState<boolean | null>(null);
  const [emplacements, setEmplacements] = useState<any[]>([]);
  const [selectedEmplacementId, setSelectedEmplacementId] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState("nom_asc");
  const [sortModalVisible, setSortModalVisible] = useState(false);

  const loadData = async () => {
    const res = await filterVendeurs({});
    setVendeurs(res.data);
    const statsRes = await getStats();
    setStats(statsRes.data);
    const empRes = await getEmplacements();
    setEmplacements(empRes.data);
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const applyFilters = async (overrideSearch?: string) => {
    const res = await filterVendeurs({
      nom: overrideSearch !== undefined ? overrideSearch : search,
      type: selectedType || undefined,
      statut: selectedStatut === null ? undefined : selectedStatut,
      idEmplacement: selectedEmplacementId || undefined,
    });
    setVendeurs(res.data);
  };

  const handleSearch = (text: string) => {
    setSearch(text);
    applyFilters(text);
  };

  const handleApplyFilterModal = () => {
    setFilterModalVisible(false);
    applyFilters();
  };

  const clearFilters = () => {
    setSelectedType(null);
    setSelectedStatut(null);
    setSelectedEmplacementId(null);
    setSearch("");
    loadData();
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  // Tri appliqué côté front sur la liste déjà filtrée
  const sortedVendeurs = [...vendeurs].sort((a, b) => {
    switch (sortBy) {
      case "nom_asc":
        return a.nom.localeCompare(b.nom);
      case "nom_desc":
        return b.nom.localeCompare(a.nom);
      case "age_asc":
        return calculAge(a.datenais) - calculAge(b.datenais);
      case "age_desc":
        return calculAge(b.datenais) - calculAge(a.datenais);
      default:
        return 0;
    }
  });

  const activeFiltersCount = [selectedType, selectedStatut, selectedEmplacementId].filter(
    (f) => f !== null
  ).length;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Vendeurs</Text>
          <Text style={styles.subtitle}>
            {stats ? `${stats.total} vendeurs · ${stats.actifs} actifs` : "..."}
          </Text>
        </View>
        <TouchableOpacity onPress={handleLogout}>
          <Text style={styles.logout}>Déconnexion</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchRow}>
        <TextInput
          style={styles.search}
          placeholder="Rechercher par nom..."
          placeholderTextColor="#888"
          value={search}
          onChangeText={handleSearch}
        />
        <TouchableOpacity style={styles.filterBtn} onPress={() => setFilterModalVisible(true)}>
          <Text style={styles.filterBtnText}>⚙ {activeFiltersCount > 0 ? activeFiltersCount : ""}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterBtn} onPress={() => setSortModalVisible(true)}>
          <Text style={styles.filterBtnText}>↕</Text>
        </TouchableOpacity>
      </View>

      {activeFiltersCount > 0 && (
        <TouchableOpacity onPress={clearFilters} style={styles.clearFilters}>
          <Text style={styles.clearFiltersText}>Effacer les filtres ✕</Text>
        </TouchableOpacity>
      )}

      <FlatList
        data={sortedVendeurs}
        keyExtractor={(item) => item.idVend.toString()}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />}
        ListEmptyComponent={<Text style={styles.empty}>Aucun vendeur trouvé</Text>}
        renderItem={({ item }) => {
          const age = calculAge(item.datenais);
          const badge = getBadge(age);
          return (
            <TouchableOpacity style={styles.card} onPress={() => router.push(`/vendeur/${item.idVend}`)}>
              {item.photo ? (
                <Image source={{ uri: `data:image/jpeg;base64,${item.photo}` }} style={styles.avatar} />
              ) : (
                <View style={[styles.avatar, styles.avatarPlaceholder]} />
              )}
              <View style={{ flex: 1 }}>
                <Text style={styles.npm}>{item.nom} {item.prenom}</Text>
                <Text style={styles.meta}>{age} ans · {item.typeVendeur || "N/A"}</Text>
                {badge && (
                  <View style={[styles.seniorBadge, { backgroundColor: badge.bg }]}>
                    <Text style={[styles.seniorBadgeText, { color: badge.color }]}>{badge.label}</Text>
                  </View>
                )}
              </View>
              <View style={[styles.badge, item.statut ? styles.badgeActive : styles.badgeInactive]}>
                <Text style={styles.badgeText}>{item.statut ? "Actif" : "Inactif"}</Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />

      <TouchableOpacity style={styles.fab} onPress={() => router.push("/vendeur/form")}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      {/* Modal Filtres */}
      <Modal visible={filterModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Filtres</Text>

            <Text style={styles.filterLabel}>Type de vendeur</Text>
            <View style={styles.chipRow}>
              {TYPES.map((t) => (
                <TouchableOpacity
                  key={t}
                  style={[styles.chip, selectedType === t && styles.chipActive]}
                  onPress={() => setSelectedType(selectedType === t ? null : t)}
                >
                  <Text style={[styles.chipText, selectedType === t && styles.chipTextActive]}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.filterLabel}>Statut</Text>
            <View style={styles.chipRow}>
              <TouchableOpacity
                style={[styles.chip, selectedStatut === true && styles.chipActive]}
                onPress={() => setSelectedStatut(selectedStatut === true ? null : true)}
              >
                <Text style={[styles.chipText, selectedStatut === true && styles.chipTextActive]}>Actif</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.chip, selectedStatut === false && styles.chipActive]}
                onPress={() => setSelectedStatut(selectedStatut === false ? null : false)}
              >
                <Text style={[styles.chipText, selectedStatut === false && styles.chipTextActive]}>Inactif</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.filterLabel}>Emplacement</Text>
            <View style={styles.chipRow}>
              {emplacements.map((e) => (
                <TouchableOpacity
                  key={e.idEmplacement}
                  style={[styles.chip, selectedEmplacementId === e.idEmplacement && styles.chipActive]}
                  onPress={() =>
                    setSelectedEmplacementId(
                      selectedEmplacementId === e.idEmplacement ? null : e.idEmplacement
                    )
                  }
                >
                  <Text
                    style={[styles.chipText, selectedEmplacementId === e.idEmplacement && styles.chipTextActive]}
                  >
                    {e.libelle}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setFilterModalVisible(false)}>
                <Text style={styles.cancelBtnText}>Fermer</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={handleApplyFilterModal}>
                <Text style={styles.saveBtnText}>Appliquer</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Modal Tri */}
      <Modal visible={sortModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Trier par</Text>
            {SORT_OPTIONS.map((opt) => (
              <TouchableOpacity
                key={opt.key}
                style={styles.sortOption}
                onPress={() => {
                  setSortBy(opt.key);
                  setSortModalVisible(false);
                }}
              >
                <Text style={[styles.sortOptionText, sortBy === opt.key && styles.sortOptionTextActive]}>
                  {opt.label}
                </Text>
                {sortBy === opt.key && <Text style={styles.checkmark}>✓</Text>}
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={styles.cancelBtn} onPress={() => setSortModalVisible(false)}>
              <Text style={styles.cancelBtnText}>Fermer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0D0D0D", paddingTop: 60, paddingHorizontal: 20 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  title: { color: "#fff", fontSize: 26, fontWeight: "700" },
  subtitle: { color: "#888", fontSize: 13, marginTop: 4 },
  logout: { color: "#ff6b6b", fontSize: 13 },
  searchRow: { flexDirection: "row", gap: 8, marginBottom: 10 },
  search: {
    flex: 1,
    backgroundColor: "#1A1A1A",
    borderRadius: 12,
    padding: 14,
    color: "#fff",
    borderWidth: 1,
    borderColor: "#2A2A2A",
  },
  filterBtn: {
    width: 48,
    backgroundColor: "#1A1A1A",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#2A2A2A",
  },
  filterBtnText: { color: "#fff", fontSize: 16 },
  clearFilters: { marginBottom: 12 },
  clearFiltersText: { color: "#ff6b6b", fontSize: 12 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1A1A1A",
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    gap: 12,
  },
  avatar: { width: 50, height: 50, borderRadius: 25 },
  avatarPlaceholder: { backgroundColor: "#333" },
  npm: { color: "#fff", fontWeight: "600", fontSize: 15 },
  meta: { color: "#999", fontSize: 12, marginTop: 2 },
  seniorBadge: { alignSelf: "flex-start", paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10, marginTop: 4 },
  seniorBadgeText: { fontSize: 10, fontWeight: "600" },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  badgeActive: { backgroundColor: "#1f4d2e" },
  badgeInactive: { backgroundColor: "#4d1f1f" },
  badgeText: { color: "#fff", fontSize: 11 },
  empty: { color: "#666", textAlign: "center", marginTop: 40 },
  fab: {
    position: "absolute",
    bottom: 30,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  fabText: { fontSize: 28, fontWeight: "700" },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.6)", justifyContent: "flex-end" },
  modalContent: { backgroundColor: "#1A1A1A", borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 24, maxHeight: "80%" },
  modalTitle: { color: "#fff", fontSize: 18, fontWeight: "700", marginBottom: 16 },
  filterLabel: { color: "#aaa", fontSize: 13, marginBottom: 8, marginTop: 12 },
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: "#0D0D0D", borderWidth: 1, borderColor: "#2A2A2A" },
  chipActive: { backgroundColor: "#fff" },
  chipText: { color: "#aaa", fontSize: 12 },
  chipTextActive: { color: "#000", fontWeight: "700" },
  modalActions: { flexDirection: "row", gap: 10, marginTop: 24 },
  cancelBtn: { flex: 1, padding: 14, borderRadius: 12, alignItems: "center", backgroundColor: "#2A2A2A" },
  cancelBtnText: { color: "#fff", fontWeight: "600" },
  saveBtn: { flex: 1, padding: 14, borderRadius: 12, alignItems: "center", backgroundColor: "#fff" },
  saveBtnText: { fontWeight: "700" },
  sortOption: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 14, borderBottomWidth: 1, borderBottomColor: "#2A2A2A" },
  sortOptionText: { color: "#aaa", fontSize: 15 },
  sortOptionTextActive: { color: "#fff", fontWeight: "600" },
  checkmark: { color: "#4ade80", fontSize: 16 },
});