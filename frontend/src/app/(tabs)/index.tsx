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
} from "react-native";
import { router, useFocusEffect } from "expo-router";
import { getVendeurs, searchVendeurs, getStats } from "../../services/api";
import { useAuth } from "../../context/AuthContext";

function calculAge(datenais: string) {
  const birth = new Date(datenais);
  const diff = Date.now() - birth.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
}

export default function Home() {
  const [vendeurs, setVendeurs] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [stats, setStats] = useState<any>(null);
  const [refreshing, setRefreshing] = useState(false);
  const { logout, user } = useAuth();

  const loadData = async () => {
    const res = await getVendeurs();
    setVendeurs(res.data);
    const statsRes = await getStats();
    setStats(statsRes.data);
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const handleSearch = async (text: string) => {
    setSearch(text);
    if (text.length === 0) {
      loadData();
      return;
    }
    const res = await searchVendeurs(text);
    setVendeurs(res.data);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const handleLogout = () => {
    logout();
    router.replace("/login" as any);
  };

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

      <TextInput
        style={styles.search}
        placeholder="Rechercher par nom pi prenom..."
        placeholderTextColor="#888"
        value={search}
        onChangeText={handleSearch}
      />

      <FlatList
        data={vendeurs}
        keyExtractor={(item) => item.idVend.toString()}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />}
        ListEmptyComponent={<Text style={styles.empty}>Aucun vendeur trouvé</Text>}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/vendeur/${item.idVend}` as any)}
          >
            {item.photo ? (
              <Image source={{ uri: `data:image/jpeg;base64,${item.photo}` }} style={styles.avatar} />
            ) : (
              <View style={[styles.avatar, styles.avatarPlaceholder]} />
            )}
            <View style={{ flex: 1 }}>
              <Text style={styles.nom}>{item.nom}</Text>
              <Text style={styles.meta}>
                {calculAge(item.datenais)} ans · {item.typeVendeur || "N/A"}
              </Text>
            </View>
            <View style={[styles.badge, item.statut ? styles.badgeActive : styles.badgeInactive]}>
              <Text style={styles.badgeText}>{item.statut ? "Actif" : "Inactif"}</Text>
            </View>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity style={styles.fab} onPress={() => router.push("/vendeur/form" as any)}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0D0D0D", paddingTop: 60, paddingHorizontal: 20 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  title: { color: "#fff", fontSize: 26, fontWeight: "700" },
  subtitle: { color: "#888", fontSize: 13, marginTop: 4 },
  logout: { color: "#ff6b6b", fontSize: 13 },
  search: {
    backgroundColor: "#1A1A1A",
    borderRadius: 12,
    padding: 14,
    color: "#fff",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#2A2A2A",
  },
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
  nom: { color: "#fff", fontWeight: "600", fontSize: 15 },
  meta: { color: "#999", fontSize: 12, marginTop: 2 },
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
});