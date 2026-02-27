import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Platform,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useProfile } from "@/context/ProfileContext";
import { CalendarDay } from "@/lib/content-engine";
import { apiRequest } from "@/lib/query-client";
import HamburgerButton from "@/components/HamburgerHeader";
import Colors from "@/constants/colors";

const C = Colors.LUMORA;

const CAT_COLORS: Record<string, string> = {
  autoridade: C.purple,
  conexao: C.teal,
  venda: C.coral,
  prova: C.gold,
};

const CAT_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  autoridade: "school",
  conexao: "heart",
  venda: "cart",
  prova: "checkmark-done-circle",
};

const CAT_LABELS: Record<string, string> = {
  autoridade: "Autoridade",
  conexao: "Conexão",
  venda: "Venda",
  prova: "Prova Social",
};

const TIPO_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  Reel: "videocam",
  Carrossel: "albums",
  Story: "phone-portrait",
  Legenda: "text",
};

function CalendarItem({ item, index }: { item: CalendarDay; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const color = CAT_COLORS[item.categoria];
  const catIcon = CAT_ICONS[item.categoria];
  const tipoIcon = TIPO_ICONS[item.tipo] || ("document" as const);

  return (
    <Animated.View entering={FadeInDown.duration(250).delay(Math.min(index * 30, 600))}>
      <Pressable
        style={styles.calItem}
        onPress={() => {
          if (Platform.OS !== "web") Haptics.selectionAsync();
          setExpanded(!expanded);
        }}
      >
        <View style={styles.calItemHeader}>
          <View style={[styles.dayBadge, { backgroundColor: color + "22" }]}>
            <Text style={[styles.dayText, { color }]}>D{item.dia}</Text>
          </View>
          <View style={styles.calItemInfo}>
            <View style={styles.calItemRow}>
              <View style={[styles.catBadge, { backgroundColor: color + "22" }]}>
                <Ionicons name={catIcon} size={12} color={color} />
                <Text style={[styles.catText, { color }]}>{CAT_LABELS[item.categoria]}</Text>
              </View>
              <View style={styles.tipoBadge}>
                <Ionicons name={tipoIcon} size={12} color={C.muted} />
                <Text style={styles.tipoText}>{item.tipo}</Text>
              </View>
            </View>
            <Text style={styles.calTema} numberOfLines={expanded ? undefined : 1}>
              {item.tema}
            </Text>
          </View>
          <Ionicons
            name={expanded ? "chevron-up" : "chevron-down"}
            size={18}
            color={C.muted}
          />
        </View>
        {expanded && (
          <View style={styles.calItemBody}>
            <View style={[styles.calDivider, { backgroundColor: color + "33" }]} />
            <View style={styles.calDetail}>
              <Text style={styles.calDetailLabel}>Gancho:</Text>
              <Text style={styles.calDetailValue}>{item.gancho}</Text>
            </View>
            <View style={styles.calDetail}>
              <Text style={styles.calDetailLabel}>Resumo:</Text>
              <Text style={styles.calDetailValue}>{item.resumo}</Text>
            </View>
            <View style={styles.calMetaRow}>
              <View style={[styles.calMetaBadge, { backgroundColor: C.purple + "18" }]}>
                <Ionicons name="git-branch" size={10} color={C.purple} />
                <Text style={[styles.calMetaText, { color: C.purple }]}>{item.framework}</Text>
              </View>
              <View style={[styles.calMetaBadge, { backgroundColor: C.teal + "18" }]}>
                <Ionicons name="flag" size={10} color={C.teal} />
                <Text style={[styles.calMetaText, { color: C.teal }]}>{item.objetivo}</Text>
              </View>
            </View>
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

export default function CalendarScreen() {
  const insets = useSafeAreaInsets();
  const { profile } = useProfile();
  const [calendar, setCalendar] = useState<CalendarDay[]>([]);
  const [loading, setLoading] = useState(false);
  const [filterCat, setFilterCat] = useState<string | null>(null);

  if (!profile) return null;

  const handleGenerate = async () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setLoading(true);
    setFilterCat(null);
    try {
      const res = await apiRequest("POST", "/api/ai/calendar", profile);
      const data = await res.json();
      setCalendar(data);
    } catch (err) {
      console.error("AI Calendar error:", err);
    } finally {
      setLoading(false);
    }
  };

  const filtered = filterCat ? calendar.filter((d) => d.categoria === filterCat) : calendar;

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: (Platform.OS === "web" ? 67 : insets.top) + 16, paddingBottom: 120 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <HamburgerButton />
          <View style={{ flex: 1 }}>
            <Text style={styles.screenTitle}>Calendário 30 dias</Text>
          </View>
        </View>
        <Text style={styles.screenSubtitle}>
          Plano de conteúdo completo com categorias e formatos variados
        </Text>

        <Pressable
          onPress={handleGenerate}
          disabled={loading}
          style={({ pressed }) => [pressed && { opacity: 0.9 }]}
          testID="generate-calendar"
        >
          <LinearGradient
            colors={C.gradient.gold}
            style={styles.generateBtn}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            {loading ? (
              <>
                <ActivityIndicator color={C.midnight} />
                <Text style={[styles.generateBtnText, { color: C.midnight }]}>Lumora pensando...</Text>
              </>
            ) : (
              <>
                <Ionicons name="sparkles" size={20} color={C.midnight} />
                <Text style={[styles.generateBtnText, { color: C.midnight }]}>
                  {calendar.length > 0 ? "Gerar novo calendário" : "Gerar Calendário"}
                </Text>
              </>
            )}
          </LinearGradient>
        </Pressable>

        {calendar.length > 0 && (
          <>
            <View style={styles.filterRow}>
              <Pressable
                style={[styles.filterChip, !filterCat && styles.filterChipActive]}
                onPress={() => setFilterCat(null)}
              >
                <Text style={[styles.filterText, !filterCat && styles.filterTextActive]}>
                  Todos
                </Text>
              </Pressable>
              {Object.entries(CAT_LABELS).map(([key, label]) => (
                <Pressable
                  key={key}
                  style={[
                    styles.filterChip,
                    filterCat === key && { backgroundColor: CAT_COLORS[key], borderColor: CAT_COLORS[key] },
                  ]}
                  onPress={() => setFilterCat(filterCat === key ? null : key)}
                >
                  <Text
                    style={[
                      styles.filterText,
                      filterCat === key && { color: C.midnight },
                    ]}
                  >
                    {label}
                  </Text>
                </Pressable>
              ))}
            </View>

            <View style={styles.statsRow}>
              {Object.entries(CAT_LABELS).map(([key, label]) => {
                const count = calendar.filter((d) => d.categoria === key).length;
                return (
                  <View key={key} style={styles.statBox}>
                    <Text style={[styles.statCount, { color: CAT_COLORS[key] }]}>{count}</Text>
                    <Text style={styles.statLabel}>{label}</Text>
                  </View>
                );
              })}
            </View>

            <View style={styles.calList}>
              {filtered.map((day, i) => (
                <CalendarItem key={day.dia} item={day} index={i} />
              ))}
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.midnight },
  scrollContent: { paddingHorizontal: 20 },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: 6,
  },
  screenTitle: {
    fontFamily: "Poppins_700Bold",
    fontSize: 26,
    color: C.text,
    marginBottom: 6,
  },
  screenSubtitle: {
    fontFamily: "Poppins_400Regular",
    fontSize: 14,
    color: C.muted,
    marginBottom: 24,
    lineHeight: 22,
  },
  generateBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    paddingVertical: 18,
    gap: 10,
    marginBottom: 20,
  },
  generateBtnText: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 16,
    color: C.white,
  },
  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 16,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  filterChipActive: {
    backgroundColor: C.gold,
    borderColor: C.gold,
  },
  filterText: {
    fontFamily: "Poppins_500Medium",
    fontSize: 12,
    color: C.muted,
  },
  filterTextActive: { color: C.midnight },
  statsRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 20,
  },
  statBox: {
    flex: 1,
    alignItems: "center",
    backgroundColor: C.card,
    borderRadius: 12,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  statCount: {
    fontFamily: "Poppins_700Bold",
    fontSize: 20,
  },
  statLabel: {
    fontFamily: "Poppins_400Regular",
    fontSize: 10,
    color: C.muted,
    marginTop: 2,
  },
  calList: { gap: 8 },
  calItem: {
    backgroundColor: C.card,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  calItemHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  dayBadge: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  dayText: {
    fontFamily: "Poppins_700Bold",
    fontSize: 13,
  },
  calItemInfo: { flex: 1, marginLeft: 12 },
  calItemRow: {
    flexDirection: "row",
    gap: 6,
    marginBottom: 4,
  },
  catBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  catText: {
    fontFamily: "Poppins_500Medium",
    fontSize: 10,
  },
  tipoBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    backgroundColor: C.card,
  },
  tipoText: {
    fontFamily: "Poppins_500Medium",
    fontSize: 10,
    color: C.muted,
  },
  calTema: {
    fontFamily: "Poppins_500Medium",
    fontSize: 13,
    color: C.text,
  },
  calItemBody: { marginTop: 12 },
  calDivider: { height: 1, marginBottom: 12 },
  calMetaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 8,
  },
  calMetaBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  calMetaText: {
    fontFamily: "Poppins_500Medium",
    fontSize: 10,
  },
  calDetail: { marginBottom: 8 },
  calDetailLabel: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 11,
    color: C.muted,
    textTransform: "uppercase" as const,
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  calDetailValue: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: C.textSecondary,
    lineHeight: 20,
  },
});
