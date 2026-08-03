import React, { useState, useCallback } from "react";
import { View, Text, ScrollView, ActivityIndicator, Alert } from "react-native";
import { useFocusEffect, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { getStats } from "../../services/api";
import { dashboardStyle as styles } from "../../styles/dashboardStyle";
import { Header } from "../../components/Header";
import { colors } from "../../theme/colors";
import { useAuth } from "../../context/AuthContext";

const TYPE_LABELS: Record<string, string> = {
  FRUITS: "Fruits",
  LEGUMES: "Légumes",
  ARTISANAT: "Artisanat",
  VETEMENTS: "Vêtements",
  AUTRE: "Autre",
};

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null);
  const { logout } = useAuth();

  useFocusEffect(
    useCallback(() => {
      getStats().then((res) => setStats(res.data));
    }, [])
  );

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

  if (!stats) {
    return (
      <View style={styles.container}>
        <Header
          title="Dashboard"
          subtitle="Vue d'ensemble du marché"
          rightIcon="log-out-outline"
          rightColor={colors.textPrimary}
          rightBg={colors.surface}
          onRightPress={handleLogout}
        />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </View>
    );
  }

  const maxParType = Math.max(...Object.values(stats.parType as Record<string, number>), 1);
  const parEmplacement = stats.parEmplacement || {};
  const maxParEmplacement = Math.max(...Object.values(parEmplacement as Record<string, number>), 1);

  return (
    <View style={styles.container}>
      <Header
        title="Dashboard"
        subtitle="Vue d'ensemble du marché"
        rightIcon="log-out-outline"
        rightColor={colors.textPrimary}
        rightBg={colors.surface}
        onRightPress={handleLogout}
      />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.kpiRow}>
          <View style={styles.kpiCard}>
            <View style={[styles.kpiIconBox, { backgroundColor: colors.background }]}>
              <Ionicons name="people-outline" size={18} color={colors.primary} />
            </View>
            <Text style={styles.kpiNumber}>{stats.total}</Text>
            <Text style={styles.kpiLabel}>Total</Text>
          </View>

          <View style={styles.kpiCard}>
            <View style={[styles.kpiIconBox, { backgroundColor: colors.successBg }]}>
              <Ionicons name="checkmark-circle-outline" size={18} color={colors.primary} />
            </View>
            <Text style={[styles.kpiNumber, { color: colors.primary }]}>{stats.actifs}</Text>
            <Text style={styles.kpiLabel}>Actifs</Text>
          </View>

          <View style={styles.kpiCard}>
            <View style={[styles.kpiIconBox, { backgroundColor: colors.dangerBg }]}>
              <Ionicons name="close-circle-outline" size={18} color={colors.danger} />
            </View>
            <Text style={[styles.kpiNumber, { color: colors.danger }]}>{stats.inactifs}</Text>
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