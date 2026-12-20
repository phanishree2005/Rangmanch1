import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { CinemaTheme } from "@/constants/Theme";
import { MOBILE_CASTING_CALLS } from "@/lib/data";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Hero Banner */}
      <View style={styles.heroCard}>
        <View style={styles.badge}>
          <Ionicons name="sparkles" size={12} color={CinemaTheme.gold} />
          <Text style={styles.badgeText}>INDIA'S CINEMA OPERATING SYSTEM</Text>
        </View>
        <Text style={styles.heroTitle}>Where Verified Talent Meets Cinema</Text>
        <Text style={styles.heroSub}>
          CINTAA Escrow-backed casting calls, Aadhaar OKYC verification, DRM-watermarked script sides, and 108 AI Studio Tools.
        </Text>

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

      {/* Live Metrics Strip */}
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

      {/* Quick Launch Modules */}
      <Text style={styles.sectionTitle}>QUICK STUDIO ACCESS</Text>
      <View style={styles.quickGrid}>
        <TouchableOpacity
          style={styles.quickCard}
          onPress={() => router.push("/(tabs)/vault")}
        >
          <Ionicons name="mail-outline" size={22} color={CinemaTheme.emerald} />
          <Text style={styles.quickTitle}>Live Email OTP</Text>
          <Text style={styles.quickDesc}>Supabase Passwordless Sign-In</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.quickCard}
          onPress={() => router.push("/(tabs)/vault")}
        >
          <Ionicons name="finger-print-outline" size={22} color={CinemaTheme.gold} />
          <Text style={styles.quickTitle}>Aadhaar & PAN KYC</Text>
          <Text style={styles.quickDesc}>Cashfree OKYC + Sec 194J</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.quickCard}
          onPress={() => router.push("/(tabs)/tools")}
        >
          <Ionicons name="flash-outline" size={22} color={CinemaTheme.blue} />
          <Text style={styles.quickTitle}>Gemini 2.5 AI</Text>
          <Text style={styles.quickDesc}>Script Punch-Up & CBFC Scan</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.quickCard}
          onPress={() => router.push("/(tabs)/talent")}
        >
          <Ionicons name="ribbon-outline" size={22} color={CinemaTheme.rose} />
          <Text style={styles.quickTitle}>CINTAA Roster</Text>
          <Text style={styles.quickDesc}>Verified Indian Performers</Text>
        </TouchableOpacity>
      </View>

      {/* Featured Casting Calls Preview */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>FEATURED ESCROW CASTINGS</Text>
        <TouchableOpacity onPress={() => router.push("/(tabs)/castings")}>
          <Text style={styles.seeAll}>VIEW ALL ➔</Text>
        </TouchableOpacity>
      </View>

      {MOBILE_CASTING_CALLS.slice(0, 2).map((item) => (
        <TouchableOpacity
          key={item.id}
          style={styles.castingPreview}
          onPress={() => router.push("/(tabs)/castings")}
        >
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
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: CinemaTheme.bg },
  content: { padding: 18, paddingBottom: 36, gap: 16 },
  heroCard: {
    backgroundColor: CinemaTheme.card,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: CinemaTheme.goldBorder,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    alignSelf: "flex-start",
    backgroundColor: CinemaTheme.goldMuted,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 12,
  },
  badgeText: {
    color: CinemaTheme.gold,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },
  heroTitle: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "800",
    lineHeight: 30,
    marginBottom: 8,
  },
  heroSub: {
    color: CinemaTheme.textSecondary,
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 18,
  },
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
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  sectionTitle: {
    color: CinemaTheme.gold,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.2,
  },
  seeAll: { color: CinemaTheme.emerald, fontSize: 11, fontWeight: "700" },
  quickGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  quickCard: {
    width: "48.5%",
    backgroundColor: CinemaTheme.cardElevated,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: CinemaTheme.border,
    gap: 6,
  },
  quickTitle: { color: "#fff", fontSize: 14, fontWeight: "700", marginTop: 4 },
  quickDesc: { color: CinemaTheme.textSecondary, fontSize: 11, lineHeight: 16 },
  castingPreview: {
    backgroundColor: CinemaTheme.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: CinemaTheme.goldBorder,
  },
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
});
