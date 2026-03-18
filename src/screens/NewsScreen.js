import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  Linking,
  StatusBar,
  ScrollView,
  RefreshControl,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS, FONTS, SPACING, RADIUS, SHADOW, API_KEYS, API_URLS } from "../constants/theme";
import { LoadingScreen, ErrorCard, EmptyState, DemoBanner } from "../components/UIComponents";

const MOCK_NEWS = [
  {
    title: "DOrSU Launches New Engineering Programs for AY 2025–2026",
    description:
      "Davao Oriental State University announces new undergraduate programs in Civil and Electrical Engineering to address regional development needs.",
    url: "https://dorsu.edu.ph",
    urlToImage: null,
    publishedAt: new Date().toISOString(),
    source: { name: "DOrSU Official" },
    category: "Education",
  },
  {
    title: "Mati City Tourism Boom: Dahican Beach Named Top Surfing Destination",
    description:
      "The city tourism office reports a 40% increase in visitors to Dahican Beach, boosting the local economy in Davao Oriental.",
    url: "https://mati.gov.ph",
    urlToImage: null,
    publishedAt: new Date(Date.now() - 3600000).toISOString(),
    source: { name: "Mati City Gov" },
    category: "Tourism",
  },
  {
    title: "Davao Oriental Tops Region XI in Agricultural Output",
    description:
      "Provincial figures show record coconut and abaca production in 2024, with Mati leading the province in farmland development.",
    url: "#",
    urlToImage: null,
    publishedAt: new Date(Date.now() - 7200000).toISOString(),
    source: { name: "PhilStar Davao" },
    category: "Agriculture",
  },
  {
    title: "New Scholarship Program Opens for DOrSU Students",
    description: "CHED and DOST announce expanded scholarship slots for state university students in Davao Oriental for 2025.",
    url: "#",
    urlToImage: null,
    publishedAt: new Date(Date.now() - 10800000).toISOString(),
    source: { name: "CHED Region XI" },
    category: "Education",
  },
  {
    title: "Kalivungan Festival 2025 to Feature 50 Participating Tribes",
    description:
      "Mati City prepares for the biggest Kalivungan Festival yet, celebrating the cultural heritage of Davao Oriental's indigenous communities.",
    url: "#",
    urlToImage: null,
    publishedAt: new Date(Date.now() - 86400000).toISOString(),
    source: { name: "Sunstar Davao" },
    category: "Culture",
  },
  {
    title: "PH Government Expands Internet Infrastructure in Remote Mati Barangays",
    description:
      "DICT connects five more barangays in Mati City to broadband internet, supporting distance learning for rural students.",
    url: "#",
    urlToImage: null,
    publishedAt: new Date(Date.now() - 172800000).toISOString(),
    source: { name: "DICT Philippines" },
    category: "Technology",
  },
];

const CATEGORIES = ["All", "Philippines", "Education", "Technology", "Business", "Health", "Science", "Sports"];

const timeAgo = (dateStr) => {
  const diff = (Date.now() - new Date(dateStr)) / 1000;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
};

const NewsCard = ({ item, onPress }) => (
  <TouchableOpacity style={ncStyles.card} onPress={() => onPress(item)} activeOpacity={0.88}>
    <View style={ncStyles.content}>
      <View style={ncStyles.topRow}>
        <View style={ncStyles.sourcePill}>
          <Text style={ncStyles.source}>{item.source?.name || "News"}</Text>
        </View>
        <Text style={ncStyles.time}>{timeAgo(item.publishedAt)}</Text>
      </View>
      <Text style={ncStyles.title} numberOfLines={3}>
        {item.title}
      </Text>
      {item.description && (
        <Text style={ncStyles.desc} numberOfLines={2}>
          {item.description}
        </Text>
      )}
    </View>
    {item.urlToImage && <Image source={{ uri: item.urlToImage }} style={ncStyles.img} resizeMode="cover" />}
  </TouchableOpacity>
);

const ncStyles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.xl,
    marginHorizontal: SPACING.base,
    marginBottom: SPACING.md,
    flexDirection: "row",
    overflow: "hidden",
    ...SHADOW.card,
  },
  content: { flex: 1, padding: SPACING.md },
  topRow: { flexDirection: "row", alignItems: "center", marginBottom: SPACING.xs, gap: SPACING.xs },
  sourcePill: {
    backgroundColor: COLORS.primary + "18",
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: RADIUS.round,
  },
  source: { color: COLORS.primary, fontSize: FONTS.xs, fontWeight: FONTS.bold },
  time: { color: COLORS.textLight, fontSize: FONTS.xs },
  title: { color: COLORS.textPrimary, fontSize: FONTS.md, fontWeight: FONTS.bold, lineHeight: 20, marginBottom: 4 },
  desc: { color: COLORS.textSecondary, fontSize: FONTS.sm, lineHeight: 18 },
  img: { width: 90, height: "100%" },
});

const FeaturedCard = ({ item, onPress }) => (
  <TouchableOpacity style={fcStyles.card} onPress={() => onPress(item)} activeOpacity={0.88}>
    <LinearGradient colors={["#0A1628", "#1A3A6B"]} style={fcStyles.gradient}>
      <View style={fcStyles.badge}>
        <Text style={fcStyles.badgeText}>📰 TOP STORY</Text>
      </View>
      <Text style={fcStyles.title}>{item.title}</Text>
      <Text style={fcStyles.desc} numberOfLines={2}>
        {item.description}
      </Text>
      <View style={fcStyles.footer}>
        <Text style={fcStyles.source}>{item.source?.name}</Text>
        <Text style={fcStyles.time}>{timeAgo(item.publishedAt)}</Text>
      </View>
    </LinearGradient>
  </TouchableOpacity>
);

