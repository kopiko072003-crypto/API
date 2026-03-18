import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  StatusBar,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS, FONTS, SPACING, RADIUS, SHADOW, API_KEYS, API_URLS } from "../constants/theme";
import { LoadingScreen, ErrorCard, DemoBanner } from "../components/UIComponents";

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

const MOCK_WEATHER = {
  name: "Mati City",
  temp: 29,
  feels: 33,
  desc: "Partly Cloudy",
  humidity: 76,
  wind: 14,
  pressure: 1010,
  visibility: 10,
  icon: "⛅",
  sunrise: "5:47 AM",
  sunset: "5:58 PM",
  uv: 7,
};

const MOCK_FORECAST = [
  { day: "Mon", icon: "☀️", high: 31, low: 24, rain: 10 },
  { day: "Tue", icon: "⛅", high: 30, low: 23, rain: 20 },
  { day: "Wed", icon: "🌧️", high: 27, low: 22, rain: 80 },
  { day: "Thu", icon: "🌦️", high: 28, low: 23, rain: 60 },
  { day: "Fri", icon: "☀️", high: 32, low: 25, rain: 5 },
];

const StatTile = ({ icon, label, value }) => (
  <View style={sStyles.tile}>
    <Text style={sStyles.icon}>{icon}</Text>
    <Text style={sStyles.value}>{value}</Text>
    <Text style={sStyles.label}>{label}</Text>
  </View>
);

const sStyles = StyleSheet.create({
  tile: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    alignItems: "center",
    marginHorizontal: 4,
  },
  icon: { fontSize: 20, marginBottom: 4 },
  value: { color: "#fff", fontSize: FONTS.base, fontWeight: FONTS.bold },
  label: { color: "rgba(255,255,255,0.65)", fontSize: FONTS.xs, marginTop: 2 },
});

const ForecastRow = ({ item }) => (
  <View style={fStyles.row}>
    <Text style={fStyles.day}>{item.day}</Text>
    <Text style={fStyles.icon}>{item.icon}</Text>
    <View style={fStyles.rainRow}>
      <Text style={fStyles.rain}>💧 {item.rain}%</Text>
    </View>
    <Text style={fStyles.high}>{item.high}°</Text>
    <Text style={fStyles.low}>{item.low}°</Text>
  </View>
);

const fStyles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.base,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.primary + "20",
  },
  day: { width: 44, color: COLORS.textPrimary, fontWeight: FONTS.semibold, fontSize: FONTS.md },
  icon: { width: 36, fontSize: 20 },
  rainRow: { flex: 1 },
  rain: { color: COLORS.primary, fontSize: FONTS.sm },
  high: {
    color: COLORS.textPrimary,
    fontWeight: FONTS.bold,
    fontSize: FONTS.md,
    marginRight: SPACING.md,
    width: 36,
    textAlign: "right",
  },
  low: { color: COLORS.textLight, fontSize: FONTS.md, width: 32, textAlign: "right" },
});

const getUVLabel = (uv) => {
  if (uv <= 2) return { label: "Low", color: "#4CAF50" };
  if (uv <= 5) return { label: "Moderate", color: "#FFC107" };
  if (uv <= 7) return { label: "High", color: "#FF9800" };
  if (uv <= 10) return { label: "Very High", color: "#F44336" };
  return { label: "Extreme", color: "#9C27B0" };
};

