import { StyleSheet } from "react-native";

export const indexStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E2ECE0", // Vert sauge pastel doux
    paddingTop: 54,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  title: {
    color: "#1B3022",
    fontSize: 25,
    fontWeight: "800",
    letterSpacing: 2,
    fontStyle: "italic",
    textTransform: "uppercase",
  },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FBECEB",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    gap: 6,
    borderWidth: 1,
    borderColor: "rgba(200, 90, 75, 0.2)",
  },
  logoutText: {
    color: "#C85A4B",
    fontSize: 12,
    fontWeight: "600",
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    gap: 8,
    marginBottom: 14,
  },
  searchContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 25,
    paddingHorizontal: 14,
    height: 46,
    shadowColor: "#1B3022",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 8,
  },
  search: {
    flex: 1,
    color: "#1B3022",
    fontSize: 14,
  },
  actionBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#1B3022",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  badgeFilter: {
    position: "absolute",
    top: 4,
    right: 4,
    backgroundColor: "#2D5A3F",
    borderRadius: 8,
    width: 16,
    height: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeFilterText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
  },
  categoriesWrapper: {
    marginBottom: 12,
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
  },
  categoryChipActive: {
    backgroundColor: "#2D5A3F", // Vert forêt
  },
  categoryText: {
    color: "#1B3022",
    fontSize: 13,
    fontWeight: "600",
  },
  categoryTextActive: {
    color: "#FFFFFF",
  },
  clearFilters: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  clearFiltersText: {
    color: "#C85A4B",
    fontSize: 12,
    fontWeight: "600",
  },

  /* --- BANNIÈRE DE STATISTIQUES (PLACÉE AVANT LA LISTE) --- */
  statsBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#D2E2D0",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
    marginHorizontal: 20,
    marginBottom: 12,
    gap: 8,
  },
  statsText: {
    fontSize: 13,
    color: "#4A6150",
    fontWeight: "500",
  },
  statsHighlight: {
    fontWeight: "800",
    color: "#1B3022",
  },
  statsActiveHighlight: {
    fontWeight: "800",
    color: "#2D5A3F",
  },

  /* --- LISTE & CARTES --- */
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 90,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 14,
    marginBottom: 12,
    shadowColor: "#1B3022",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  avatar: {
    width: 65,
    height: 65,
    borderRadius: 16,
  },
  avatarPlaceholder: {
    backgroundColor: "#E2ECE0",
    justifyContent: "center",
    alignItems: "center",
  },
  cardDetails: {
    flex: 1,
    marginLeft: 14,
  },
  vendorName: {
    color: "#1B3022",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 4,
  },
  locationText: {
    color: "#627869",
    fontSize: 12,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 2,
  },
  rateText: {
    color: "#627869",
    fontSize: 12,
    fontWeight: "500",
  },
  statusActive: {
    color: "#2D5A3F",
    fontWeight: "700",
  },
  statusInactive: {
    color: "#C85A4B",
    fontWeight: "700",
  },
  seniorBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  seniorBadgeText: {
    fontSize: 10,
    fontWeight: "600",
  },
  empty: {
    color: "#627869",
    textAlign: "center",
    marginTop: 40,
    fontSize: 14,
  },

  /* --- FAB --- */
  fab: {
    position: "absolute",
    bottom: 28,
    right: 20,
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#2D5A3F",
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#1B3022",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
  },

  /* --- MODALS --- */
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(27, 48, 34, 0.4)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: "80%",
  },
  modalTitle: {
    color: "#1B3022",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
  },
  filterLabel: {
    color: "#627869",
    fontSize: 13,
    marginBottom: 8,
    marginTop: 12,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  modalChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#E2ECE0",
  },
  modalChipActive: {
    backgroundColor: "#2D5A3F",
  },
  modalChipText: {
    color: "#1B3022",
    fontSize: 12,
  },
  modalChipTextActive: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  modalActions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 24,
  },
  cancelBtn: {
    flex: 1,
    padding: 14,
    borderRadius: 16,
    alignItems: "center",
    backgroundColor: "#E2ECE0",
  },
  cancelBtnText: {
    color: "#1B3022",
    fontWeight: "600",
  },
  saveBtn: {
    flex: 1,
    padding: 14,
    borderRadius: 16,
    alignItems: "center",
    backgroundColor: "#2D5A3F",
  },
  saveBtnText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  sortOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#E2ECE0",
  },
  sortOptionText: {
    color: "#627869",
    fontSize: 15,
  },
  sortOptionTextActive: {
    color: "#2D5A3F",
    fontWeight: "600",
  },
});