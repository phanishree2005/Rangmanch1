import { Ionicons } from "@expo/vector-icons";
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { CinemaTheme } from "@/constants/Theme";
import { MOBILE_TALENT_DIRECTORY } from "@/lib/data";

export default function TalentScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>DIGILOCKER &amp; CINTAA VERIFIED PERFORMERS</Text>

      {MOBILE_TALENT_DIRECTORY.map((talent) => (
        <View key={talent.id} style={styles.card}>
          <View style={styles.topRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {talent.name
                  .split(" ")
                  .map((p) => p[0])
                  .join("")}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.nameRow}>
                <Text style={styles.name}>{talent.name}</Text>
                {talent.kycVerified && (
                  <Ionicons name="checkmark-circle" size={16} color={CinemaTheme.emerald} />
                )}
              </View>
              <Text style={styles.city}>{talent.city} • {talent.cintaaId}</Text>
            </View>
            <View style={styles.matchPill}>
              <Text style={styles.matchText}>{talent.matchScore}%</Text>
            </View>
          </View>

          <Text style={styles.specialty}>{talent.specialty}</Text>
          <Text style={styles.meta}>Languages: {talent.languages}</Text>
          <Text style={styles.meta}>Credits: {talent.experience}</Text>

          <TouchableOpacity
            style={styles.bookBtn}
            onPress={() =>
              Alert.alert(
                "Audition Invite Queued",
                `Direct callback request prepared for ${talent.name} (${talent.cintaaId}).`
              )
            }
          >
            <Ionicons name="calendar-outline" size={14} color={CinemaTheme.goldLight} />
            <Text style={styles.bookBtnText}>REQUEST AUDITION / CALLBACK</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: CinemaTheme.bg },
  content: { padding: 16, gap: 14, paddingBottom: 32 },
  heading: { color: CinemaTheme.gold, fontSize: 11, fontWeight: "800", letterSpacing: 1.1 },
  card: {
    backgroundColor: CinemaTheme.card,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: CinemaTheme.border,
    gap: 8,
  },
  topRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: CinemaTheme.goldMuted,
    borderWidth: 1,
    borderColor: CinemaTheme.goldBorder,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: CinemaTheme.goldLight, fontWeight: "800", fontSize: 15 },
  nameRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  name: { color: "#fff", fontSize: 16, fontWeight: "800" },
  city: { color: CinemaTheme.textSecondary, fontSize: 11.5, marginTop: 2 },
  matchPill: {
    backgroundColor: CinemaTheme.emeraldMuted,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  matchText: { color: CinemaTheme.emerald, fontSize: 12, fontWeight: "800" },
  specialty: { color: CinemaTheme.goldLight, fontSize: 13, fontWeight: "600", marginTop: 4 },
  meta: { color: CinemaTheme.textSecondary, fontSize: 12 },
  bookBtn: {
    marginTop: 6,
    borderWidth: 1,
    borderColor: CinemaTheme.goldBorder,
    backgroundColor: CinemaTheme.goldMuted,
    borderRadius: 10,
    height: 40,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  bookBtnText: { color: CinemaTheme.goldLight, fontSize: 11, fontWeight: "800" },
});
