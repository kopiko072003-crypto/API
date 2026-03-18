import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  ScrollView,
  Modal,
  StatusBar,
} from "react-native";
import { COLORS, FONTS, SPACING, RADIUS, SHADOW, API_URLS } from "../constants/theme";
import { LoadingScreen, ErrorCard, EmptyState } from "../components/UIComponents";
import { LinearGradient } from "expo-linear-gradient";

const FEATURED_SEARCHES = [
  { label: "Adobo", emoji: "🍗", query: "adobo" },
  { label: "Sinigang", emoji: "🍲", query: "sinigang" },
  { label: "Lechon", emoji: "🐷", query: "lechon" },
  { label: "Kare-Kare", emoji: "🥜", query: "kare kare" },
  { label: "Chicken", emoji: "🍗", query: "chicken" },
  { label: "Seafood", emoji: "🦐", query: "prawn" },
  { label: "Rice", emoji: "🍚", query: "rice" },
  { label: "Soup", emoji: "🥣", query: "soup" },
];

const RecipeCard = ({ item, onPress }) => (
  <TouchableOpacity style={rcStyles.card} onPress={() => onPress(item)} activeOpacity={0.88}>
    <Image source={{ uri: item.strMealThumb }} style={rcStyles.img} resizeMode="cover" />
    <LinearGradient colors={["transparent", "rgba(10,22,40,0.85)"]} style={rcStyles.overlay}>
      <View style={rcStyles.tags}>
        {item.strCategory && (
          <View style={rcStyles.tag}>
            <Text style={rcStyles.tagText}>{item.strCategory}</Text>
          </View>
        )}
        {item.strArea && (
          <View style={[rcStyles.tag, { backgroundColor: COLORS.accent + "CC" }]}>
            <Text style={rcStyles.tagText}>{item.strArea}</Text>
          </View>
        )}
      </View>
      <Text style={rcStyles.name} numberOfLines={2}>
        {item.strMeal}
      </Text>
    </LinearGradient>
  </TouchableOpacity>
);

const rcStyles = StyleSheet.create({
  card: {
    flex: 1,
    margin: SPACING.xs,
    borderRadius: RADIUS.xl,
    overflow: "hidden",
    height: 200,
    ...SHADOW.card,
  },
  img: { width: "100%", height: "100%" },
  overlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: SPACING.md,
    paddingTop: SPACING.xxl,
    justifyContent: "flex-end",
  },
  tags: { flexDirection: "row", gap: SPACING.xs, marginBottom: SPACING.xs, flexWrap: "wrap" },
  tag: {
    backgroundColor: COLORS.primary + "CC",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: RADIUS.round,
  },
  tagText: { color: "#fff", fontSize: FONTS.xs, fontWeight: FONTS.bold },
  name: { color: "#fff", fontSize: FONTS.md, fontWeight: FONTS.bold, lineHeight: 18 },
});

const getIngredients = (meal) => {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const meas = meal[`strMeasure${i}`];
    if (ing && ing.trim()) ingredients.push(`${meas ? meas.trim() + " " : ""}${ing.trim()}`);
  }
  return ingredients;
};

