import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Linking,
  ActivityIndicator,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS, FONTS, SPACING, RADIUS, SHADOW } from "../constants/theme";
import { SectionHeader } from "../components/UIComponents";

const ANNOUNCEMENTS = [
  {
    id: "1",
    type: "Enrollment",
    icon: "📋",
    title: "2nd Semester Enrollment Schedule",
    desc: "Enrollment for Second Semester AY 2025–2026 starts January 6. Check your assigned date at the registrar.",
    date: "Dec 20, 2025",
    urgent: true,
    color: COLORS.danger,
  },
  {
    id: "2",
    type: "Scholarship",
    icon: "🎓",
    title: "CHED-UniFAST Scholarships Open",
    desc: "Applications for TDP, StuFAP, and Free Higher Education grants are now open. Submit requirements to OSDS.",
    date: "Dec 15, 2025",
    urgent: true,
    color: COLORS.accent,
  },
  {
    id: "3",
    type: "Academic",
    icon: "📝",
    title: "Final Examination Schedule Released",
    desc: "The final exam schedule for 1st semester has been posted on the official DOrSU bulletin board and website.",
    date: "Dec 10, 2025",
    urgent: false,
    color: COLORS.primary,
  },
  {
    id: "4",
    type: "Campus",
    icon: "🏗️",
    title: "New Science Building Groundbreaking",
    desc: "DOrSU breaks ground on the new Science and Technology Complex funded by the CHED-HEDF grant.",
    date: "Dec 5, 2025",
    urgent: false,
    color: COLORS.success,
  },
  {
    id: "5",
    type: "Student Life",
    icon: "🏆",
    title: "COMELEC: SSC Elections Filing Period",
    desc: "Filing of Certificate of Candidacy for Student Supreme Council elections is open until December 22.",
    date: "Dec 3, 2025",
    urgent: false,
    color: "#7B2FF7",
  },
];

const EVENTS = [
  { id: "1", title: "Foundation Day", date: "Feb 14", icon: "🎂", desc: "DOrSU 47th Foundation Day Celebration" },
  { id: "2", title: "Research Congress", date: "Feb 21", icon: "🔬", desc: "Annual Research and Innovation Congress" },
  { id: "3", title: "Job Fair", date: "Mar 5", icon: "💼", desc: "Industry Partners Job Fair & Career Expo" },
  { id: "4", title: "Sports Fest", date: "Mar 12", icon: "⚽", desc: "Inter-College Sports Festival" },
  { id: "5", title: "Graduation", date: "Apr 25", icon: "🎓", desc: "Commencement Exercises 2026" },
  { id: "6", title: "Kalivungan", date: "May 1", icon: "🎉", desc: "Mati City Kalivungan Festival Celebration" },
];

const CONTACTS = [
  { label: "Registrar's Office", icon: "📋", info: "(087) 388-2042" },
  { label: "Student Affairs", icon: "👥", info: "osds@dorsu.edu.ph" },
  { label: "Scholarship Office", icon: "🎓", info: "(087) 388-2044" },
  { label: "Library", icon: "📚", info: "Mon–Sat 7AM–9PM" },
  { label: "Clinic / Infirmary", icon: "🏥", info: "24/7 Emergency" },
  { label: "Security Office", icon: "🔒", info: "(087) 388-2001" },
];

