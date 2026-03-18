import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  RefreshControl,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS, FONTS, SPACING, RADIUS, SHADOW, API_KEYS, API_URLS, APP_INFO } from "../constants/theme";

const WeatherWidget = ({ onPress }) => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchWeather = async () => {
    setLoading(true);
    setError(false);
    try {
      if (API_KEYS.openWeather === "YOUR_OPENWEATHER_API_KEY") {
        setWeather({
          temp: 29,
          feels: 33,
          desc: "Partly Cloudy",
          humidity: 76,
          icon: "⛅",
          wind: 14,
        });
        return;
      }
      const res = await fetch(API_URLS.weather(APP_INFO.weatherCity));
      if (!res.ok) throw new Error("Weather fetch failed");
      const data = await res.json();
      const iconMap = {
        "01": "☀️",
        "02": "⛅",
        "03": "🌥️",
        "04": "☁️",
        "09": "🌧️",
        "10": "🌦️",
        "11": "⛈️",
        "13": "❄️",
        "50": "🌫️",
      };
      const code = data.weather[0].icon.slice(0, 2);
      setWeather({
        temp: Math.round(data.main.temp),
        feels: Math.round(data.main.feels_like),
        desc: data.weather[0].description,
        humidity: data.main.humidity,
        wind: Math.round(data.wind.speed * 3.6),
        icon: iconMap[code] || "🌤️",
      });
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  if (loading)
    return (
      <View style={[wStyles.card, { justifyContent: "center", alignItems: "center" }]}>
        <Text style={{ color: "#fff", fontSize: FONTS.sm }}>Loading weather…</Text>
      </View>
    );
  if (error || !weather) return null;

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
      <LinearGradient colors={["#0A6E6E", "#064E4E"]} style={wStyles.card}>
        <View style={wStyles.left}>
          <Text style={wStyles.city}>📍 {APP_INFO.city}</Text>
          <Text style={wStyles.temp}>{weather.temp}°C</Text>
          <Text style={wStyles.desc}>{weather.desc}</Text>
        </View>
        <View style={wStyles.right}>
          <Text style={wStyles.bigIcon}>{weather.icon}</Text>
          <Text style={wStyles.meta}>💧 {weather.humidity}%</Text>
          <Text style={wStyles.meta}>💨 {weather.wind} km/h</Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const wStyles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: SPACING.base,
    padding: SPACING.lg,
    borderRadius: RADIUS.xl,
    ...SHADOW.strong,
  },
  left: { flex: 1 },
  right: { alignItems: "center" },
  city: {
    color: COLORS.accentLight,
    fontSize: FONTS.sm,
    fontWeight: FONTS.semibold,
    marginBottom: 4,
  },
  temp: { color: "#fff", fontSize: 48, fontWeight: FONTS.extrabold, lineHeight: 52 },
  desc: {
    color: "rgba(255,255,255,0.7)",
    fontSize: FONTS.sm,
    textTransform: "capitalize",
    marginTop: 4,
  },
  bigIcon: { fontSize: 44, marginBottom: SPACING.xs },
  meta: { color: "rgba(255,255,255,0.8)", fontSize: FONTS.sm, marginTop: 2 },
});

const FeatureCard = ({ icon, title, desc, colors, onPress, badge }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.88} style={fcStyles.wrapper}>
    <LinearGradient colors={colors} style={fcStyles.card}>
      {badge && (
        <View style={fcStyles.badge}>
          <Text style={fcStyles.badgeText}>{badge}</Text>
        </View>
      )}
      <Text style={fcStyles.icon}>{icon}</Text>
      <Text style={fcStyles.title}>{title}</Text>
      <Text style={fcStyles.desc}>{desc}</Text>
      <View style={fcStyles.arrow}>
        <Text style={fcStyles.arrowText}>→</Text>
      </View>
    </LinearGradient>
  </TouchableOpacity>
);

