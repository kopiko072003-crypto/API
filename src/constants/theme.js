// MatiPulse Theme — DOrSU / Mati City Community App
export const COLORS = {
  primary: "#0A6E6E",
  primaryLight: "#0F9B8E",
  primaryDark: "#064E4E",
  accent: "#F4A828",
  accentLight: "#FFD166",
  danger: "#EF5B5B",
  success: "#4CAF7D",
  bg: "#F0F6F6",
  bgDark: "#0A1628",
  bgCard: "#FFFFFF",
  bgCardDark: "#112240",
  textPrimary: "#0A1628",
  textSecondary: "#4A6070",
  textLight: "#8FA6B2",
  textWhite: "#FFFFFF",
  gradientPrimary: ["#0A6E6E", "#0F9B8E"],
  gradientHero: ["#0A1628", "#064E4E"],
  gradientSunrise: ["#F4A828", "#EF5B5B"],
  gradientCard: ["#0F9B8E", "#0A6E6E"]
};

export const FONTS = {
  xs: 10,
  sm: 12,
  md: 14,
  base: 16,
  lg: 18,
  xl: 22,
  xxl: 28,
  hero: 36,
  regular: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
  extrabold: "800"
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  section: 40
};

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  round: 999
};

export const SHADOW = {
  card: {
    shadowColor: "#0A6E6E",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6
  },
  strong: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 10
  }
};

export const API_KEYS = {
  openWeather: "YOUR_OPENWEATHER_API_KEY",
  newsApi: "YOUR_NEWS_API_KEY"
};

export const API_URLS = {
  weather: (city) =>
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEYS.openWeather}&units=metric`,
  weatherForecast: (city) =>
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEYS.openWeather}&units=metric&cnt=5`,
  mealSearch: (query) =>
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`,
  mealCategories: () =>
    `https://www.themealdb.com/api/json/v1/1/categories.php`,
  mealByCategory: (category) =>
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`,
  mealDetail: (id) =>
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`,
  mealRandom: () =>
    `https://www.themealdb.com/api/json/v1/1/random.php`,
  news: (query) =>
    `https://newsapi.org/v2/everything?q=${query}&language=en&sortBy=publishedAt&pageSize=15&apiKey=${API_KEYS.newsApi}`,
  newsTop: () =>
    `https://newsapi.org/v2/top-headlines?country=ph&pageSize=15&apiKey=${API_KEYS.newsApi}`
};

export const APP_INFO = {
  name: "api-quest",
  tagline: "Your Mati City & DOrSU Community Hub",
  city: "Mati City",
  university: "Davao Oriental State University",
  weatherCity: "Mati,PH"
};

