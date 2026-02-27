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
import { StrategyResult } from "@/lib/content-engine";
import { apiRequest } from "@/lib/query-client";
import HamburgerButton from "@/components/HamburgerHeader";
import Colors from "@/constants/colors";

const C = Colors.LUMORA;

function StrategyCard({
  icon,
  title,
  content,
  colors,
  index,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  content: string | string[];
  colors: [string, string];
  index: number;
}) {
  return (
    <Animated.View entering={FadeInDown.duration(400).delay(index * 80)}>
      <View style={styles.strategyCard}>
        <LinearGradient
          colors={colors}
          style={styles.cardIconBg}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Ionicons name={icon} size={20} color={C.white} />
        </LinearGradient>
        <Text style={styles.cardTitle}>{title}</Text>
        {typeof content === "string" ? (
          <Text style={styles.cardContent}>{content}</Text>
        ) : (
          (content || []).map((item, i) => (
            <View key={i} style={styles.listItem}>
              <View style={styles.listDot} />
              <Text style={styles.listText}>
                {typeof item === "string" ? item : `${(item as any).pilar || (item as any).nome || ""} (${(item as any).percentual || ""}): ${(item as any).descricao || ""}`}
              </Text>
            </View>
          ))
        )}
      </View>
    </Animated.View>
  );
}

function TagRow({ items, color }: { items: string[]; color: string }) {
  return (
    <View style={styles.tagRow}>
      {items.map((item, i) => (
        <View key={i} style={[styles.tag, { backgroundColor: color + "18" }]}>
          <Text style={[styles.tagText, { color }]}>{item}</Text>
        </View>
      ))}
    </View>
  );
}