const CLASS_SCHEDULE = [
  { code: "CS 101", subject: "Intro to Computing", time: "7:30–9:00", room: "ICT 101", days: "MWF" },
  { code: "MATH 2", subject: "Algebra & Trigonometry", time: "9:00–10:30", room: "SCI 202", days: "TTh" },
  { code: "ENG 1", subject: "Communication 1", time: "10:30–12:00", room: "HUM 103", days: "MWF" },
  { code: "PE 1", subject: "Physical Education", time: "1:00–2:30", room: "Gym", days: "TTh" },
  { code: "NSTP 1", subject: "NSTP-CWTS 1", time: "3:00–4:30", room: "AVR", days: "Sat" },
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const AnnouncementCard = ({ item }) => (
  <View style={[acStyles.card, item.urgent && acStyles.urgent]}>
    {item.urgent && (
      <View style={acStyles.urgentBadge}>
        <Text style={acStyles.urgentText}>🔴 URGENT</Text>
      </View>
    )}
    <View style={acStyles.row}>
      <View style={[acStyles.iconBg, { backgroundColor: item.color + "20" }]}>
        <Text style={acStyles.icon}>{item.icon}</Text>
      </View>
      <View style={acStyles.content}>
        <View style={acStyles.topRow}>
          <Text style={[acStyles.type, { color: item.color }]}>{item.type}</Text>
          <Text style={acStyles.date}>{item.date}</Text>
        </View>
        <Text style={acStyles.title}>{item.title}</Text>
        <Text style={acStyles.desc}>{item.desc}</Text>
      </View>
    </View>
  </View>
);

const acStyles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    marginHorizontal: SPACING.base,
    marginBottom: SPACING.md,
    ...SHADOW.card,
  },
  urgent: { borderLeftWidth: 3, borderLeftColor: COLORS.danger },
  urgentBadge: { alignSelf: "flex-start", marginBottom: SPACING.xs },
  urgentText: { color: COLORS.danger, fontSize: FONTS.xs, fontWeight: FONTS.extrabold, letterSpacing: 1 },
  row: { flexDirection: "row", gap: SPACING.md },
  iconBg: { width: 48, height: 48, borderRadius: RADIUS.md, justifyContent: "center", alignItems: "center", flexShrink: 0 },
  icon: { fontSize: 22 },
  content: { flex: 1 },
  topRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 4 },
  type: { fontSize: FONTS.xs, fontWeight: FONTS.extrabold, letterSpacing: 0.5 },
  date: { color: COLORS.textLight, fontSize: FONTS.xs },
  title: { color: COLORS.textPrimary, fontSize: FONTS.base, fontWeight: FONTS.bold, marginBottom: 4 },
  desc: { color: COLORS.textSecondary, fontSize: FONTS.sm, lineHeight: 18 },
});

