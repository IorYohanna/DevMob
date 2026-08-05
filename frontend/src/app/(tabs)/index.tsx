import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TextInput,
  TouchableOpacity,
  RefreshControl,
  Modal,
  ScrollView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { filterVendeurs, getStats, getEmplacements } from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { calculAge, getBadge } from "../../utils/badge";
import { indexStyle as styles } from "../../styles/indexStyle";
import { Header } from "../../components/Header";
import { colors } from "../../theme/colors";
import type { Emplacement, Stats, Vendeur } from "../../types";

const TYPES = ["TOUS", "FRUITS", "LEGUMES", "ARTISANAT", "VETEMENTS", "AUTRE"];
const SORT_OPTIONS = [
  { key: "nom_asc", label: "Nom (A-Z)" },
  { key: "nom_desc", label: "Nom (Z-A)" },
  { key: "age_asc", label: "Âge (croissant)" },
  { key: "age_desc", label: "Âge (décroissant)" },
];

export default function Home() {
  const [vendeurs, setVendeurs] = useState<Vendeur[]>([]);
  const [search, setSearch] = useState("");
  const [stats, setStats] = useState<Stats | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const { logout } = useAuth();

  // Filtres
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedStatut, setSelectedStatut] = useState<boolean | null>(null);
  const [emplacements, setEmplacements] = useState<Emplacement[]>([]);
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

  const applyFilters = async (overrideSearch?: string, overrideType?: string | null) => {
    const typeToApply = overrideType !== undefined ? overrideType : selectedType;
    const res = await filterVendeurs({
      nom: overrideSearch !== undefined ? overrideSearch : search,
      type: typeToApply === "TOUS" || !typeToApply ? undefined : typeToApply,
      statut: selectedStatut === null ? undefined : selectedStatut,
      idEmplacement: selectedEmplacementId || undefined,
    });
    setVendeurs(res.data);
  };

  const handleSearch = (text: string) => {
    setSearch(text);
    applyFilters(text);
  };

  const handleSelectCategory = (type: string) => {
    const newType = type === "TOUS" ? null : type;
    setSelectedType(newType);
    applyFilters(undefined, newType);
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
      <Header
        title="Vendeurs"
        rightIcon="log-out-outline"
        rightColor={colors.textPrimary}
        rightBg={colors.surface}
        onRightPress={handleLogout}
      />

      <View style={styles.searchRow}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={18} color="#627869" style={styles.searchIcon} />
          <TextInput
            style={styles.search}
            placeholder="Rechercher vendeurs, types..."
            placeholderTextColor="#8FA395"
            value={search}
            onChangeText={handleSearch}
          />
        </View>

        <TouchableOpacity style={styles.actionBtn} onPress={() => setFilterModalVisible(true)}>
          <Ionicons name="options-outline" size={18} color="#2D5A3F" />
          {activeFiltersCount > 0 && (
            <View style={styles.badgeFilter}>
              <Text style={styles.badgeFilterText}>{activeFiltersCount}</Text>
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn} onPress={() => setSortModalVisible(true)}>
          <Ionicons name="swap-vertical" size={18} color="#2D5A3F" />
        </TouchableOpacity>
      </View>

      <View style={styles.categoriesWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesContainer}>
          {TYPES.map((type) => {
            const isActive = selectedType === type || (type === "TOUS" && selectedType === null);
            return (
              <TouchableOpacity
                key={type}
                style={[styles.categoryChip, isActive && styles.categoryChipActive]}
                onPress={() => handleSelectCategory(type)}
              >
                <Text style={[styles.categoryText, isActive && styles.categoryTextActive]}>
                  {type.charAt(0) + type.slice(1).toLowerCase()}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {activeFiltersCount > 0 && (
        <TouchableOpacity onPress={clearFilters} style={styles.clearFilters}>
          <Text style={styles.clearFiltersText}>Effacer les filtres ✕</Text>
        </TouchableOpacity>
      )}

      {stats && (
        <View style={styles.statsBanner}>
          <Ionicons name="leaf-outline" size={16} color="#2D5A3F" />
          <Text style={styles.statsText}>
            <Text style={styles.statsHighlight}>{stats.total}</Text> vendeurs inscrits ·{" "}
            <Text style={styles.statsActiveHighlight}>{stats.actifs} actifs</Text>
          </Text>
        </View>
      )}

      <FlatList
        data={sortedVendeurs}
        keyExtractor={(item) => item.idVend.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#2D5A3F" />}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="storefront-outline" size={34} color={colors.textMuted} />
            <Text style={styles.empty}>Aucun vendeur trouvé</Text>
          </View>
        }
        renderItem={({ item }) => {
          const age = calculAge(item.datenais);
          const badge = getBadge(age);
          return (
            <TouchableOpacity style={styles.card} onPress={() => router.push(`/vendeur/${item.idVend}`)}>
              {item.photo ? (
                <Image source={{ uri: `data:image/jpeg;base64,${item.photo}` }} style={styles.avatar} />
              ) : (
                <View style={[styles.avatar, styles.avatarPlaceholder]}>
                  <Ionicons name="person" size={24} color="#8FA395" />
                </View>
              )}

              <View style={styles.cardDetails}>
                <Text style={styles.vendorName}>{item.nom} {item.prenom || ""}</Text>

                <View style={styles.locationRow}>
                  <Ionicons name="location-outline" size={14} color="#627869" />
                  <Text style={styles.locationText}>
                    {item.typeVendeur || "Emplacement"} · {age} ans
                  </Text>
                </View>

                <View style={styles.statusRow}>
                  <Text style={styles.rateText}>
                    Statut: <Text style={item.statut ? styles.statusActive : styles.statusInactive}>
                      {item.statut ? "Actif" : "Inactif"}
                    </Text>
                  </Text>

                  {badge && (
                    <View style={[styles.seniorBadge, { backgroundColor: badge.bg }]}>
                      <Text style={[styles.seniorBadgeText, { color: badge.color }]}>{badge.label}</Text>
                    </View>
                  )}
                </View>
              </View>
            </TouchableOpacity>
          );
        }}
      />

      <TouchableOpacity style={styles.fab} onPress={() => router.push("/vendeur/form")}>
        <Ionicons name="add" size={28} color="#FFFFFF" />
      </TouchableOpacity>

      <Modal visible={filterModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Filtres</Text>

            <Text style={styles.filterLabel}>Type de vendeur</Text>
            <View style={styles.chipRow}>
              {TYPES.filter((t) => t !== "TOUS").map((t) => (
                <TouchableOpacity
                  key={t}
                  style={[styles.modalChip, selectedType === t && styles.modalChipActive]}
                  onPress={() => setSelectedType(selectedType === t ? null : t)}
                >
                  <Text style={[styles.modalChipText, selectedType === t && styles.modalChipTextActive]}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.filterLabel}>Statut</Text>
            <View style={styles.chipRow}>
              <TouchableOpacity
                style={[styles.modalChip, selectedStatut === true && styles.modalChipActive]}
                onPress={() => setSelectedStatut(selectedStatut === true ? null : true)}
              >
                <Text style={[styles.modalChipText, selectedStatut === true && styles.modalChipTextActive]}>Actif</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalChip, selectedStatut === false && styles.modalChipActive]}
                onPress={() => setSelectedStatut(selectedStatut === false ? null : false)}
              >
                <Text style={[styles.modalChipText, selectedStatut === false && styles.modalChipTextActive]}>Inactif</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.filterLabel}>Emplacement</Text>
            <View style={styles.chipRow}>
              {emplacements.map((e) => (
                <TouchableOpacity
                  key={e.idEmplacement}
                  style={[styles.modalChip, selectedEmplacementId === e.idEmplacement && styles.modalChipActive]}
                  onPress={() =>
                    setSelectedEmplacementId(
                      selectedEmplacementId === e.idEmplacement ? null : e.idEmplacement
                    )
                  }
                >
                  <Text style={[styles.modalChipText, selectedEmplacementId === e.idEmplacement && styles.modalChipTextActive]}>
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
                {sortBy === opt.key && <Ionicons name="checkmark" size={18} color="#2D5A3F" />}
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