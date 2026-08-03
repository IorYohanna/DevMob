import { StyleSheet, Platform } from "react-native";

export const formStyle = StyleSheet.create({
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
    marginBottom: 12,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#1B3022",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  headerTitle: {
    color: "#1B3022",
    fontSize: 18,
    fontWeight: "700",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  /* Sélecteur de Photo */
  photoPicker: {
    height: 150,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#D2E2D0",
    shadowColor: "#1B3022",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  photo: {
    width: "100%",
    height: "100%",
  },
  photoPlaceholder: {
    alignItems: "center",
    gap: 6,
  },
  photoText: {
    color: "#627869",
    fontSize: 13,
    fontWeight: "600",
  },

  /* Champs de formulaire */
  label: {
    color: "#4A6150",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 6,
    marginTop: 14,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: Platform.OS === "ios" ? 14 : 10,
    color: "#1B3022",
    fontSize: 14,
    borderWidth: 1,
    borderColor: "#D2E2D0",
  },
  selectBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: "#D2E2D0",
  },
  inputIcon: {
    marginRight: 10,
  },
  selectBtnText: {
    color: "#1B3022",
    fontSize: 14,
    fontWeight: "500",
  },
  placeholderText: {
    color: "#8FA395",
    fontSize: 14,
  },

  /* Chips Type de Vendeur */
  typeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  typeChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D2E2D0",
  },
  typeChipActive: {
    backgroundColor: "#2D5A3F",
    borderColor: "#2D5A3F",
  },
  typeChipText: {
    color: "#1B3022",
    fontSize: 12,
    fontWeight: "500",
  },
  typeChipTextActive: {
    color: "#FFFFFF",
    fontWeight: "700",
  },

  /* Carte de Statut */
  statutCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#D2E2D0",
  },
  statutTitle: {
    color: "#1B3022",
    fontSize: 14,
    fontWeight: "700",
  },
  statutSubtitle: {
    color: "#627869",
    fontSize: 11,
    marginTop: 2,
  },
  toggle: {
    width: 48,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#D2E2D0",
    padding: 2,
    justifyContent: "center",
  },
  toggleActive: {
    backgroundColor: "#2D5A3F",
  },
  toggleDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#FFFFFF",
  },
  toggleDotActive: {
    alignSelf: "flex-end",
  },

  /* Boutons */
  saveBtn: {
    flexDirection: "row",
    backgroundColor: "#2D5A3F",
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 28,
    shadowColor: "#1B3022",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  saveBtnText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 16,
  },

  /* Modal */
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
    maxHeight: "70%",
  },
  modalTitle: {
    color: "#1B3022",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
  },
  emplacementOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#E2ECE0",
  },
  emplacementOptionText: {
    color: "#1B3022",
    fontSize: 15,
    fontWeight: "500",
  },
  emptyText: {
    color: "#627869",
    textAlign: "center",
    marginVertical: 20,
  },
  cancelBtn: {
    padding: 14,
    borderRadius: 16,
    alignItems: "center",
    backgroundColor: "#E2ECE0",
    marginTop: 16,
  },
  cancelBtnText: {
    color: "#1B3022",
    fontWeight: "600",
  },
});