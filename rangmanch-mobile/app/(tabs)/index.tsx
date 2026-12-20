import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { CinemaTheme } from "@/constants/Theme";
import { MOBILE_CASTING_CALLS, MOBILE_TALENT_DIRECTORY } from "@/lib/data";
import { SYNCED_IMAGES } from "@/lib/syncedAssets";

const CATEGORIES = [
  { id: "all", label: "All Productions" },
  { id: "feature_film", label: "Feature Films" },
  { id: "web_series", label: "OTT Series" },
  { id: "short_film", label: "Short Films" },
  { id: "commercial", label: "Commercials" },
  { id: "theatre", label: "Theatre" },
];

export default function HomeScreen() {
  const router = useRouter();
  const [selectedType, setSelectedType] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCastings = useMemo(() => {
    return MOBILE_CASTING_CALLS.filter((c) => {
      const typeOk = selectedType === "all" || c.projectType === selectedType;
      const q = searchQuery.toLowerCase().trim();
      const qOk =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.project.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q);
      return typeOk && qOk;
    });
  }, [selectedType, searchQuery]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* SECTION 1 — HERO WITH EXACT WEBSITE SOUNDSTAGE IMAGE */}
      <ImageBackground
        source={SYNCED_IMAGES.heroCinemaSet}
        style={styles.heroBg}
        imageStyle={{ borderRadius: 22, opacity: 0.28 }}
      >
        <View style={styles.heroOverlay}>
          <View style={styles.livePill}>
            <View style={styles.liveDot} />
            <Text style={styles.livePillText}>LIVE AUDITION GUILD • 140+ ACTIVE ROLES</Text>
          </View>

          <Text style={styles.heroTitle}>Where Verified Talent Meets Cinema</Text>
          <Text style={styles.heroSub}>
            India&apos;s verified casting, CINTAA escrow &amp; production operating system — zero audition fees, DRM-protected sides, and 108 Studio Tools.
          </Text>

          {/* Search Bar matching Website */}
          <View style={styles.searchBar}>
            <Ionicons name="search" size={16} color={CinemaTheme.gold} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search roles, films, cities..."
              placeholderTextColor={CinemaTheme.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          <View style={styles.heroActions}>
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={() => router.push("/(tabs)/castings")}
            >
              <Text style={styles.primaryBtnText}>EXPLORE CASTINGS</Text>
              <Ionicons name="arrow-forward" size={14} color="#040406" />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.secondaryBtn}
              onPress={() => router.push("/(tabs)/tools")}
            >
              <Text style={styles.secondaryBtnText}>108 STUDIO TOOLS</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>

      {/* Metrics Strip */}
      <View style={styles.metricsRow}>
        <View style={styles.metricBox}>
          <Text style={[styles.metricVal, { color: CinemaTheme.gold }]}>108</Text>
          <Text style={styles.metricLbl}>Studio Tools</Text>
        </View>
        <View style={styles.metricBox}>
          <Text style={[styles.metricVal, { color: CinemaTheme.emerald }]}>100%</Text>
          <Text style={styles.metricLbl}>Escrow Safe</Text>
        </View>
        <View style={styles.metricBox}>
          <Text style={[styles.metricVal, { color: CinemaTheme.blue }]}>₹0</Text>
          <Text style={styles.metricLbl}>Audition Fee</Text>
        </View>
      </View>

      {/* Category Filter Chips matching HomePageClient.tsx */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipRow}
      >
        {CATEGORIES.map((cat) => {
          const active = selectedType === cat.id;
          return (
            <TouchableOpacity
              key={cat.id}
              style={[styles.chip, active && styles.chipActive]}
              onPress={() => setSelectedType(cat.id)}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>
                {cat.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Featured Productions with Exact Posters */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>FEATURED PRODUCTIONS</Text>
        <TouchableOpacity onPress={() => router.push("/(tabs)/castings")}>
          <Text style={styles.seeAll}>VIEW ALL ➔</Text>
        </TouchableOpacity>
      </View>

      {filteredCastings.slice(0, 3).map((item) => (
        <TouchableOpacity
          key={item.id}
          style={styles.productionCard}
          onPress={() => router.push("/(tabs)/castings")}
        >
          <Image source={item.poster} style={styles.posterImg} resizeMode="cover" />
          <View style={styles.productionBody}>
            <View style={styles.castingTop}>
              <Text style={styles.castingProject}>{item.project.toUpperCase()}</Text>
              <View style={styles.escrowPill}>
                <Ionicons name="shield-checkmark" size={11} color={CinemaTheme.emerald} />
                <Text style={styles.escrowPillText}>ESCROW VERIFIED</Text>
              </View>
            </View>
            <Text style={styles.castingRole}>{item.title}</Text>
            <Text style={styles.castingMeta}>
              {item.location} • {item.budget} • {item.language}
            </Text>
          </View>
        </TouchableOpacity>
      ))}

      {/* Verified Talent Spotlight with Exact Portraits */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>VERIFIED TALENT SPOTLIGHT</Text>
        <TouchableOpacity onPress={() => router.push("/(tabs)/talent")}>
          <Text style={styles.seeAll}>ROSTER ➔</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.talentRow}
      >
        {MOBILE_TALENT_DIRECTORY.map((t) => (
          <TouchableOpacity
            key={t.id}
            style={styles.talentTile}
            onPress={() => router.push("/(tabs)/talent")}
          >
            <Image source={t.photo} style={styles.talentTileImg} resizeMode="cover" />
            <Text style={styles.talentTileName} numberOfLines={1}>{t.name}</Text>
            <Text style={styles.talentTileCity} numberOfLines={1}>{t.city.split(",")[0]}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: CinemaTheme.bg },
  content: { padding: 16, paddingBottom: 36, gap: 16 },
  heroBg: {
    borderRadius: 22,
    overflow: "hidden",
    backgroundColor: "#08080e",
    borderWidth: 1,
    borderColor: CinemaTheme.goldBorder,
  },
  heroOverlay: {
    padding: 20,
    backgroundColor: "rgba(4,4,6,0.72)",
  },
  livePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.06)",
    borderWidth: 1,
    borderColor: CinemaTheme.goldBorder,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    marginBottom: 14,
  },
  liveDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#e50914" },
  livePillText: { color: CinemaTheme.gold, fontSize: 9.5, fontWeight: "800", letterSpacing: 1 },
  heroTitle: { color: "#ffffff", fontSize: 25, fontWeight: "800", lineHeight: 31, marginBottom: 8 },
  heroSub: { color: "#cbd5e1", fontSize: 13, lineHeight: 19, marginBottom: 14 },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "rgba(4,4,6,0.85)",
    borderWidth: 1,
    borderColor: CinemaTheme.goldBorder,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
    marginBottom: 14,
  },
  searchInput: { flex: 1, color: "#fff", fontSize: 13 },
  heroActions: { flexDirection: "row", gap: 10, flexWrap: "wrap" },
  primaryBtn: {
    backgroundColor: CinemaTheme.gold,
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  primaryBtnText: { color: "#040406", fontSize: 11, fontWeight: "800", letterSpacing: 0.6 },
  secondaryBtn: {
    borderWidth: 1,
    borderColor: CinemaTheme.goldBorder,
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.05)",
  },
  secondaryBtnText: { color: CinemaTheme.goldLight, fontSize: 11, fontWeight: "700" },
  metricsRow: { flexDirection: "row", gap: 10 },
  metricBox: {
    flex: 1,
    backgroundColor: CinemaTheme.card,
    borderRadius: 14,
    padding: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: CinemaTheme.border,
  },
  metricVal: { fontSize: 20, fontWeight: "800" },
  metricLbl: { color: CinemaTheme.textMuted, fontSize: 10, marginTop: 2, fontWeight: "600" },
  chipRow: { gap: 8, paddingVertical: 2 },
  chip: {
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: CinemaTheme.card,
    borderWidth: 1,
    borderColor: CinemaTheme.border,
  },
  chipActive: { backgroundColor: CinemaTheme.goldMuted, borderColor: CinemaTheme.gold },
  chipText: { color: CinemaTheme.textSecondary, fontSize: 11, fontWeight: "700" },
  chipTextActive: { color: CinemaTheme.goldLight },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  sectionTitle: { color: CinemaTheme.gold, fontSize: 11, fontWeight: "800", letterSpacing: 1.2 },
  seeAll: { color: CinemaTheme.emerald, fontSize: 11, fontWeight: "700" },
  productionCard: {
    backgroundColor: CinemaTheme.card,
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: CinemaTheme.goldBorder,
  },
  posterImg: { width: "100%", height: 156 },
  productionBody: { padding: 15 },
  castingTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 6 },
  castingProject: { color: CinemaTheme.gold, fontSize: 10, fontWeight: "800", letterSpacing: 1 },
  escrowPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: CinemaTheme.emeraldMuted,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  escrowPillText: { color: CinemaTheme.emerald, fontSize: 9, fontWeight: "800" },
  castingRole: { color: "#fff", fontSize: 16, fontWeight: "700", marginBottom: 4 },
  castingMeta: { color: CinemaTheme.textSecondary, fontSize: 12 },
  talentRow: { gap: 12 },
  talentTile: {
    width: 126,
    backgroundColor: CinemaTheme.card,
    borderRadius: 16,
    padding: 10,
    borderWidth: 1,
    borderColor: CinemaTheme.border,
    alignItems: "center",
  },
  talentTileImg: { width: 96, height: 108, borderRadius: 12, marginBottom: 8 },
  talentTileName: { color: "#fff", fontSize: 13, fontWeight: "700" },
  talentTileCity: { color: CinemaTheme.gold, fontSize: 11, marginTop: 2 },
});
