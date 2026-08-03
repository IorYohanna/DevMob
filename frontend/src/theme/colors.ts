export const colors = {
  // Fond / surfaces
  background: "#E2ECE0", // vert sauge pastel — fond des écrans
  surface: "#FFFFFF", // cartes, inputs, header
  surfaceAlt: "#F0F5EE", // séparateurs, lignes de liste
  surfaceMuted: "#D2E2D0", // bordures, pistes de barres

  // Texte
  textPrimary: "#1B3022",
  textSecondary: "#627869",
  textMuted: "#8FA395",

  // Marque / actions principales
  primary: "#2D5A3F",
  primaryDark: "#1B3022",

  // États
  success: "#2D5A3F",
  successBg: "#D8EAD6",
  danger: "#C85A4B",
  dangerBg: "#FBECEB",

  // Badges vendeur (ancienneté)
  badgeYoungBg: "#1F4D2E",
  badgeYoungText: "#4ADE80",
  badgeSeniorBg: "#1E3A5F",
  badgeSeniorText: "#60A5FA",

  white: "#FFFFFF",
  overlay: "rgba(27, 48, 34, 0.4)",
} as const;

export type ColorKey = keyof typeof colors;

export const shadows = {
  card: {
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  floating: {
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 5,
  },
} as const;
