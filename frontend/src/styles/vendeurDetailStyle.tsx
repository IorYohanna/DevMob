import { StyleSheet, Platform } from "react-native";

export const vendeurDetailStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E2ECE0", // Vert sauge pastel doux du thème
  },
  loadingContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  heroSection: {
    height: 200,
    width: "100%",
    position: "relative",
    alignItems: "center",
    backgroundColor: "#C3D6C1",
  },
  heroImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  heroPlaceholder: {
    width: "100%",
    height: "100%",
    backgroundColor: "#C3D6C1",
    position: "absolute",
  },
  heroOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(27, 48, 34, 0.25)",
  },
  backBtn: {
    position: "absolute",
    top: 50,
    left: 20,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
    shadowColor: "#1B3022",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  avatarContainer: {
    position: "absolute",
    bottom: -40,
    zIndex: 5,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 4,
    borderColor: "#FFFFFF",
  },
  avatarPlaceholder: {
    backgroundColor: "#E2ECE0",
    justifyContent: "center",
    alignItems: "center",
  },

  profileHeader: {
    alignItems: "center",
    marginTop: 48,
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  name: {
    color: "#1B3022",
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
  },
  subtitle: {
    color: "#627869",
    fontSize: 13,
    marginTop: 4,
    textAlign: "center",
  },
  seniorBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 8,
  },
  seniorBadgeText: {
    fontSize: 11,
    fontWeight: "600",
  },

  cardGroup: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingHorizontal: 16,
    marginHorizontal: 20,
    marginBottom: 16,
    shadowColor: "#1B3022",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F5EE",
  },
  rowIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#E2ECE0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  rowContent: {
    flex: 1,
  },
  rowTitle: {
    color: "#1B3022",
    fontSize: 14,
    fontWeight: "600",
  },
  rowValue: {
    color: "#627869",
    fontSize: 12,
    marginTop: 2,
  },

  /* Actions */
  actionsContainer: {
    paddingHorizontal: 20,
    marginTop: 8,
    marginBottom: 40,
    gap: 12,
  },
  editBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2D5A3F",
    borderRadius: 25,
    paddingVertical: 15,
    shadowColor: "#1B3022",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
    gap: 8,
  },
  editBtnText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 15,
  },
  deleteBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FBECEB",
    borderRadius: 25,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: "rgba(200, 90, 75, 0.2)",
    gap: 8,
  },
  deleteBtnText: {
    color: "#C85A4B",
    fontWeight: "700",
    fontSize: 14,
  },
});