const fcStyles = StyleSheet.create({
  wrapper: { flex: 1, ...SHADOW.card },
  card: {
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    minHeight: 160,
    justifyContent: "space-between",
    overflow: "hidden",
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.round,
    marginBottom: SPACING.xs,
  },
  badgeText: { color: "#fff", fontSize: FONTS.xs, fontWeight: FONTS.bold, letterSpacing: 1 },
  icon: { fontSize: 32, marginBottom: SPACING.xs },
  title: { color: "#fff", fontSize: FONTS.lg, fontWeight: FONTS.extrabold, marginBottom: 4 },
  desc: { color: "rgba(255,255,255,0.78)", fontSize: FONTS.sm, lineHeight: 17 },
  arrow: {
    alignSelf: "flex-end",
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  arrowText: { color: "#fff", fontSize: FONTS.base, fontWeight: FONTS.bold },
});

const TIPS = [
  "🎓 DOrSU offers free Wi-Fi in all academic buildings.",
  "🌊 Mati City's Dahican Beach is one of Mindanao's top surfing spots.",
  "📚 The DOrSU library is open Mon–Sat, 7 AM to 9 PM.",
  "🌿 Mati is known as the 'Land of Promise' in Davao Oriental.",
  "🏖️ Every March, Mati hosts the Kalivungan Festival.",
  "🤝 DOrSU extension programs support local fisherfolk and farmers.",
];

const QuickTip = () => {
  const [tipIndex, setTipIndex] = useState(0);
  const tip = TIPS[tipIndex];
  const next = () => setTipIndex((tipIndex + 1) % TIPS.length);

  return (
    <TouchableOpacity onPress={next} activeOpacity={0.9} style={tipStyles.card}>
      <View style={tipStyles.left}>
        <Text style={tipStyles.label}>DID YOU KNOW?</Text>
        <Text style={tipStyles.text}>{tip}</Text>
        <Text style={tipStyles.tap}>Tap for next tip →</Text>
      </View>
    </TouchableOpacity>
  );
};

const tipStyles = StyleSheet.create({
  card: {
    marginHorizontal: SPACING.base,
    padding: SPACING.lg,
    backgroundColor: "#FFF9EE",
    borderRadius: RADIUS.xl,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.accent,
    ...SHADOW.card,
  },
  left: {},
  label: {
    color: COLORS.accent,
    fontSize: FONTS.xs,
    fontWeight: FONTS.extrabold,
    letterSpacing: 1.5,
    marginBottom: SPACING.xs,
  },
  text: {
    color: COLORS.textPrimary,
    fontSize: FONTS.md,
    lineHeight: 21,
    fontWeight: FONTS.medium,
  },
  tap: {
    color: COLORS.textLight,
    fontSize: FONTS.xs,
    marginTop: SPACING.sm,
    fontStyle: "italic",
  },
});

export default function HomeScreen({ navigation }) {
  const [refreshing, setRefreshing] = useState(false);
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const h = new Date().getHours();
    if (h < 12) setGreeting("Good Morning ☀️");
    else if (h < 17) setGreeting("Good Afternoon 🌤️");
    else setGreeting("Good Evening 🌙");
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bgDark} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primaryLight} />
        }
      >
        <LinearGradient colors={["#0A1628", "#0A6E6E"]} style={styles.hero}>
          <View style={styles.heroInner}>
            <View style={styles.logoRow}>
              <View style={styles.logoCircle}>
                <Text style={styles.logoText}>AQ</Text>
              </View>
              <View>
                <Text style={styles.appName}>{APP_INFO.name}</Text>
                <Text style={styles.heroSub}>DOrSU · Mati City Community</Text>
              </View>
            </View>
            <Text style={styles.greeting}>{greeting}</Text>
            <Text style={styles.heroTitle}>
              Your City.{"\n"}Your Campus.{"\n"}Your Quest.
            </Text>
            <Text style={styles.heroDesc}>
              Stay connected with Mati City & Davao Oriental State University — weather, food, news, and community in one place.
            </Text>
          </View>
        </LinearGradient>

        <View style={styles.sectionLabel}>
          <Text style={styles.sLabel}>🌡️ LIVE WEATHER</Text>
        </View>
        <WeatherWidget onPress={() => navigation.navigate("Weather")} />

        <View style={styles.sectionLabel}>
          <Text style={styles.sLabel}>🚀 EXPLORE</Text>
        </View>
        <View style={styles.grid}>
          <FeatureCard
            icon="🍲"
            title="Kain Na!"
            desc="Discover Filipino recipes & local dishes"
            colors={["#E8560A", "#C4390A"]}
            badge="RECIPES"
            onPress={() => navigation.navigate("Recipes")}
          />
          <FeatureCard
            icon="📰"
            title="Balita"
            desc="Latest PH news & Mati updates"
            colors={["#1A3A6B", "#0F2447"]}
            badge="NEWS"
            onPress={() => navigation.navigate("News")}
          />
        </View>
        <View style={styles.grid}>
          <FeatureCard
            icon="🌤️"
            title="Panahon"
            desc="Full weather forecast for Mati"
            colors={COLORS.gradientPrimary}
            badge="WEATHER"
            onPress={() => navigation.navigate("Weather")}
          />
          <FeatureCard
            icon="📅"
            title="Campus"
            desc="Events, announcements & schedules"
            colors={["#7B2FF7", "#4A1FA8"]}
            badge="DORSU"
            onPress={() => navigation.navigate("Campus")}
          />
        </View>

        <View style={styles.sectionLabel}>
          <Text style={styles.sLabel}>💡 COMMUNITY TIPS</Text>
        </View>
        <QuickTip />

        <View style={{ height: SPACING.xl }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  hero: { paddingBottom: SPACING.xxl },
  heroInner: { padding: SPACING.xl, paddingTop: SPACING.xl + 20 },
  logoRow: { flexDirection: "row", alignItems: "center", gap: SPACING.md, marginBottom: SPACING.lg },
  logoCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.accent,
    justifyContent: "center",
    alignItems: "center",
  },
  logoText: { color: "#fff", fontWeight: FONTS.extrabold, fontSize: FONTS.base },
  appName: { color: "#fff", fontSize: FONTS.xl, fontWeight: FONTS.extrabold },
  heroSub: { color: COLORS.primaryLight, fontSize: FONTS.xs, letterSpacing: 0.5 },
  greeting: {
    color: COLORS.accentLight,
    fontSize: FONTS.sm,
    fontWeight: FONTS.semibold,
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: SPACING.sm,
  },
  heroTitle: {
    color: "#fff",
    fontSize: 32,
    fontWeight: FONTS.extrabold,
    lineHeight: 38,
    marginBottom: SPACING.md,
    letterSpacing: -0.5,
  },
  heroDesc: { color: "rgba(255,255,255,0.7)", fontSize: FONTS.md, lineHeight: 22 },
  sectionLabel: { paddingHorizontal: SPACING.base, marginTop: SPACING.xl, marginBottom: SPACING.sm },
  sLabel: {
    color: COLORS.textLight,
    fontSize: FONTS.xs,
    fontWeight: FONTS.extrabold,
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  grid: { flexDirection: "row", marginHorizontal: SPACING.base, gap: SPACING.md, marginBottom: SPACING.md },
});