export default function WeatherScreen() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchCity, setSearchCity] = useState("Mati,PH");
  const [inputCity, setInputCity] = useState("");

  const fetchWeather = useCallback(async (city = "Mati,PH") => {
    setLoading(true);
    setError(null);
    try {
      if (API_KEYS.openWeather === "YOUR_OPENWEATHER_API_KEY") {
        await new Promise((r) => setTimeout(r, 700));
        setWeather({ ...MOCK_WEATHER, isDemoMode: true });
        setForecast(MOCK_FORECAST);
        return;
      }
      const [wRes, fRes] = await Promise.all([fetch(API_URLS.weather(city)), fetch(API_URLS.weatherForecast(city))]);
      if (!wRes.ok) throw new Error("City not found. Please try another.");
      const wData = await wRes.json();
      const fData = await fRes.json();
      const code = wData.weather[0].icon.slice(0, 2);
      setWeather({
        name: wData.name,
        temp: Math.round(wData.main.temp),
        feels: Math.round(wData.main.feels_like),
        desc: wData.weather[0].description,
        humidity: wData.main.humidity,
        wind: Math.round(wData.wind.speed * 3.6),
        pressure: wData.main.pressure,
        visibility: Math.round((wData.visibility || 10000) / 1000),
        icon: iconMap[code] || "🌤️",
        sunrise: new Date(wData.sys.sunrise * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        sunset: new Date(wData.sys.sunset * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        uv: 7,
      });
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const fc = fData.list.slice(0, 5).map((item) => {
        const c = item.weather[0].icon.slice(0, 2);
        return {
          day: days[new Date(item.dt * 1000).getDay()],
          icon: iconMap[c] || "🌤️",
          high: Math.round(item.main.temp_max),
          low: Math.round(item.main.temp_min),
          rain: Math.round((item.pop || 0) * 100),
        };
      });
      setForecast(fc);
    } catch (e) {
      setError(e.message || "Failed to fetch weather data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWeather(searchCity);
  }, []);

  const handleSearch = () => {
    if (inputCity.trim()) {
      setSearchCity(inputCity.trim());
      fetchWeather(inputCity.trim());
      setInputCity("");
    }
  };

  if (loading) return <LoadingScreen message="Fetching weather data…" />;

  const uvInfo = weather ? getUVLabel(weather.uv) : null;

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bgDark} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient colors={["#0A1628", "#0A6E6E"]} style={styles.hero}>
          <Text style={styles.location}>📍 {weather?.name || "Mati City"}</Text>
          <Text style={styles.bigTemp}>{weather?.temp}°C</Text>
          <Text style={styles.bigIcon}>{weather?.icon}</Text>
          <Text style={styles.desc}>{weather?.desc}</Text>
          <Text style={styles.feels}>Feels like {weather?.feels}°C</Text>

          <View style={styles.statRow}>
            <StatTile icon="💧" label="Humidity" value={`${weather?.humidity}%`} />
            <StatTile icon="💨" label="Wind" value={`${weather?.wind} km/h`} />
            <StatTile icon="👁️" label="Visibility" value={`${weather?.visibility} km`} />
            <StatTile icon="🌡️" label="Pressure" value={`${weather?.pressure} hPa`} />
          </View>
        </LinearGradient>

        <View style={styles.section}>
          <View style={styles.sunRow}>
            <View style={styles.sunCard}>
              <Text style={styles.sunIcon}>🌅</Text>
              <Text style={styles.sunLabel}>Sunrise</Text>
              <Text style={styles.sunTime}>{weather?.sunrise}</Text>
            </View>
            <View style={styles.sunCard}>
              <Text style={styles.sunIcon}>🌇</Text>
              <Text style={styles.sunLabel}>Sunset</Text>
              <Text style={styles.sunTime}>{weather?.sunset}</Text>
            </View>
            {uvInfo && (
              <View style={[styles.sunCard, { borderTopColor: uvInfo.color }]}>
                <Text style={styles.sunIcon}>☀️</Text>
                <Text style={styles.sunLabel}>UV Index</Text>
                <Text style={[styles.sunTime, { color: uvInfo.color }]}>
                  {weather?.uv} · {uvInfo.label}
                </Text>
              </View>
            )}
          </View>
        </View>

        {weather?.isDemoMode && <DemoBanner />}

        {error && <ErrorCard message={error} onRetry={() => fetchWeather(searchCity)} />}

        {forecast.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>5-Day Forecast</Text>
            <View style={styles.forecastCard}>
              {forecast.map((item, i) => (
                <ForecastRow key={i} item={item} />
              ))}
            </View>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Search Another City</Text>
          <View style={styles.searchRow}>
            <TextInput
              style={styles.input}
              placeholder="e.g. Davao City, PH"
              placeholderTextColor={COLORS.textLight}
              value={inputCity}
              onChangeText={setInputCity}
              onSubmitEditing={handleSearch}
              returnKeyType="search"
            />
            <TouchableOpacity style={styles.searchBtn} onPress={handleSearch}>
              <Text style={styles.searchBtnText}>Search</Text>
            </TouchableOpacity>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: SPACING.sm }}>
            {["Mati,PH", "Davao City,PH", "Manila,PH", "Cebu City,PH"].map((c) => (
              <TouchableOpacity
                key={c}
                style={styles.cityChip}
                onPress={() => {
                  setSearchCity(c);
                  fetchWeather(c);
                }}
              >
                <Text style={styles.cityChipText}>{c.split(",")[0]}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <Text style={styles.credit}>Powered by OpenWeatherMap API</Text>
        <View style={{ height: SPACING.xl }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  hero: {
    padding: SPACING.xl,
    paddingTop: SPACING.xl + 8,
    alignItems: "center",
    paddingBottom: SPACING.xxl,
  },
  location: { color: COLORS.accentLight, fontSize: FONTS.base, fontWeight: FONTS.semibold, marginBottom: SPACING.sm },
  bigTemp: { color: "#fff", fontSize: 72, fontWeight: FONTS.extrabold, lineHeight: 76 },
  bigIcon: { fontSize: 56, marginVertical: SPACING.sm },
  desc: { color: "rgba(255,255,255,0.85)", fontSize: FONTS.xl, fontWeight: FONTS.semibold, textTransform: "capitalize" },
  feels: { color: "rgba(255,255,255,0.55)", fontSize: FONTS.md, marginTop: 4, marginBottom: SPACING.xl },
  statRow: { flexDirection: "row", width: "100%", gap: SPACING.xs },
  section: { margin: SPACING.base },
  sectionTitle: { color: COLORS.textPrimary, fontSize: FONTS.xl, fontWeight: FONTS.extrabold, marginBottom: SPACING.md },
  sunRow: { flexDirection: "row", gap: SPACING.sm },
  sunCard: {
    flex: 1,
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    alignItems: "center",
    borderTopWidth: 3,
    borderTopColor: COLORS.accent,
    ...SHADOW.card,
  },
  sunIcon: { fontSize: 24, marginBottom: 4 },
  sunLabel: { color: COLORS.textLight, fontSize: FONTS.xs, fontWeight: FONTS.semibold },
  sunTime: { color: COLORS.textPrimary, fontSize: FONTS.sm, fontWeight: FONTS.bold, marginTop: 4 },
  forecastCard: { backgroundColor: COLORS.bgCard, borderRadius: RADIUS.xl, overflow: "hidden", ...SHADOW.card },
  searchRow: { flexDirection: "row", gap: SPACING.sm },
  input: {
    flex: 1,
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    color: COLORS.textPrimary,
    fontSize: FONTS.md,
    borderWidth: 1,
    borderColor: COLORS.primary + "30",
    ...SHADOW.card,
  },
  searchBtn: { backgroundColor: COLORS.primary, borderRadius: RADIUS.lg, paddingHorizontal: SPACING.lg, justifyContent: "center", ...SHADOW.card },
  searchBtnText: { color: "#fff", fontWeight: FONTS.bold, fontSize: FONTS.md },
  cityChip: {
    backgroundColor: COLORS.primary + "18",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.round,
    marginRight: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.primary + "30",
  },
  cityChipText: { color: COLORS.primary, fontWeight: FONTS.semibold, fontSize: FONTS.sm },
  credit: { textAlign: "center", color: COLORS.textLight, fontSize: FONTS.xs, marginTop: SPACING.md },
});

