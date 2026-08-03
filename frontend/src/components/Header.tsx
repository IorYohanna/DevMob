import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { ComponentProps } from "react";
import { router } from "expo-router";
import { colors, shadows } from "../theme/colors";

type IoniconName = ComponentProps<typeof Ionicons>["name"];

type HeaderProps = {
  title: string;

  /** Petit texte affiché sous le titre (ex: "12 vendeurs enregistrés") */
  subtitle?: string;

  showBack?: boolean;

  onBack?: () => void;

  rightIcon?: IoniconName;

  rightLabel?: string;
  onRightPress?: () => void;
  rightColor?: string;

  /** Fond de la pastille d'action à droite (ex: colors.dangerBg pour la déconnexion) */
  rightBg?: string;

  rightBadgeCount?: number;
};

export function Header({
  title,
  subtitle,
  showBack = false,
  onBack,
  rightIcon,
  rightLabel,
  onRightPress,
  rightColor = colors.primary,
  rightBg,
  rightBadgeCount,
}: HeaderProps) {
  const hasRightAction = !!(rightIcon || rightLabel);

  return (
    <View style={styles.header}>
      {showBack ? (
        <TouchableOpacity
          onPress={onBack ?? (() => router.back())}
          style={styles.iconBtn}
          hitSlop={8}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
        </TouchableOpacity>
      ) : (
        <View style={styles.spacer} />
      )}

      <View style={styles.titleWrap}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>

      {hasRightAction ? (
        <TouchableOpacity
          onPress={onRightPress}
          style={[
            styles.rightAction,
            rightBg ? { backgroundColor: rightBg, borderColor: `${rightColor}33` } : null,
          ]}
          hitSlop={8}
          activeOpacity={0.75}
        >
          {rightIcon && <Ionicons name={rightIcon} size={16} color={rightColor} />}
          {rightLabel && (
            <Text style={[styles.rightLabel, { color: rightColor }]} numberOfLines={1}>
              {rightLabel}
            </Text>
          )}
          {!!rightBadgeCount && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{rightBadgeCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      ) : (
        <View style={styles.spacer} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 54,
    paddingBottom: 18,
    gap: 10,
  },
  spacer: {
    width: 36,
    height: 36,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface,
    justifyContent: "center",
    alignItems: "center",
    ...shadows.card,
  },
  titleWrap: {
    flex: 1,
    alignItems: "center",
  },
  title: {
    color: colors.textPrimary,
    fontSize: 19,
    fontWeight: "800",
    letterSpacing: 0.2,
    textAlign: "center",
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: "500",
    marginTop: 2,
    textAlign: "center",
  },
  rightAction: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    minWidth: 36,
    minHeight: 36,
    paddingHorizontal: 10,
    borderRadius: 18,
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "transparent",
    ...shadows.card,
  },
  rightLabel: {
    fontSize: 12.5,
    fontWeight: "700",
  },
  badge: {
    position: "absolute",
    top: -6,
    right: -6,
    backgroundColor: colors.primary,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    paddingHorizontal: 3,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: "700",
  },
});