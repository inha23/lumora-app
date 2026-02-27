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
import { SalesResult } from "@/lib/content-engine";
import { apiRequest } from "@/lib/query-client";
import HamburgerButton from "@/components/HamburgerHeader";
import Colors from "@/constants/colors";

const C = Colors.LUMORA;

const TYPE_COLORS: Record<string, string> = {
  "Script de DM": C.coral,
  "Sequência de lançamento (7 dias)": C.purple,
  "Oferta irresistível": C.gold,
  "Campanha de reengajamento": C.teal,
};

const TYPE_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  "Script de DM": "chatbubbles",
  "Sequência de lançamento (7 dias)": "trending-up",
  "Oferta irresistível": "pricetag",
  "Campanha de reengajamento": "refresh",
};

function SalesCard({ item, index }: { item: SalesResult; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const color = TYPE_COLORS[item.tipo] || C.gold;
  const icon = TYPE_ICONS[item.tipo] || ("document" as const);

  return (
    <Animated.View entering={FadeInDown.duration(300).delay(index * 100)}>
      <Pressable
        style={styles.salesCard}
        onPress={() => {
          if (Platform.OS !== "web") Haptics.selectionAsync();
          setExpanded(!expanded);
        }}
      >
        <View style={styles.salesCardHeader}>
          <View style={[styles.salesIconBg, { backgroundColor: color + "22" }]}>
            <Ionicons name={icon} size={20} color={color} />
          </View>
          <View style={styles.salesCardHeaderText}>
            <Text style={styles.salesType}>{item.tipo}</Text>
            <Text style={styles.salesTitle}>{item.titulo}</Text>
          </View>
          <Ionicons
            name={expanded ? "chevron-up" : "chevron-down"}
            size={20}
            color={C.muted}
          />
        </View>
        {expanded && (
          <View style={styles.salesCardBody}>
            <View style={[styles.divider, { backgroundColor: color + "33" }]} />
            <Text style={styles.salesContent}>{item.conteudo}</Text>
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

export default function SalesScreen() {
  const insets = useSafeAreaInsets();
  const { profile } = useProfile();
  const [results, setResults] = useState<SalesResult[]>([]);
  const [loading, setLoading] = useState(false);

  if (!profile) return null;

  const handleGenerate = async () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setLoading(true);
    try {
      const res = await apiRequest("POST", "/api/ai/sales", profile);
      const data = await res.json();
      setResults(data);
    } catch (err) {
      console.error("AI Sales error:", err);
    } finally {
      setLoading(false);
    }
  };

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
            <Text style={styles.screenTitle}>Motor de Vendas</Text>
          </View>
        </View>
        <Text style={styles.screenSubtitle}>
          Scripts de DM, sequências de vendas, ofertas e campanhas focadas em conversão
        </Text>

        <Pressable
          onPress={handleGenerate}
          disabled={loading}
          style={({ pressed }) => [pressed && { opacity: 0.9 }]}
          testID="generate-sales"
        >
          <LinearGradient
            colors={C.gradient.coral}
            style={styles.generateBtn}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            {loading ? (
              <>
                <ActivityIndicator color={C.white} />
                <Text style={styles.generateBtnText}>Lumora pensando...</Text>
              </>
            ) : (
              <>
                <Ionicons name="sparkles" size={20} color={C.white} />
                <Text style={styles.generateBtnText}>
                  {results.length > 0 ? "Gerar novamente" : "Gerar Material de Vendas"}
                </Text>
              </>
            )}
          </LinearGradient>
        </Pressable>

        {results.length > 0 && (
          <View style={styles.resultsArea}>
            {results.map((item, i) => (
              <SalesCard key={`${item.tipo}-${i}`} item={item} index={i} />
            ))}
          </View>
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
    marginBottom: 24,
  },
  generateBtnText: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 16,
    color: C.white,
  },
  resultsArea: { gap: 12 },
  salesCard: {
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  salesCardHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  salesIconBg: {
    width: 42,
    height: 42,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  salesCardHeaderText: { flex: 1, marginLeft: 14 },
  salesType: {
    fontFamily: "Poppins_500Medium",
    fontSize: 11,
    color: C.muted,
    textTransform: "uppercase" as const,
    letterSpacing: 0.5,
  },
  salesTitle: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 15,
    color: C.text,
    marginTop: 2,
  },
  salesCardBody: { marginTop: 14 },
  divider: { height: 1, marginBottom: 14 },
  salesContent: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: C.textSecondary,
    lineHeight: 22,
  },
});
