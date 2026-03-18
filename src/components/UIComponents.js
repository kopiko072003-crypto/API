import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS, FONTS, SPACING, RADIUS, SHADOW } from "../constants/theme";

export const LoadingScreen = ({ message = "Loading..." }) => (
  <View style={loadStyles.container}>
    <LinearGradient colors={COLORS.gradientHero} style={loadStyles.gradient}>
      <View style={loadStyles.pulse}>
        <ActivityIndicator size="large" color={COLORS.accentLight} />
      </View>
      <Text style={loadStyles.text}>{message}</Text>
      <Text style={loadStyles.sub}>api-quest</Text>
    </LinearGradient>
  </View>
);

const loadStyles = StyleSheet.create({
  container: { flex: 1 },
  gradient: { flex: 1, justifyContent: "center", alignItems: "center" },
  pulse: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "rgba(15,155,142,0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.primaryLight,
  },
  text: {
    color: COLORS.textWhite,
    fontSize: FONTS.lg,
    fontWeight: FONTS.medium,
    marginBottom: SPACING.xs,
  },
  sub: {
    color: COLORS.primaryLight,
    fontSize: FONTS.sm,
    fontWeight: FONTS.semibold,
    letterSpacing: 3,
    textTransform: "uppercase",
  },
});

export const ErrorCard = ({ message, onRetry }) => (
  <View style={errStyles.container}>
    <Text style={errStyles.icon}>⚠️</Text>
    <Text style={errStyles.title}>Something went wrong</Text>
    <Text style={errStyles.message}>{message}</Text>
    {onRetry && (
      <TouchableOpacity style={errStyles.btn} onPress={onRetry}>
        <Text style={errStyles.btnText}>Try Again</Text>
      </TouchableOpacity>
    )}
  </View>
);

const errStyles = StyleSheet.create({
  container: {
    margin: SPACING.base,
    padding: SPACING.xl,
    backgroundColor: "#FFF5F5",
    borderRadius: RADIUS.lg,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#FFD0D0",
  },
  icon: { fontSize: 36, marginBottom: SPACING.sm },
  title: {
    color: COLORS.danger,
    fontSize: FONTS.lg,
    fontWeight: FONTS.bold,
    marginBottom: SPACING.xs,
  },
  message: {
    color: COLORS.textSecondary,
    fontSize: FONTS.md,
    textAlign: "center",
    lineHeight: 20,
  },
  btn: {
    marginTop: SPACING.md,
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.round,
  },
  btnText: {
    color: COLORS.textWhite,
    fontWeight: FONTS.semibold,
    fontSize: FONTS.md,
  },
});

export const SectionHeader = ({ title, subtitle, action, onAction }) => (
  <View style={secStyles.row}>
    <View style={secStyles.left}>
      <Text style={secStyles.title}>{title}</Text>
      {subtitle && <Text style={secStyles.subtitle}>{subtitle}</Text>}
    </View>
    {action && (
      <TouchableOpacity onPress={onAction}>
        <Text style={secStyles.action}>{action}</Text>
      </TouchableOpacity>
    )}
  </View>
);

const secStyles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingHorizontal: SPACING.base,
    marginBottom: SPACING.md,
    marginTop: SPACING.base,
  },
  left: { flex: 1 },
  title: {
    color: COLORS.textPrimary,
    fontSize: FONTS.xl,
    fontWeight: FONTS.extrabold,
    letterSpacing: -0.5,
  },
  subtitle: {
    color: COLORS.textLight,
    fontSize: FONTS.sm,
    marginTop: 2,
  },
  action: {
    color: COLORS.primary,
    fontSize: FONTS.md,
    fontWeight: FONTS.semibold,
  },
});

export const PillBadge = ({ label, active, onPress, color }) => (
  <TouchableOpacity
    onPress={onPress}
    style={[pillStyles.pill, active && { backgroundColor: color || COLORS.primary }]}
  >
    <Text style={[pillStyles.text, active && { color: COLORS.textWhite }]}>
      {label}
    </Text>
  </TouchableOpacity>
);

const pillStyles = StyleSheet.create({
  pill: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.round,
    backgroundColor: "#E8F4F4",
    marginRight: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.primaryLight + "40",
  },
  text: {
    color: COLORS.textSecondary,
    fontSize: FONTS.sm,
    fontWeight: FONTS.semibold,
  },
});

export const EmptyState = ({ icon, title, subtitle }) => (
  <View style={emptyStyles.container}>
    <Text style={emptyStyles.icon}>{icon || "🔍"}</Text>
    <Text style={emptyStyles.title}>{title || "Nothing here yet"}</Text>
    {subtitle && <Text style={emptyStyles.sub}>{subtitle}</Text>}
  </View>
);

const emptyStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: SPACING.section,
    paddingHorizontal: SPACING.xl,
  },
  icon: { fontSize: 48, marginBottom: SPACING.md },
  title: {
    color: COLORS.textPrimary,
    fontSize: FONTS.lg,
    fontWeight: FONTS.bold,
    textAlign: "center",
    marginBottom: SPACING.xs,
  },
  sub: {
    color: COLORS.textLight,
    fontSize: FONTS.md,
    textAlign: "center",
    lineHeight: 20,
  },
});

export const GradientButton = ({ label, onPress, icon, colors }) => (
  <TouchableOpacity onPress={onPress} style={btnStyles.wrapper} activeOpacity={0.85}>
    <LinearGradient
      colors={colors || COLORS.gradientPrimary}
      style={btnStyles.btn}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
    >
      {icon && <Text style={btnStyles.icon}>{icon}</Text>}
      <Text style={btnStyles.label}>{label}</Text>
    </LinearGradient>
  </TouchableOpacity>
);

const btnStyles = StyleSheet.create({
  wrapper: { ...SHADOW.card, borderRadius: RADIUS.round },
  btn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    borderRadius: RADIUS.round,
    gap: SPACING.xs,
  },
  icon: { fontSize: 16 },
  label: {
    color: COLORS.textWhite,
    fontSize: FONTS.base,
    fontWeight: FONTS.bold,
    letterSpacing: 0.3,
  },
});

export const DemoBanner = () => (
  <View style={demoStyles.banner}>
    <Text style={demoStyles.icon}>🔑</Text>
    <View style={demoStyles.text}>
      <Text style={demoStyles.title}>Demo Mode — No API Key Set</Text>
      <Text style={demoStyles.sub}>
        Add your API key in src/constants/theme.js to see real live data.
      </Text>
    </View>
  </View>
);

const demoStyles = StyleSheet.create({
  banner: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    backgroundColor: "#FFF8E1",
    borderWidth: 1,
    borderColor: "#F4A828",
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginHorizontal: SPACING.base,
    marginTop: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  icon: { fontSize: 20 },
  text: { flex: 1 },
  title: { color: "#8B6000", fontSize: FONTS.sm, fontWeight: FONTS.bold },
  sub: { color: "#A07010", fontSize: FONTS.xs, lineHeight: 16, marginTop: 2 },
});