const RecipeModal = ({ meal, visible, onClose }) => {
  if (!meal) return null;
  const ingredients = getIngredients(meal);
  const steps = meal.strInstructions ? meal.strInstructions.split(/\r\n|\n/).filter((s) => s.trim().length > 10) : [];

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={mdStyles.root}>
        <StatusBar barStyle="light-content" />
        <Image source={{ uri: meal.strMealThumb }} style={mdStyles.hero} resizeMode="cover" />
        <LinearGradient colors={["transparent", "#0A1628"]} style={mdStyles.heroOverlay} />

        <TouchableOpacity style={mdStyles.closeBtn} onPress={onClose}>
          <Text style={mdStyles.closeTxt}>✕</Text>
        </TouchableOpacity>

        <ScrollView style={mdStyles.content} showsVerticalScrollIndicator={false}>
          <View style={mdStyles.header}>
            <Text style={mdStyles.title}>{meal.strMeal}</Text>
            <View style={mdStyles.metaRow}>
              {meal.strCategory && (
                <View style={mdStyles.metaTag}>
                  <Text style={mdStyles.metaText}>🍽️ {meal.strCategory}</Text>
                </View>
              )}
              {meal.strArea && (
                <View style={[mdStyles.metaTag, { backgroundColor: COLORS.accent + "25" }]}>
                  <Text style={[mdStyles.metaText, { color: COLORS.accent }]}>🌍 {meal.strArea}</Text>
                </View>
              )}
            </View>
          </View>

          <View style={mdStyles.section}>
            <Text style={mdStyles.secTitle}>🧺 Ingredients</Text>
            <View style={mdStyles.ingGrid}>
              {ingredients.map((ing, i) => (
                <View key={i} style={mdStyles.ingItem}>
                  <Text style={mdStyles.ingBullet}>•</Text>
                  <Text style={mdStyles.ingText}>{ing}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={mdStyles.section}>
            <Text style={mdStyles.secTitle}>👨‍🍳 How to Cook</Text>
            {steps.map((step, i) => (
              <View key={i} style={mdStyles.stepRow}>
                <View style={mdStyles.stepNum}>
                  <Text style={mdStyles.stepNumText}>{i + 1}</Text>
                </View>
                <Text style={mdStyles.stepText}>{step.trim()}</Text>
              </View>
            ))}
          </View>

          <View style={{ height: SPACING.xxl }} />
        </ScrollView>
      </View>
    </Modal>
  );
};

const mdStyles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bgDark },
  hero: { width: "100%", height: 300 },
  heroOverlay: { position: "absolute", top: 0, left: 0, right: 0, height: 300 },
  closeBtn: {
    position: "absolute",
    top: 44,
    right: SPACING.base,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  closeTxt: { color: "#fff", fontSize: FONTS.lg, fontWeight: FONTS.bold },
  content: {
    flex: 1,
    backgroundColor: COLORS.bg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -24,
  },
  header: { padding: SPACING.xl, paddingBottom: 0 },
  title: { color: COLORS.textPrimary, fontSize: 26, fontWeight: FONTS.extrabold, lineHeight: 32, marginBottom: SPACING.md },
  metaRow: { flexDirection: "row", gap: SPACING.sm, flexWrap: "wrap" },
  metaTag: { backgroundColor: COLORS.primary + "18", paddingHorizontal: SPACING.md, paddingVertical: 6, borderRadius: RADIUS.round },
  metaText: { color: COLORS.primary, fontSize: FONTS.sm, fontWeight: FONTS.semibold },
  section: { padding: SPACING.xl, paddingTop: SPACING.lg },
  secTitle: { color: COLORS.textPrimary, fontSize: FONTS.xl, fontWeight: FONTS.extrabold, marginBottom: SPACING.md },
  ingGrid: {},
  ingItem: { flexDirection: "row", alignItems: "flex-start", marginBottom: SPACING.xs },
  ingBullet: { color: COLORS.primary, fontWeight: FONTS.bold, marginRight: SPACING.xs, marginTop: 2 },
  ingText: { flex: 1, color: COLORS.textSecondary, fontSize: FONTS.md, lineHeight: 20 },
  stepRow: { flexDirection: "row", marginBottom: SPACING.md, alignItems: "flex-start" },
  stepNum: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.md,
    marginTop: 2,
    flexShrink: 0,
  },
  stepNumText: { color: "#fff", fontSize: FONTS.xs, fontWeight: FONTS.extrabold },
  stepText: { flex: 1, color: COLORS.textSecondary, fontSize: FONTS.md, lineHeight: 22 },
});