const DailyMotivation = () => {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchQuote = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("https://zenquotes.io/api/random");
      if (!response.ok) throw new Error("Could not fetch quote.");
      const data = await response.json();
      setQuote({ text: data[0].q, author: data[0].a });
    } catch (err) {
      setError(err.message);
      setQuote({
        text: "Education is the most powerful weapon which you can use to change the world.",
        author: "Nelson Mandela",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <View style={dmStyles.card}>
      <LinearGradient colors={["#4A1FA8", "#7B2FF7"]} style={dmStyles.gradient}>
        <Text style={dmStyles.sectionLabel}>✨ DAILY MOTIVATION</Text>
        <Text style={dmStyles.poweredBy}>Powered by ZenQuotes API</Text>

        {loading ? (
          <View style={dmStyles.loadingRow}>
            <ActivityIndicator size="small" color={COLORS.accentLight} />
            <Text style={dmStyles.loadingText}>Fetching your daily quote…</Text>
          </View>
        ) : (
          <>
            <Text style={dmStyles.quoteText}>"{quote?.text}"</Text>
            <Text style={dmStyles.author}>— {quote?.author}</Text>
          </>
        )}

        {error && <Text style={dmStyles.errorNote}>⚠️ API unavailable — showing fallback quote</Text>}

        <TouchableOpacity style={dmStyles.refreshBtn} onPress={fetchQuote} disabled={loading}>
          <Text style={dmStyles.refreshText}>{loading ? "Loading…" : "🔄 New Quote"}</Text>
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
};

const dmStyles = StyleSheet.create({
  card: {
    marginHorizontal: SPACING.base,
    marginBottom: SPACING.md,
    borderRadius: RADIUS.xl,
    overflow: "hidden",
    ...SHADOW.strong,
  },
  gradient: { padding: SPACING.xl },
  sectionLabel: { color: COLORS.accentLight, fontSize: FONTS.xs, fontWeight: FONTS.extrabold, letterSpacing: 2, marginBottom: 2 },
  poweredBy: { color: "rgba(255,255,255,0.4)", fontSize: FONTS.xs, marginBottom: SPACING.md, fontStyle: "italic" },
  loadingRow: { flexDirection: "row", alignItems: "center", gap: SPACING.sm, paddingVertical: SPACING.md },
  loadingText: { color: "rgba(255,255,255,0.6)", fontSize: FONTS.sm },
  quoteText: { color: "#fff", fontSize: FONTS.lg, fontStyle: "italic", lineHeight: 26, marginBottom: SPACING.md },
  author: { color: COLORS.accentLight, fontSize: FONTS.sm, fontWeight: FONTS.semibold, marginBottom: SPACING.lg },
  errorNote: { color: "rgba(255,200,100,0.8)", fontSize: FONTS.xs, marginBottom: SPACING.sm },
  refreshBtn: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.round,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  refreshText: { color: "#fff", fontSize: FONTS.sm, fontWeight: FONTS.semibold },
});

export default function CampusScreen() {
  const [activeTab, setActiveTab] = useState("Announcements");
  const [activeDay, setActiveDay] = useState("Mon");
  const tabs = ["Announcements", "Events", "Schedule", "Contacts"];

  const filteredSchedule = CLASS_SCHEDULE.filter((c) => {
    if (activeDay === "Mon" || activeDay === "Wed" || activeDay === "Fri") return c.days === "MWF";
    if (activeDay === "Tue" || activeDay === "Thu") return c.days === "TTh";
    if (activeDay === "Sat") return c.days === "Sat";
    return false;
  });

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />

      <LinearGradient colors={["#4A1FA8", "#7B2FF7"]} style={styles.header}>
        <View style={styles.logoRow}>
          <View style={styles.logoBadge}>
            <Text style={styles.logoEmoji}>🎓</Text>
          </View>
          <View>
            <Text style={styles.headerTitle}>DOrSU Campus</Text>
            <Text style={styles.headerSub}>Davao Oriental State University</Text>
          </View>
        </View>
        <Text style={styles.headerMotto}>"Excellence Through Service and Relevant Education"</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabRow}>
          {tabs.map((tab) => (
            <TouchableOpacity key={tab} style={[styles.tab, activeTab === tab && styles.tabActive]} onPress={() => setActiveTab(tab)}>
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false}>
        {activeTab === "Announcements" && (
          <View style={{ paddingTop: SPACING.md }}>
            <DailyMotivation />
            <SectionHeader title="📢 Announcements" subtitle={`${ANNOUNCEMENTS.filter((a) => a.urgent).length} urgent`} />
            {ANNOUNCEMENTS.map((item) => (
              <AnnouncementCard key={item.id} item={item} />
            ))}
          </View>
        )}

        {activeTab === "Events" && (
          <View style={{ paddingTop: SPACING.md }}>
            <SectionHeader title="📅 Upcoming Events" subtitle="Academic Calendar 2025–2026" />
            {EVENTS.map((ev) => (
              <View key={ev.id} style={evStyles.card}>
                <View style={evStyles.dateBadge}>
                  <Text style={evStyles.dateText}>{ev.date.split(" ")[1]}</Text>
                  <Text style={evStyles.monthText}>{ev.date.split(" ")[0]}</Text>
                </View>
                <Text style={evStyles.icon}>{ev.icon}</Text>
                <View style={evStyles.content}>
                  <Text style={evStyles.title}>{ev.title}</Text>
                  <Text style={evStyles.desc}>{ev.desc}</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {activeTab === "Schedule" && (
          <View style={{ paddingTop: SPACING.md }}>
            <SectionHeader title="📚 Class Schedule" subtitle="Sample — update with your subjects" />
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dayRow}>
              {DAYS.map((d) => (
                <TouchableOpacity key={d} style={[styles.dayPill, activeDay === d && styles.dayPillActive]} onPress={() => setActiveDay(d)}>
                  <Text style={[styles.dayText, activeDay === d && styles.dayTextActive]}>{d}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            {filteredSchedule.length === 0 ? (
              <View style={styles.noClass}>
                <Text style={styles.noClassIcon}>😴</Text>
                <Text style={styles.noClassText}>No classes on {activeDay}!</Text>
                <Text style={styles.noClassSub}>Take a rest or study ahead.</Text>
              </View>
            ) : (
              filteredSchedule.map((c, i) => (
                <View key={i} style={schStyles.card}>
                  <View style={schStyles.timeBlock}>
                    <Text style={schStyles.time}>{c.time.split("–")[0]}</Text>
                    <View style={schStyles.line} />
                    <Text style={schStyles.time}>{c.time.split("–")[1]}</Text>
                  </View>
                  <View style={schStyles.content}>
                    <Text style={schStyles.code}>{c.code}</Text>
                    <Text style={schStyles.subject}>{c.subject}</Text>
                    <Text style={schStyles.room}>📍 {c.room}</Text>
                  </View>
                  <View style={schStyles.daysBadge}>
                    <Text style={schStyles.daysText}>{c.days}</Text>
                  </View>
                </View>
              ))
            )}
          </View>
        )}

        {activeTab === "Contacts" && (
          <View style={{ paddingTop: SPACING.md }}>
            <SectionHeader title="📞 Campus Contacts" subtitle="Important DOrSU offices" />
            <View style={ctStyles.grid}>
              {CONTACTS.map((c, i) => (
                <View key={i} style={ctStyles.card}>
                  <Text style={ctStyles.icon}>{c.icon}</Text>
                  <Text style={ctStyles.label}>{c.label}</Text>
                  <Text style={ctStyles.info}>{c.info}</Text>
                </View>
              ))}
            </View>
            <TouchableOpacity style={styles.websiteBtn} onPress={() => Linking.openURL("https://dorsu.edu.ph")}>
              <LinearGradient colors={["#4A1FA8", "#7B2FF7"]} style={styles.websiteBtnInner}>
                <Text style={styles.websiteBtnText}>🌐 Visit DOrSU Official Website</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        )}

        <View style={{ height: SPACING.xxl }} />
      </ScrollView>
    </View>
  );
}

const evStyles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    marginHorizontal: SPACING.base,
    marginBottom: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    ...SHADOW.card,
  },
  dateBadge: { width: 44, height: 44, borderRadius: RADIUS.md, backgroundColor: COLORS.primary + "18", justifyContent: "center", alignItems: "center", flexShrink: 0 },
  dateText: { color: COLORS.primary, fontWeight: FONTS.extrabold, fontSize: FONTS.base },
  monthText: { color: COLORS.primaryLight, fontSize: FONTS.xs, fontWeight: FONTS.semibold },
  icon: { fontSize: 28 },
  content: { flex: 1 },
  title: { color: COLORS.textPrimary, fontWeight: FONTS.bold, fontSize: FONTS.base },
  desc: { color: COLORS.textSecondary, fontSize: FONTS.sm, marginTop: 2 },
});

const schStyles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    marginHorizontal: SPACING.base,
    marginBottom: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    ...SHADOW.card,
  },
  timeBlock: { alignItems: "center", width: 50 },
  time: { color: COLORS.primary, fontSize: FONTS.xs, fontWeight: FONTS.bold },
  line: { width: 1, height: 16, backgroundColor: COLORS.primary + "40", marginVertical: 2 },
  content: { flex: 1 },
  code: { color: COLORS.primary, fontSize: FONTS.xs, fontWeight: FONTS.extrabold, letterSpacing: 0.5 },
  subject: { color: COLORS.textPrimary, fontSize: FONTS.base, fontWeight: FONTS.bold },
  room: { color: COLORS.textLight, fontSize: FONTS.sm, marginTop: 2 },
  daysBadge: { backgroundColor: COLORS.primary + "18", paddingHorizontal: SPACING.sm, paddingVertical: 4, borderRadius: RADIUS.round },
  daysText: { color: COLORS.primary, fontSize: FONTS.xs, fontWeight: FONTS.bold },
});

const ctStyles = StyleSheet.create({
  grid: { flexDirection: "row", flexWrap: "wrap", marginHorizontal: SPACING.sm, gap: SPACING.sm },
  card: { width: "47%", backgroundColor: COLORS.bgCard, borderRadius: RADIUS.xl, padding: SPACING.lg, alignItems: "center", ...SHADOW.card },
  icon: { fontSize: 28, marginBottom: SPACING.xs },
  label: { color: COLORS.textPrimary, fontSize: FONTS.sm, fontWeight: FONTS.bold, textAlign: "center" },
  info: { color: COLORS.primary, fontSize: FONTS.sm, marginTop: 4, textAlign: "center" },
});

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  header: { padding: SPACING.xl, paddingTop: SPACING.xl, paddingBottom: SPACING.md },
  logoRow: { flexDirection: "row", gap: SPACING.md, alignItems: "center", marginBottom: SPACING.md },
  logoBadge: { width: 48, height: 48, borderRadius: 24, backgroundColor: "rgba(255,255,255,0.2)", justifyContent: "center", alignItems: "center" },
  logoEmoji: { fontSize: 24 },
  headerTitle: { color: "#fff", fontSize: FONTS.xl, fontWeight: FONTS.extrabold },
  headerSub: { color: "rgba(255,255,255,0.6)", fontSize: FONTS.xs },
  headerMotto: { color: "rgba(255,255,255,0.55)", fontSize: FONTS.xs, fontStyle: "italic", marginBottom: SPACING.md },
  tabRow: { flexDirection: "row" },
  tab: { paddingHorizontal: SPACING.md, paddingVertical: SPACING.xs, borderRadius: RADIUS.round, marginRight: SPACING.xs, backgroundColor: "rgba(255,255,255,0.1)" },
  tabActive: { backgroundColor: "rgba(255,255,255,0.25)" },
  tabText: { color: "rgba(255,255,255,0.65)", fontSize: FONTS.sm, fontWeight: FONTS.medium },
  tabTextActive: { color: "#fff", fontWeight: FONTS.bold },
  dayRow: { paddingHorizontal: SPACING.base, marginBottom: SPACING.md },
  dayPill: { paddingHorizontal: SPACING.md, paddingVertical: SPACING.xs, borderRadius: RADIUS.round, marginRight: SPACING.xs, backgroundColor: "#E8F4F4", borderWidth: 1, borderColor: COLORS.primary + "30" },
  dayPillActive: { backgroundColor: COLORS.primary },
  dayText: { color: COLORS.textSecondary, fontWeight: FONTS.semibold, fontSize: FONTS.sm },
  dayTextActive: { color: "#fff" },
  noClass: { alignItems: "center", padding: SPACING.section },
  noClassIcon: { fontSize: 48, marginBottom: SPACING.md },
  noClassText: { color: COLORS.textPrimary, fontSize: FONTS.xl, fontWeight: FONTS.bold },
  noClassSub: { color: COLORS.textLight, fontSize: FONTS.md, marginTop: SPACING.xs },
  websiteBtn: { margin: SPACING.base, borderRadius: RADIUS.xl, overflow: "hidden", ...SHADOW.card },
  websiteBtnInner: { padding: SPACING.lg, alignItems: "center" },
  websiteBtnText: { color: "#fff", fontWeight: FONTS.bold, fontSize: FONTS.base },
});

