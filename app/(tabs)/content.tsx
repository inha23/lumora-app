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
import {
  ContentResult,
  scoreContent,
  ContentScore,
  repurposeContent,
  RepurposeResult,
} from "@/lib/content-engine";
import { apiRequest } from "@/lib/query-client";
import HamburgerButton from "@/components/HamburgerHeader";
import Colors from "@/constants/colors";

const C = Colors.LUMORA;

const TIPOS = [
  { id: "Reel", icon: "videocam" as const, label: "Reel" },
  { id: "Carrossel", icon: "albums" as const, label: "Carrossel" },
  { id: "Story", icon: "phone-portrait" as const, label: "Story" },
  { id: "Legenda", icon: "text" as const, label: "Legenda" },
];

function ContentSection({
  title,
  content,
  color,
  index,
}: {
  title: string;
  content: string;
  color: string;
  index: number;
}) {
  return (
    <Animated.View entering={FadeInDown.duration(300).delay(index * 80)}>
      <View style={styles.section}>
        <View style={[styles.sectionBar, { backgroundColor: color }]} />
        <View style={styles.sectionBody}>
          <Text style={styles.sectionTitle}>{title}</Text>
          <Text style={styles.sectionContent}>{content}</Text>
        </View>
      </View>
    </Animated.View>
  );
}

function ScoreBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <View style={styles.scoreBarRow}>
      <Text style={styles.scoreBarLabel}>{label}</Text>
      <View style={styles.scoreBarTrack}>
        <View style={[styles.scoreBarFill, { width: `${value}%`, backgroundColor: color }]} />
      </View>
      <Text style={[styles.scoreBarValue, { color }]}>{value}</Text>
    </View>
  );
}