export default function RecipesScreen() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [lastQuery, setLastQuery] = useState("");

  const fetchMeals = useCallback(async (searchQuery) => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    setError(null);
    setLastQuery(searchQuery);
    try {
      const res = await fetch(API_URLS.mealSearch(encodeURIComponent(searchQuery)));
      const data = await res.json();
      setMeals(data.meals || []);
    } catch {
      setError("Failed to fetch recipes. Please check your connection.");
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchDetail = async (meal) => {
    try {
      const res = await fetch(API_URLS.mealDetail(meal.idMeal));
      const data = await res.json();
      if (data.meals && data.meals[0]) {
        setSelectedMeal(data.meals[0]);
        setModalVisible(true);
        return;
      }
    } catch {
      // ignore
    }
    setSelectedMeal(meal);
    setModalVisible(true);
  };

  const fetchRandom = async () => {
    setLoading(true);
    setError(null);
    setLastQuery("Random Recipe");
    try {
      const res = await fetch(API_URLS.mealRandom());
      const data = await res.json();
      setMeals(data.meals || []);
    } catch {
      setError("Failed to fetch a random recipe.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMeals("chicken");
  }, [fetchMeals]);

  const renderPair = ({ item }) => (
    <View style={{ flexDirection: "row", paddingHorizontal: SPACING.sm }}>
      <RecipeCard item={item[0]} onPress={fetchDetail} />
      {item[1] ? <RecipeCard item={item[1]} onPress={fetchDetail} /> : <View style={{ flex: 1, margin: SPACING.xs }} />}
    </View>
  );

  const pairedMeals = [];
  for (let i = 0; i < meals.length; i += 2) pairedMeals.push([meals[i], meals[i + 1]]);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.bg} />

      <LinearGradient colors={["#0A1628", "#0A6E6E"]} style={styles.header}>
        <Text style={styles.headerTitle}>🍲 Kain Na!</Text>
        <Text style={styles.headerSub}>Filipino & Global Recipe Finder</Text>

        <View style={styles.searchRow}>
          <TextInput
            style={styles.input}
            placeholder="Search recipes…"
            placeholderTextColor="rgba(255,255,255,0.5)"
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={() => fetchMeals(query)}
            returnKeyType="search"
          />
          <TouchableOpacity style={styles.searchBtn} onPress={() => fetchMeals(query)}>
            <Text style={styles.searchBtnText}>🔍</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chips}>
          {FEATURED_SEARCHES.map((f) => (
            <TouchableOpacity
              key={f.query}
              style={styles.chip}
              onPress={() => {
                setQuery(f.label);
                fetchMeals(f.query);
              }}
            >
              <Text style={styles.chipText}>
                {f.emoji} {f.label}
              </Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity style={[styles.chip, { backgroundColor: COLORS.accent + "88" }]} onPress={fetchRandom}>
            <Text style={styles.chipText}>🎲 Surprise Me!</Text>
          </TouchableOpacity>
        </ScrollView>
      </LinearGradient>

      {loading ? (
        <LoadingScreen message="Finding delicious recipes…" />
      ) : error ? (
        <ErrorCard message={error} onRetry={() => fetchMeals(lastQuery)} />
      ) : meals.length === 0 ? (
        <EmptyState icon="🍽️" title="No recipes found" subtitle={`Try searching for "adobo", "chicken", or "soup"`} />
      ) : (
        <FlatList
          data={pairedMeals}
          keyExtractor={(_, i) => String(i)}
          renderItem={renderPair}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.resultsHeader}>
              <Text style={styles.resultsCount}>
                {meals.length} recipes found for "{lastQuery}"
              </Text>
            </View>
          }
          ListFooterComponent={<View style={{ height: SPACING.xl }} />}
          contentContainerStyle={{ paddingTop: SPACING.sm }}
        />
      )}

      <RecipeModal
        meal={selectedMeal}
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          setSelectedMeal(null);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  header: { padding: SPACING.xl, paddingTop: SPACING.xl + 4, paddingBottom: SPACING.xl },
  headerTitle: { color: "#fff", fontSize: 28, fontWeight: FONTS.extrabold },
  headerSub: { color: "rgba(255,255,255,0.6)", fontSize: FONTS.sm, marginBottom: SPACING.lg },
  searchRow: { flexDirection: "row", gap: SPACING.sm, marginBottom: SPACING.md },
  input: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: RADIUS.round,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md - 2,
    color: "#fff",
    fontSize: FONTS.md,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  searchBtn: {
    backgroundColor: COLORS.accent,
    width: 46,
    height: 46,
    borderRadius: 23,
    justifyContent: "center",
    alignItems: "center",
  },
  searchBtnText: { fontSize: 20 },
  chips: { marginHorizontal: -SPACING.xs },
  chip: {
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.round,
    marginRight: SPACING.xs,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
  },
  chipText: { color: "#fff", fontSize: FONTS.sm, fontWeight: FONTS.semibold },
  resultsHeader: { paddingHorizontal: SPACING.base, paddingVertical: SPACING.md },
  resultsCount: { color: COLORS.textLight, fontSize: FONTS.sm },
});

