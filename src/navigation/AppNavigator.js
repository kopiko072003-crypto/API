import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";

import HomeScreen from "../screens/HomeScreen";
import WeatherScreen from "../screens/WeatherScreen";
import RecipesScreen from "../screens/RecipesScreen";
import NewsScreen from "../screens/NewsScreen";
import CampusScreen from "../screens/CampusScreen";

import { COLORS, FONTS } from "../constants/theme";

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const TAB_ICONS = {
  Home: { active: "🏠", inactive: "🏡" },
  Weather: { active: "🌤️", inactive: "⛅" },
  Recipes: { active: "🍲", inactive: "🍽️" },
  News: { active: "📰", inactive: "📄" },
  Campus: { active: "🎓", inactive: "🏫" },
};

const TAB_COLORS = {
  Home: COLORS.primary,
  Weather: "#0A9B8E",
  Recipes: "#E8560A",
  News: "#1A3A6B",
  Campus: "#7B2FF7",
};

const TabIcon = ({ name, focused }) => (
  <View style={[tiStyles.wrapper, focused && { backgroundColor: TAB_COLORS[name] + "18" }]}>
    <Text style={tiStyles.emoji}>
      {focused ? TAB_ICONS[name].active : TAB_ICONS[name].inactive}
    </Text>
  </View>
);

const tiStyles = StyleSheet.create({
  wrapper: {
    width: 40,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  emoji: { fontSize: 20 },
});

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#fff",
          borderTopWidth: 0,
          elevation: 20,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.08,
          shadowRadius: 16,
          height: 70,
          paddingBottom: 10,
          paddingTop: 6,
        },
        tabBarActiveTintColor: TAB_COLORS[route.name] || COLORS.primary,
        tabBarInactiveTintColor: COLORS.textLight,
        tabBarLabelStyle: {
          fontSize: FONTS.xs,
          fontWeight: FONTS.semibold,
        },
        tabBarIcon: ({ focused }) => <TabIcon name={route.name} focused={focused} />,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarLabel: "Home" }} />
      <Tab.Screen name="Weather" component={WeatherScreen} options={{ tabBarLabel: "Weather" }} />
      <Tab.Screen name="Recipes" component={RecipesScreen} options={{ tabBarLabel: "Kain Na!" }} />
      <Tab.Screen name="News" component={NewsScreen} options={{ tabBarLabel: "Balita" }} />
      <Tab.Screen name="Campus" component={CampusScreen} options={{ tabBarLabel: "Campus" }} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