export default function ContentScreen() {
  const insets = useSafeAreaInsets();
  const { profile } = useProfile();
  const [selectedTipo, setSelectedTipo] = useState("Reel");
  const [result, setResult] = useState<ContentResult | null>(null);
  const [score, setScore] = useState<ContentScore | null>(null);
  const [repurpose, setRepurpose] = useState<RepurposeResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [showRepurpose, setShowRepurpose] = useState(false);

  if (!profile) return null;

  const handleGenerate = async () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setLoading(true);
    setShowRepurpose(false);
    try {
      const res = await apiRequest("POST", "/api/ai/content", { profile, tipo: selectedTipo });
      const content: ContentResult = await res.json();
      setResult(content);
      setScore(scoreContent(content));
      setRepurpose(repurposeContent(content, profile));
    } catch (err) {
      console.error("AI Content error:", err);
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (val: number) => {
    if (val >= 85) return C.success;
    if (val >= 70) return C.gold;
    if (val >= 50) return C.coral;
    return "#EF4444";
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
            <Text style={styles.screenTitle}>Motor de Conteúdo</Text>
          </View>
        </View>
        <Text style={styles.screenSubtitle}>
          Escolha o tipo e gere conteúdo completo com estrutura comprovada
        </Text>

        <View style={styles.tipoRow}>
          {TIPOS.map((t) => (
            <Pressable
              key={t.id}
              style={[styles.tipoBtn, selectedTipo === t.id && styles.tipoBtnActive]}
              onPress={() => {
                if (Platform.OS !== "web") Haptics.selectionAsync();
                setSelectedTipo(t.id);
                setResult(null);
                setScore(null);
                setRepurpose(null);
                setShowRepurpose(false);
              }}
              testID={`tipo-${t.id}`}
            >
              <Ionicons
                name={t.icon}
                size={20}
                color={selectedTipo === t.id ? C.midnight : C.muted}
              />
              <Text style={[styles.tipoLabel, selectedTipo === t.id && styles.tipoLabelActive]}>
                {t.label}
              </Text>
            </Pressable>
          ))}
        </View>

        <Pressable
          onPress={handleGenerate}
          disabled={loading}
          style={({ pressed }) => [pressed && { opacity: 0.9 }]}
          testID="generate-content"
        >
          <LinearGradient
            colors={C.gradient.blue}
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
                  {result ? "Gerar outro" : `Gerar ${selectedTipo}`}
                </Text>
              </>
            )}
          </LinearGradient>
        </Pressable>

        {result && (
          <View style={styles.resultsArea}>
            <Animated.View entering={FadeInDown.duration(300).delay(0)}>
              <View style={styles.metaRow}>
                <View style={[styles.metaBadge, { backgroundColor: C.purple + "22" }]}>
                  <Ionicons name="git-branch" size={12} color={C.purple} />
                  <Text style={[styles.metaText, { color: C.purple }]}>{result.frameworkUsado}</Text>
                </View>
                <View style={[styles.metaBadge, { backgroundColor: C.teal + "22" }]}>
                  <Ionicons name="layers" size={12} color={C.teal} />
                  <Text style={[styles.metaText, { color: C.teal }]}>{result.estruturaNome}</Text>
                </View>
              </View>
            </Animated.View>

            {score && (
              <Animated.View entering={FadeInDown.duration(300).delay(50)}>
                <View style={styles.scoreCard}>
                  <View style={styles.scoreTotalRow}>
                    <View>
                      <Text style={styles.scoreLabel}>Score do Conteúdo</Text>
                      <Text style={styles.scoreSubLabel}>Análise automática de qualidade</Text>
                    </View>
                    <View style={[styles.scoreTotalBadge, { backgroundColor: getScoreColor(score.total) + "22" }]}>
                      <Text style={[styles.scoreTotalValue, { color: getScoreColor(score.total) }]}>{score.total}</Text>
                      <Text style={[styles.scoreTotalMax, { color: getScoreColor(score.total) }]}>/100</Text>
                    </View>
                  </View>
                  <ScoreBar label="Gancho" value={score.gancho} color={C.coral} />
                  <ScoreBar label="Estrutura" value={score.estrutura} color={C.purple} />
                  <ScoreBar label="CTA" value={score.cta} color={C.teal} />
                  <ScoreBar label="Hashtags" value={score.hashtags} color={C.gold} />
                  <ScoreBar label="Legibilidade" value={score.legibilidade} color={C.success} />
                  {score.dicas.length > 0 && (
                    <View style={styles.scoreDicasArea}>
                      {score.dicas.map((d, i) => (
                        <View key={i} style={styles.scoreDicaItem}>
                          <Ionicons name={score.total >= 85 ? "checkmark-circle" : "information-circle"} size={14} color={getScoreColor(score.total)} />
                          <Text style={styles.scoreDicaText}>{d}</Text>
                        </View>
                      ))}
                    </View>
                  )}
                </View>
              </Animated.View>
            )}

            <ContentSection title="Gancho" content={result.gancho} color={C.coral} index={0} />
            <ContentSection title="Dor" content={result.dor} color={C.purple} index={1} />
            <ContentSection title="Solução"  content={result.solucao} color={C.teal} index={2} />
            <ContentSection title="Prova Social" content={result.prova} color={C.gold} index={3} />
            <ContentSection title="CTA" content={result.cta} color={C.success} index={4} />

            <Animated.View entering={FadeInDown.duration(300).delay(500)}>
              <View style={styles.fullContentCard}>
                <Text style={styles.fullContentTitle}>Conteúdo Completo</Text>
                <Text style={styles.fullContentText}>{result.conteudoCompleto}</Text>
              </View>
            </Animated.View>

            <Animated.View entering={FadeInDown.duration(300).delay(600)}>
              <View style={styles.hashtagRow}>
                {result.hashtags.map((h, i) => (
                  <View key={i} style={styles.hashtagBadge}>
                    <Text style={styles.hashtagText}>{h}</Text>
                  </View>
                ))}
              </View>
            </Animated.View>

            <Animated.View entering={FadeInDown.duration(300).delay(700)}>
              <View style={styles.tipsCard}>
                <Text style={styles.tipsTitle}>Dicas de otimização</Text>
                {result.dicas.map((dica, i) => (
                  <View key={i} style={styles.tipItem}>
                    <Ionicons name="checkmark-circle" size={16} color={C.success} />
                    <Text style={styles.tipText}>{dica}</Text>
                  </View>
                ))}
              </View>
            </Animated.View>

            {repurpose && (
              <Animated.View entering={FadeInDown.duration(300).delay(800)}>
                <Pressable
                  onPress={() => {
                    if (Platform.OS !== "web") Haptics.selectionAsync();
                    setShowRepurpose(!showRepurpose);
                  }}
                >
                  <View style={styles.repurposeHeader}>
                    <View style={styles.repurposeHeaderLeft}>
                      <Ionicons name="repeat" size={18} color={C.gold} />
                      <Text style={styles.repurposeTitle}>Reaproveitar conteúdo</Text>
                    </View>
                    <Ionicons name={showRepurpose ? "chevron-up" : "chevron-down"} size={18} color={C.muted} />
                  </View>
                </Pressable>
                {showRepurpose && (
                  <View style={styles.repurposeList}>
                    {repurpose.sugestoes.map((s, i) => (
                      <Animated.View key={i} entering={FadeInDown.duration(250).delay(i * 60)}>
                        <View style={styles.repurposeCard}>
                          <View style={[styles.repurposeBadge, { backgroundColor: C.teal + "22" }]}>
                            <Text style={[styles.repurposeBadgeText, { color: C.teal }]}>{s.tipo}</Text>
                          </View>
                          <Text style={styles.repurposeGancho}>{s.gancho}</Text>
                          <Text style={styles.repurposeDesc}>{s.descricao}</Text>
                        </View>
                      </Animated.View>
                    ))}
                  </View>
                )}
              </Animated.View>
            )}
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
    marginBottom: 20,
    lineHeight: 22,
  },
  tipoRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 20,
  },
  tipoBtn: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.cardBorder,
    gap: 4,
  },
  tipoBtnActive: {
    backgroundColor: C.gold,
    borderColor: C.gold,
  },
  tipoLabel: {
    fontFamily: "Poppins_500Medium",
    fontSize: 11,
    color: C.muted,
  },
  tipoLabelActive: { color: C.midnight },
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
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 4,
  },
  metaBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  metaText: {
    fontFamily: "Poppins_500Medium",
    fontSize: 11,
  },
  hashtagRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  hashtagBadge: {
    backgroundColor: C.card,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  hashtagText: {
    fontFamily: "Poppins_500Medium",
    fontSize: 12,
    color: C.teal,
  },
  resultsArea: { gap: 12 },
  section: {
    flexDirection: "row",
    backgroundColor: C.card,
    borderRadius: 14,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  sectionBar: { width: 4 },
  sectionBody: { flex: 1, padding: 16 },
  sectionTitle: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 13,
    color: C.gold,
    textTransform: "uppercase" as const,
    letterSpacing: 1,
    marginBottom: 6,
  },
  sectionContent: {
    fontFamily: "Poppins_400Regular",
    fontSize: 14,
    color: C.text,
    lineHeight: 22,
  },
  fullContentCard: {
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  fullContentTitle: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 16,
    color: C.text,
    marginBottom: 12,
  },
  fullContentText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: C.textSecondary,
    lineHeight: 22,
  },
  tipsCard: {
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  tipsTitle: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 16,
    color: C.text,
    marginBottom: 14,
  },
  tipItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    marginBottom: 10,
  },
  tipText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: C.textSecondary,
    flex: 1,
    lineHeight: 20,
  },
  scoreCard: {
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  scoreTotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  scoreLabel: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 15,
    color: C.text,
  },
  scoreSubLabel: {
    fontFamily: "Poppins_400Regular",
    fontSize: 11,
    color: C.muted,
    marginTop: 2,
  },
  scoreTotalBadge: {
    flexDirection: "row",
    alignItems: "baseline",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },
  scoreTotalValue: {
    fontFamily: "Poppins_700Bold",
    fontSize: 24,
  },
  scoreTotalMax: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
  },
  scoreBarRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  scoreBarLabel: {
    fontFamily: "Poppins_500Medium",
    fontSize: 11,
    color: C.muted,
    width: 75,
  },
  scoreBarTrack: {
    flex: 1,
    height: 6,
    backgroundColor: C.cardBorder,
    borderRadius: 3,
    overflow: "hidden",
  },
  scoreBarFill: {
    height: "100%",
    borderRadius: 3,
  },
  scoreBarValue: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 12,
    width: 28,
    textAlign: "right" as const,
  },
  scoreDicasArea: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: C.cardBorder,
    gap: 6,
  },
  scoreDicaItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
  },
  scoreDicaText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
    color: C.textSecondary,
    flex: 1,
    lineHeight: 18,
  },
  repurposeHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: C.card,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  repurposeHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  repurposeTitle: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 14,
    color: C.text,
  },
  repurposeList: { gap: 10, marginTop: 10 },
  repurposeCard: {
    backgroundColor: C.card,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  repurposeBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 8,
  },
  repurposeBadgeText: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 11,
  },
  repurposeGancho: {
    fontFamily: "Poppins_500Medium",
    fontSize: 13,
    color: C.text,
    marginBottom: 6,
  },
  repurposeDesc: {
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
    color: C.textSecondary,
    lineHeight: 19,
  },
});
