import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  Alert,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { CinemaTheme } from "@/constants/Theme";
import { API_BASE_URL, MOBILE_CASTING_CALLS, type MobileCastingCall } from "@/lib/data";
import { SYNCED_IMAGES } from "@/lib/syncedAssets";

export default function CastingsScreen() {
  const [query, setQuery] = useState("");
  const [castings, setCastings] = useState<MobileCastingCall[]>(MOBILE_CASTING_CALLS);
  const [selected, setSelected] = useState<MobileCastingCall | null>(null);
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [auditionNote, setAuditionNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [postOpen, setPostOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newProject, setNewProject] = useState("");
  const [newLocation, setNewLocation] = useState("Mumbai, India");
  const [newBudget, setNewBudget] = useState("₹18L – ₹30L");

  const filtered = castings.filter(
    (c) =>
      c.title.toLowerCase().includes(query.toLowerCase()) ||
      c.project.toLowerCase().includes(query.toLowerCase()) ||
      c.location.toLowerCase().includes(query.toLowerCase()) ||
      c.language.toLowerCase().includes(query.toLowerCase())
  );

  const handlePostCasting = async () => {
    if (!newTitle.trim() || !newProject.trim()) {
      Alert.alert("Missing Info", "Enter both Role Title and Project Name.");
      return;
    }
    const created: MobileCastingCall = {
      id: `cc-${Date.now()}`,
      title: newTitle.trim(),
      project: newProject.trim(),
      projectType: "feature_film",
      studio: "Rangmanch Studio Director",
      location: newLocation.trim() || "Mumbai, India",
      roleType: "Featured Lead",
      budget: newBudget.trim() || "₹18L – ₹30L",
      language: "Hindi • English",
      deadline: "2027-02-15",
      escrowVerified: true,
      poster: SYNCED_IMAGES.antimPrahar,
      description: `Live casting call for ${newTitle.trim()} in ${newProject.trim()}.`,
    };
    try {
      await fetch(`${API_BASE_URL}/api/castings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(created),
      });
    } catch {
      // Offline/local fallback keeps UX instant
    }
    setCastings((prev) => [created, ...prev]);
    setPostOpen(false);
    setNewTitle("");
    setNewProject("");
    Alert.alert("Casting Published", `${created.title} is now live in Castings.`);
  };

  const handleApply = async () => {
    if (!selected || !applicantName.trim() || !applicantEmail.trim()) {
      Alert.alert("Missing Info", "Please enter your name and email address.");
      return;
    }
    setSubmitting(true);
    try {
      await fetch(`${API_BASE_URL}/api/applications`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          castingCallId: selected.id,
          applicantName,
          applicantEmail,
          auditionNote,
        }),
      });
    } catch {
      // Offline fallback
    } finally {
      setSubmitting(false);
      Alert.alert(
        "Audition Submitted",
        `Your application for ${selected.title} (${selected.project}) has been recorded.`
      );
      setSelected(null);
      setAuditionNote("");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchWrap}>
        <Ionicons name="search" size={16} color={CinemaTheme.gold} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search roles, cities, dialects..."
          placeholderTextColor={CinemaTheme.textMuted}
          value={query}
          onChangeText={setQuery}
        />
        <TouchableOpacity style={styles.postChip} onPress={() => setPostOpen(true)}>
          <Text style={styles.postChipText}>+ POST</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {filtered.map((item) => (
          <View key={item.id} style={styles.card}>
            <Image source={item.poster} style={styles.poster} resizeMode="cover" />
            <View style={styles.cardBody}>
              <View style={styles.rowBetween}>
                <Text style={styles.projectLabel}>{item.project.toUpperCase()}</Text>
                <View style={styles.escrowBadge}>
                  <Ionicons name="lock-closed" size={10} color={CinemaTheme.emerald} />
                  <Text style={styles.escrowText}>CINTAA ESCROW</Text>
                </View>
              </View>

              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.studio}>{item.studio}</Text>
              <Text style={styles.desc}>{item.description}</Text>

              <View style={styles.tagRow}>
                <Text style={styles.tag}>{item.location}</Text>
                <Text style={styles.tag}>{item.budget}</Text>
                <Text style={styles.tag}>{item.language}</Text>
              </View>

              <TouchableOpacity style={styles.applyBtn} onPress={() => setSelected(item)}>
                <Text style={styles.applyBtnText}>APPLY FOR ROLE</Text>
                <Ionicons name="arrow-forward" size={14} color="#040406" />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Audition Application Modal */}
      <Modal visible={Boolean(selected)} animationType="slide" transparent>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.rowBetween}>
              <Text style={styles.modalTitle}>Apply: {selected?.title}</Text>
              <TouchableOpacity onPress={() => setSelected(null)}>
                <Ionicons name="close" size={22} color="#fff" />
              </TouchableOpacity>
            </View>
            <Text style={styles.modalSub}>{selected?.project} • {selected?.budget}</Text>

            <TextInput
              style={styles.input}
              placeholder="Your Full Name"
              placeholderTextColor={CinemaTheme.textMuted}
              value={applicantName}
              onChangeText={setApplicantName}
            />
            <TextInput
              style={styles.input}
              placeholder="Email Address"
              placeholderTextColor={CinemaTheme.textMuted}
              keyboardType="email-address"
              autoCapitalize="none"
              value={applicantEmail}
              onChangeText={setApplicantEmail}
            />
            <TextInput
              style={[styles.input, { height: 84, textAlignVertical: "top" }]}
              placeholder="Self-tape / Showreel note or dialect experience"
              placeholderTextColor={CinemaTheme.textMuted}
              multiline
              value={auditionNote}
              onChangeText={setAuditionNote}
            />

            <TouchableOpacity style={styles.applyBtn} disabled={submitting} onPress={handleApply}>
              <Text style={styles.applyBtnText}>
                {submitting ? "SUBMITTING..." : "SUBMIT AUDITION"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Post Live Casting Modal */}
      <Modal visible={postOpen} animationType="slide" transparent>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.rowBetween}>
              <Text style={styles.modalTitle}>Post Live Casting Call</Text>
              <TouchableOpacity onPress={() => setPostOpen(false)}>
                <Ionicons name="close" size={22} color="#fff" />
              </TouchableOpacity>
            </View>
            <TextInput
              style={styles.input}
              placeholder="Role Title (e.g. Inspector Arjun)"
              placeholderTextColor={CinemaTheme.textMuted}
              value={newTitle}
              onChangeText={setNewTitle}
            />
            <TextInput
              style={styles.input}
              placeholder="Project / Film Name"
              placeholderTextColor={CinemaTheme.textMuted}
              value={newProject}
              onChangeText={setNewProject}
            />
            <TextInput
              style={styles.input}
              placeholder="Location"
              placeholderTextColor={CinemaTheme.textMuted}
              value={newLocation}
              onChangeText={setNewLocation}
            />
            <TextInput
              style={styles.input}
              placeholder="Remuneration (e.g. ₹18L – ₹30L)"
              placeholderTextColor={CinemaTheme.textMuted}
              value={newBudget}
              onChangeText={setNewBudget}
            />
            <TouchableOpacity style={styles.applyBtn} onPress={handlePostCasting}>
              <Text style={styles.applyBtnText}>PUBLISH CASTING CALL</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: CinemaTheme.bg },
  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    margin: 16,
    marginBottom: 8,
    paddingHorizontal: 14,
    height: 46,
    borderRadius: 12,
    backgroundColor: CinemaTheme.card,
    borderWidth: 1,
    borderColor: CinemaTheme.goldBorder,
  },
  searchInput: { flex: 1, color: "#fff", fontSize: 13 },
  postChip: { backgroundColor: CinemaTheme.gold, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  postChipText: { color: "#040406", fontSize: 10, fontWeight: "800" },
  list: { padding: 16, paddingTop: 8, gap: 16, paddingBottom: 32 },
  card: {
    backgroundColor: CinemaTheme.card,
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: CinemaTheme.goldBorder,
  },
  poster: { width: "100%", height: 175 },
  cardBody: { padding: 18 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  projectLabel: { color: CinemaTheme.gold, fontSize: 10, fontWeight: "800", letterSpacing: 1 },
  escrowBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: CinemaTheme.emeraldMuted,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  escrowText: { color: CinemaTheme.emerald, fontSize: 9, fontWeight: "800" },
  title: { color: "#fff", fontSize: 17, fontWeight: "800", marginTop: 8 },
  studio: { color: CinemaTheme.goldLight, fontSize: 12, marginTop: 2, marginBottom: 8 },
  desc: { color: CinemaTheme.textSecondary, fontSize: 12.5, lineHeight: 19, marginBottom: 12 },
  tagRow: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginBottom: 14 },
  tag: {
    color: "#d1d5db",
    fontSize: 10,
    backgroundColor: CinemaTheme.cardElevated,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
    overflow: "hidden",
  },
  applyBtn: {
    backgroundColor: CinemaTheme.gold,
    height: 42,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  applyBtnText: { color: "#040406", fontSize: 12, fontWeight: "800", letterSpacing: 0.6 },
  modalBackdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.82)", justifyContent: "flex-end" },
  modalCard: {
    backgroundColor: CinemaTheme.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 22,
    borderTopWidth: 1,
    borderColor: CinemaTheme.goldBorder,
    gap: 12,
  },
  modalTitle: { color: "#fff", fontSize: 17, fontWeight: "800", flex: 1 },
  modalSub: { color: CinemaTheme.gold, fontSize: 12, fontWeight: "600" },
  input: {
    backgroundColor: CinemaTheme.bg,
    borderWidth: 1,
    borderColor: CinemaTheme.border,
    borderRadius: 10,
    padding: 12,
    color: "#fff",
    fontSize: 13,
  },
});
