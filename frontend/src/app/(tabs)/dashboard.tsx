import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { useFocusEffect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { getStats } from "../../services/api";
import { dashboardStyle as styles } from "../../styles/dashboardStyle";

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

  if (!stats) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color="#2D5A3F" />
      </View>
    );
  }

  const maxParType = Math.max(...Object.values(stats.parType as Record<string, number>), 1);
  const parEmplacement = stats.parEmplacement || {};
  const maxParEmplacement = Math.max(...Object.values(parEmplacement as Record<string, number>), 1);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>DASHBOARD</Text>
          <Text style={styles.subtitle}>Vue d'ensemble du marché</Text>
        </View>

        <View style={styles.kpiRow}>
          <View style={styles.kpiCard}>
            <View style={[styles.kpiIconBox, { backgroundColor: "#E2ECE0" }]}>
              <Ionicons name="people-outline" size={18} color="#2D5A3F" />
            </View>
            <Text style={styles.kpiNumber}>{stats.total}</Text>
            <Text style={styles.kpiLabel}>Total</Text>
          </View>

          <View style={styles.kpiCard}>
            <View style={[styles.kpiIconBox, { backgroundColor: "#D8EAD6" }]}>
              <Ionicons name="checkmark-circle-outline" size={18} color="#2D5A3F" />
            </View>
            <Text style={[styles.kpiNumber, { color: "#2D5A3F" }]}>{stats.actifs}</Text>
            <Text style={styles.kpiLabel}>Actifs</Text>
          </View>

          <View style={styles.kpiCard}>
            <View style={[styles.kpiIconBox, { backgroundColor: "#FBECEB" }]}>
              <Ionicons name="close-circle-outline" size={18} color="#C85A4B" />
            </View>
            <Text style={[styles.kpiNumber, { color: "#C85A4B" }]}>{stats.inactifs}</Text>
            <Text style={styles.kpiLabel}>Inactifs</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Répartition par type</Text>
        <View style={styles.card}>
          {Object.entries(stats.parType).map(([type, count]) => {
            const percentage = Math.round(((count as number) / maxParType) * 100);
            return (
              <View key={type} style={styles.barRow}>
                <Text style={styles.barLabel}>{TYPE_LABELS[type] || type}</Text>
                <View style={styles.barTrack}>
                  <View style={[styles.barFill, { width: `${percentage}%` }]} />
                </View>
                <Text style={styles.barCount}>{count as number}</Text>
              </View>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>Vendeurs par emplacement</Text>
        <View style={styles.card}>
          {Object.keys(parEmplacement).length === 0 ? (
            <Text style={styles.emptyText}>Aucun emplacement configuré</Text>
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.histogramContainer}>
                {Object.entries(parEmplacement).map(([libelle, count]) => {
                  const numCount = count as number;
                  const heightPercent = Math.max((numCount / maxParEmplacement) * 100, 8);

                  return (
                    <View key={libelle} style={styles.histogramColumn}>
                      <Text style={styles.histogramValue}>{numCount}</Text>

                      <View style={styles.histogramTrack}>
                        <View style={[styles.histogramBar, { height: `${heightPercent}%` }]} />
                      </View>

                      <Text style={styles.histogramLabel} numberOfLines={1}>
                        {libelle}
                      </Text>
                    </View>
                  );
                })}
              </View>
            </ScrollView>
          )}
        </View>
      </ScrollView>
    </View>
  );
}