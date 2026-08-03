import React, { useEffect, useState, useCallback } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useFocusEffect } from "expo-router";
import { getStats } from "../../services/api";

const TYPE_LABELS: Record<string, string> = {
  FRUITS: "Fruits",
  LEGUMES: "Légumes",
  ARTISANAT: "Artisanat",
  VETEMENTS: "Vêtements",
  AUTRE: "Autre",
};

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null);

  useFocusEffect(
    useCallback(() => {
      getStats().then((res) => setStats(res.data));
    }, [])
  );

  if (!stats) return <View style={styles.container} />;

  const maxParType = Math.max(...Object.values(stats.parType as Record<string, number>), 1);
  const parEmplacement = stats.parEmplacement || {};
  const maxParEmplacement = Math.max(...Object.values(parEmplacement as Record<string, number>), 1);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <Text style={styles.subtitle}>Vue d'ensemble du marché</Text>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.total}</Text>
          <Text style={styles.statLabel}>Total vendeurs</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: "#4ade80" }]}>{stats.actifs}</Text>
          <Text style={styles.statLabel}>Actifs</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statNumber, { color: "#f87171" }]}>{stats.inactifs}</Text>
          <Text style={styles.statLabel}>Inactifs</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Répartition par type</Text>
      <View style={styles.chartCard}>
        {Object.entries(stats.parType).map(([type, count]) => (
          <View key={type} style={styles.barRow}>
            <Text style={styles.barLabel}>{TYPE_LABELS[type] || type}</Text>
            <View style={styles.barTrack}>
              <View style={[styles.barFill, { width: `${((count as number) / maxParType) * 100}%` }]} />
            </View>
            <Text style={styles.barCount}>{count as number}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Vendeurs par emplacement</Text>
      <View style={styles.chartCard}>
        {Object.keys(parEmplacement).length === 0 ? (
          <Text style={styles.emptyText}>Aucun emplacement configuré</Text>
        ) : (
          Object.entries(parEmplacement).map(([libelle, count]) => (
            <View key={libelle} style={styles.barRow}>
              <Text style={styles.barLabel} numberOfLines={1}>{libelle}</Text>
              <View style={styles.barTrack}>
                <View
                  style={[
                    styles.barFillAlt,
                    { width: `${((count as number) / maxParEmplacement) * 100}%` },
                  ]}
                />
              </View>
              <Text style={styles.barCount}>{count as number}</Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0D0D0D", paddingTop: 60, paddingHorizontal: 20 },
  title: { color: "#fff", fontSize: 26, fontWeight: "700" },
  subtitle: { color: "#888", fontSize: 13, marginTop: 4, marginBottom: 24 },
  statsRow: { flexDirection: "row", gap: 10, marginBottom: 30 },
  statCard: { flex: 1, backgroundColor: "#1A1A1A", borderRadius: 14, padding: 16, alignItems: "center", borderWidth: 1, borderColor: "#2A2A2A" },
  statNumber: { color: "#fff", fontSize: 24, fontWeight: "700" },
  statLabel: { color: "#888", fontSize: 11, marginTop: 4, textAlign: "center" },
  sectionTitle: { color: "#fff", fontSize: 16, fontWeight: "600", marginBottom: 12 },
  chartCard: { backgroundColor: "#1A1A1A", borderRadius: 14, padding: 18, borderWidth: 1, borderColor: "#2A2A2A", marginBottom: 30 },
  barRow: { flexDirection: "row", alignItems: "center", marginBottom: 16, gap: 10 },
  barLabel: { color: "#ccc", fontSize: 12, width: 90 },
  barTrack: { flex: 1, height: 8, backgroundColor: "#2A2A2A", borderRadius: 4, overflow: "hidden" },
  barFill: { height: "100%", backgroundColor: "#fff", borderRadius: 4 },
  barFillAlt: { height: "100%", backgroundColor: "#60a5fa", borderRadius: 4 },
  barCount: { color: "#fff", fontSize: 12, width: 24, textAlign: "right" },
  emptyText: { color: "#666", textAlign: "center" },
});