const fcStyles = StyleSheet.create({
  card: { marginHorizontal: SPACING.base, marginBottom: SPACING.md, borderRadius: RADIUS.xl, overflow: "hidden", ...SHADOW.strong },
  gradient: { padding: SPACING.xl },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: COLORS.accent + "33",
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.round,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.accent + "55",
  },
  badgeText: { color: COLORS.accentLight, fontSize: FONTS.xs, fontWeight: FONTS.extrabold, letterSpacing: 1 },
  title: { color: "#fff", fontSize: FONTS.xl, fontWeight: FONTS.extrabold, lineHeight: 26, marginBottom: SPACING.sm },
  desc: { color: "rgba(255,255,255,0.65)", fontSize: FONTS.md, lineHeight: 20, marginBottom: SPACING.md },
  footer: { flexDirection: "row", justifyContent: "space-between" },
  source: { color: COLORS.primaryLight, fontSize: FONTS.sm, fontWeight: FONTS.semibold },
  time: { color: "rgba(255,255,255,0.4)", fontSize: FONTS.sm },
});

export default function NewsScreen() {
  const demoMode = API_KEYS.newsApi === "YOUR_NEWS_API_KEY";

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState("Philippines");
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const fetchNews = useCallback(async (category = "Philippines", q = "") => {
    setLoading(true);
    setError(null);
    try {
      if (demoMode) {
        await new Promise((r) => setTimeout(r, 600));
        setArticles(MOCK_NEWS);
        return;
      }
      const url = q
        ? API_URLS.news(encodeURIComponent(q))
        : category === "Philippines"
          ? API_URLS.newsTop()
          : API_URLS.news(encodeURIComponent(category));

      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch news.");
      const data = await res.json();
      setArticles(data.articles?.filter((a) => a.title && a.title !== "[Removed]") || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [demoMode]);

  useEffect(() => {
    fetchNews("Philippines");
  }, [fetchNews]);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setSearchQuery("");
    fetchNews(cat);
  };

  const handleSearch = () => {
    if (searchQuery.trim()) fetchNews(activeCategory, searchQuery);
  };

  const handleArticlePress = (item) => {
    if (item.url && item.url !== "#") Linking.openURL(item.url).catch(() => {});
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchNews(activeCategory, searchQuery);
  };

  const featured = useMemo(() => articles[0], [articles]);
  const rest = useMemo(() => articles.slice(1), [articles]);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bgDark} />

      <LinearGradient colors={["#0A1628", "#1A3A6B"]} style={styles.header}>
        <Text style={styles.headerTitle}>📰 Balita</Text>
        <Text style={styles.headerSub}>Philippine News & Community Updates</Text>

        <View style={styles.searchRow}>
          <TextInput
            style={styles.input}
            placeholder="Search news…"
            placeholderTextColor="rgba(255,255,255,0.4)"
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
          />
          <TouchableOpacity style={styles.searchBtn} onPress={handleSearch}>
            <Text style={styles.searchBtnText}>🔍</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.pill, activeCategory === cat && styles.pillActive]}
              onPress={() => handleCategoryChange(cat)}
            >
              <Text style={[styles.pillText, activeCategory === cat && styles.pillTextActive]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </LinearGradient>

      {loading && !refreshing ? (
        <LoadingScreen message="Fetching latest news…" />
      ) : error ? (
        <ErrorCard message={error} onRetry={() => fetchNews(activeCategory)} />
      ) : articles.length === 0 ? (
        <EmptyState icon="📭" title="No articles found" subtitle="Try a different category or search term" />
      ) : (
        <>
          {demoMode && <DemoBanner />}
          <FlatList
            data={rest}
            keyExtractor={(_, i) => String(i)}
            renderItem={({ item }) => <NewsCard item={item} onPress={handleArticlePress} />}
            showsVerticalScrollIndicator={false}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />}
            ListHeaderComponent={
              featured ? (
                <View style={{ paddingTop: SPACING.md }}>
                  <FeaturedCard item={featured} onPress={handleArticlePress} />
                  <Text style={styles.sectionLabel}>LATEST STORIES</Text>
                </View>
              ) : null
            }
            ListFooterComponent={<Text style={styles.credit}>Powered by NewsAPI · Tap articles to open in browser</Text>}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  header: { padding: SPACING.xl, paddingTop: SPACING.xl, paddingBottom: SPACING.base },
  headerTitle: { color: "#fff", fontSize: 28, fontWeight: FONTS.extrabold },
  headerSub: { color: "rgba(255,255,255,0.55)", fontSize: FONTS.sm, marginBottom: SPACING.md },
  searchRow: { flexDirection: "row", gap: SPACING.sm, marginBottom: SPACING.md },
  input: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: RADIUS.round,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    color: "#fff",
    fontSize: FONTS.md,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
  },
  searchBtn: { backgroundColor: COLORS.accent, width: 46, height: 46, borderRadius: 23, justifyContent: "center", alignItems: "center" },
  searchBtnText: { fontSize: 20 },
  pill: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.round,
    backgroundColor: "rgba(255,255,255,0.1)",
    marginRight: SPACING.xs,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
  },
  pillActive: { backgroundColor: COLORS.accent },
  pillText: { color: "rgba(255,255,255,0.7)", fontSize: FONTS.sm, fontWeight: FONTS.medium },
  pillTextActive: { color: "#fff", fontWeight: FONTS.bold },
  sectionLabel: { color: COLORS.textLight, fontSize: FONTS.xs, fontWeight: FONTS.extrabold, letterSpacing: 2, paddingHorizontal: SPACING.base, paddingVertical: SPACING.sm },
  credit: { textAlign: "center", color: COLORS.textLight, fontSize: FONTS.xs, padding: SPACING.lg },
});

