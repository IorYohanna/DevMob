import { StyleSheet } from "react-native";

export const dashboardStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E2ECE0", 
    paddingTop: 54,
  },
  loadingContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    color: "#1B3022",
    fontSize: 24,
    fontWeight: "800",
    letterSpacing: -0.3,
  },
  subtitle: {
    color: "#627869",
    fontSize: 13,
    marginTop: 8,
  },

  kpiRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 24,
  },
  kpiCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 14,
    alignItems: "center",
    shadowColor: "#1B3022",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  kpiIconBox: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  kpiNumber: {
    color: "#1B3022",
    fontSize: 20,
    fontWeight: "800",
  },
  kpiLabel: {
    color: "#627869",
    fontSize: 11,
    marginTop: 2,
    fontWeight: "500",
  },

  sectionTitle: {
    color: "#1B3022",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 18,
    marginBottom: 24,
    shadowColor: "#1B3022",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },

  barRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
    gap: 10,
  },
  barLabel: {
    color: "#1B3022",
    fontSize: 13,
    fontWeight: "600",
    width: 80,
  },
  barTrack: {
    flex: 1,
    height: 10,
    backgroundColor: "#E2ECE0",
    borderRadius: 5,
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    backgroundColor: "#2D5A3F",
    borderRadius: 5,
  },
  barCount: {
    color: "#627869",
    fontSize: 12,
    fontWeight: "700",
    width: 28,
    textAlign: "right",
  },

  histogramContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    height: 180,
    gap: 18,
    paddingTop: 16,
    paddingBottom: 6,
    minWidth: "100%",
    justifyContent: "space-around",
  },
  histogramColumn: {
    alignItems: "center",
    width: 48,
  },
  histogramValue: {
    color: "#2D5A3F",
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 6,
  },
  histogramTrack: {
    height: 110,
    width: 24,
    backgroundColor: "#E2ECE0",
    borderRadius: 12,
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  histogramBar: {
    width: "100%",
    backgroundColor: "#2D5A3F",
    borderRadius: 12,
  },
  histogramLabel: {
    color: "#627869",
    fontSize: 11,
    marginTop: 8,
    textAlign: "center",
    fontWeight: "600",
  },

  emptyText: {
    color: "#627869",
    textAlign: "center",
    marginVertical: 20,
    fontSize: 13,
  },
});