import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { CinemaTheme } from "@/constants/Theme";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: CinemaTheme.surface,
          borderBottomColor: CinemaTheme.goldBorder,
          borderBottomWidth: 1,
        },
        headerTintColor: CinemaTheme.goldLight,
        headerTitleStyle: {
          fontWeight: "800",
          letterSpacing: 1,
          fontSize: 16,
        },
        tabBarStyle: {
          backgroundColor: CinemaTheme.surface,
          borderTopColor: CinemaTheme.goldBorder,
          borderTopWidth: 1,
          height: 64,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarActiveTintColor: CinemaTheme.gold,
        tabBarInactiveTintColor: CinemaTheme.textMuted,
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: "700",
          letterSpacing: 0.4,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "RANGMANCH",
          tabBarLabel: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="film-outline" size={size} color={String(color)} />
          ),
        }}
      />
      <Tabs.Screen
        name="castings"
        options={{
          title: "CASTING CALLS",
          tabBarLabel: "Castings",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="megaphone-outline" size={size} color={String(color)} />
          ),
        }}
      />
      <Tabs.Screen
        name="tools"
        options={{
          title: "STUDIO SUITE (108)",
          tabBarLabel: "108 Tools",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="sparkles-outline" size={size} color={String(color)} />
          ),
        }}
      />
      <Tabs.Screen
        name="talent"
        options={{
          title: "VERIFIED TALENT",
          tabBarLabel: "Talent",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="people-outline" size={size} color={String(color)} />
          ),
        }}
      />
      <Tabs.Screen
        name="vault"
        options={{
          title: "AUTH & KYC VAULT",
          tabBarLabel: "Vault",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="shield-checkmark-outline" size={size} color={String(color)} />
          ),
        }}
      />
      <Tabs.Screen
        name="two"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