export default function StrategyScreen() {
  const insets = useSafeAreaInsets();
  const { profile } = useProfile();
  const [strategy, setStrategy] = useState<StrategyResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!profile) return null;

  const handleGenerate = async () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setLoading(true);
    setError(null);
    try {
      const res = await apiRequest("POST", "/api/ai/strategy", profile);
      if (res.status === 429) {
        setError("Limite de requisições excedido. Aguarde 1 minuto.");
        return;
      }
      const data = await res.json();
      if (data.error) {
        setError(data.error);
        return;
      }
      setStrategy(data);
    } catch (err: any) {
      console.error("AI Strategy error:", err);
      setError(err?.message || "Erro ao gerar estratégia. Tente novamente.");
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
            <Text style={styles.screenTitle}>Motor de Estratégia</Text>
          </View>
        </View>
        <Text style={styles.screenSubtitle}>
          Posicionamento, promessa, identidade verbal, linha editorial e plano de ação personalizado
        </Text>

        {error && (
          <View style={styles.errorBox}>
            <Ionicons name="alert-circle" size={16} color={C.coral} />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        <Pressable
          onPress={handleGenerate}
          disabled={loading}
          style={({ pressed }) => [pressed && { opacity: 0.9 }]}
          testID="generate-strategy"
        >
          <LinearGradient
            colors={C.gradient.purple}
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
                  {strategy ? "Gerar novamente" : "Gerar Estratégia"}
                </Text>
              </>
            )}
          </LinearGradient>
        </Pressable>

        {strategy && (
          <View style={styles.resultsArea}>
            <StrategyCard
              icon="flag"
              title="Posicionamento"
              content={strategy.posicionamento}
              colors={C.gradient.purple}
              index={0}
            />
            <StrategyCard
              icon="star"
              title="Promessa Central"
              content={strategy.promessa}
              colors={C.gradient.blue}
              index={1}
            />
            <StrategyCard
              icon="diamond"
              title="Diferencial Competitivo"
              content={strategy.diferencial}
              colors={C.gradient.coral}
              index={2}
            />

            <Animated.View entering={FadeInDown.duration(400).delay(240)}>
              <View style={styles.strategyCard}>
                <LinearGradient colors={C.gradient.gold} style={styles.cardIconBg} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
                  <Ionicons name="mic" size={20} color={C.midnight} />
                </LinearGradient>
                <Text style={styles.cardTitle}>Identidade Verbal ({profile.tomDeVoz})</Text>
                <Text style={styles.cardContent}>{strategy.identidadeVerbal?.tomDescricao || ""}</Text>
                <Text style={styles.subsectionTitle}>Frases de exemplo:</Text>
                {(strategy.identidadeVerbal?.frasesExemplo || []).map((f, i) => (
                  <View key={i} style={styles.quoteItem}>
                    <Text style={styles.quoteText}>"{typeof f === "string" ? f : String(f)}"</Text>
                  </View>
                ))}
                <Text style={styles.subsectionTitle}>Palavras-chave do nicho:</Text>
                <TagRow items={strategy.identidadeVerbal?.palavrasChave || []} color={C.gold} />
                <Text style={styles.subsectionTitle}>Evite essas palavras:</Text>
                <TagRow items={strategy.identidadeVerbal?.evitar || []} color={C.coral} />
              </View>
            </Animated.View>

            <StrategyCard
              icon="list"
              title={`Linha Editorial (Pilares de Conteúdo)`}
              content={strategy.linhaEditorial}
              colors={["#10B981", "#34D399"]}
              index={4}
            />

            <Animated.View entering={FadeInDown.duration(400).delay(400)}>
              <View style={styles.strategyCard}>
                <LinearGradient colors={C.gradient.blue} style={styles.cardIconBg} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
                  <Ionicons name="git-branch" size={20} color={C.white} />
                </LinearGradient>
                <Text style={styles.cardTitle}>Framework: {strategy.frameworkRecomendado?.sigla || "N/A"}</Text>
                <Text style={styles.cardContent}>{strategy.frameworkRecomendado?.descricao || ""}</Text>
                {(strategy.frameworkRecomendado?.etapas || []).map((e: string, i: number) => (
                  <View key={i} style={styles.stepItem}>
                    <View style={styles.stepNumber}>
                      <Text style={styles.stepNumberText}>{i + 1}</Text>
                    </View>
                    <Text style={styles.stepText}>{e}</Text>
                  </View>
                ))}
              </View>
            </Animated.View>

            <Animated.View entering={FadeInDown.duration(400).delay(480)}>
              <View style={styles.strategyCard}>
                <LinearGradient colors={C.gradient.coral} style={styles.cardIconBg} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
                  <Ionicons name="pulse" size={20} color={C.white} />
                </LinearGradient>
                <Text style={styles.cardTitle}>Análise do Nicho</Text>
                <Text style={styles.subsectionTitle}>Dores do seu público:</Text>
                {(strategy.analiseNicho?.doresPrincipais || []).map((d, i) => (
                  <View key={i} style={styles.listItem}>
                    <Ionicons name="alert-circle" size={14} color={C.coral} />
                    <Text style={styles.listText}>{typeof d === "string" ? d : String(d)}</Text>
                  </View>
                ))}
                <Text style={styles.subsectionTitle}>Desejos do seu público:</Text>
                {(strategy.analiseNicho?.desejosPrincipais || []).map((d, i) => (
                  <View key={i} style={styles.listItem}>
                    <Ionicons name="heart" size={14} color={C.success} />
                    <Text style={styles.listText}>{typeof d === "string" ? d : String(d)}</Text>
                  </View>
                ))}
                <Text style={styles.subsectionTitle}>Objeções que você vai ouvir:</Text>
                {(strategy.analiseNicho?.objecoesPrincipais || []).map((o, i) => (
                  <View key={i} style={styles.listItem}>
                    <Ionicons name="hand-left" size={14} color={C.gold} />
                    <Text style={styles.listText}>"{typeof o === "string" ? o : String(o)}"</Text>
                  </View>
                ))}
                {(strategy.analiseNicho?.subnichosSugeridos || []).length > 0 && (
                  <>
                    <Text style={styles.subsectionTitle}>Sub-nichos para explorar:</Text>
                    <TagRow items={strategy.analiseNicho?.subnichosSugeridos || []} color={C.teal} />
                  </>
                )}
                <Text style={styles.subsectionTitle}>Tipos de conteúdo que mais performam:</Text>
                {(strategy.analiseNicho?.tiposConteudoTop || []).map((t, i) => (
                  <View key={i} style={styles.listItem}>
                    <Ionicons name="trending-up" size={14} color={C.purple} />
                    <Text style={styles.listText}>{typeof t === "string" ? t : String(t)}</Text>
                  </View>
                ))}
              </View>
            </Animated.View>

            <Animated.View entering={FadeInDown.duration(400).delay(560)}>
              <View style={styles.strategyCard}>
                <LinearGradient colors={C.gradient.gold} style={styles.cardIconBg} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
                  <Ionicons name="rocket" size={20} color={C.midnight} />
                </LinearGradient>
                <Text style={styles.cardTitle}>Plano de Ação (30 dias)</Text>
                {(strategy.planoAcao || []).map((a, i) => (
                  <View key={i} style={styles.actionItem}>
                    <View style={styles.actionCheck}>
                      <Ionicons name="checkbox-outline" size={18} color={C.gold} />
                    </View>
                    <Text style={styles.actionText}>{a}</Text>
                  </View>
                ))}
              </View>
            </Animated.View>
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
  resultsArea: { gap: 14 },
  strategyCard: {
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  cardIconBg: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  cardTitle: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 17,
    color: C.text,
    marginBottom: 10,
  },
  cardContent: {
    fontFamily: "Poppins_400Regular",
    fontSize: 14,
    color: C.textSecondary,
    lineHeight: 22,
    marginBottom: 8,
  },
  subsectionTitle: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 12,
    color: C.gold,
    textTransform: "uppercase" as const,
    letterSpacing: 0.8,
    marginTop: 14,
    marginBottom: 8,
  },
  listItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 8,
    gap: 10,
  },
  listDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: C.gold,
    marginTop: 7,
  },
  listText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: C.textSecondary,
    flex: 1,
    lineHeight: 20,
  },
  quoteItem: {
    backgroundColor: C.midnight,
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    borderLeftWidth: 3,
    borderLeftColor: C.gold,
  },
  quoteText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: C.text,
    lineHeight: 20,
    fontStyle: "italic" as const,
  },
  tagRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginBottom: 4,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  tagText: {
    fontFamily: "Poppins_500Medium",
    fontSize: 11,
  },
  stepItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 10,
    gap: 10,
  },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: C.gold,
    alignItems: "center",
    justifyContent: "center",
  },
  stepNumberText: {
    fontFamily: "Poppins_700Bold",
    fontSize: 12,
    color: C.midnight,
  },
  stepText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: C.textSecondary,
    flex: 1,
    lineHeight: 20,
  },
  actionItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    marginBottom: 10,
  },
  actionCheck: { marginTop: 1 },
  actionText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: C.textSecondary,
    flex: 1,
    lineHeight: 20,
  },
  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: C.coral + "15",
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: C.coral + "33",
  },
  errorText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: C.coral,
    flex: 1,
  },
});
