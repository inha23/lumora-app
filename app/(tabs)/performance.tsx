import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Platform,
  ActivityIndicator,
  TextInput,
  Alert,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useProfile } from "@/context/ProfileContext";
import { apiRequest } from "@/lib/query-client";
import HamburgerButton from "@/components/HamburgerHeader";
import Colors from "@/constants/colors";

const C = Colors.LUMORA;

interface PerformancePost {
  id: string;
  nicho: string;
  tipo: string;
  gancho: string;
  emocao: string;
  conteudo: string;
  framework: string;
  engajamento: number;
  salvamentos: number;
  comentarios: number;
  conversoes: number;
  score: number;
  createdAt: string;
}

interface Padroes {
  totalPosts: number;
  mediaScore: number;
  emocaoDominante: string;
  estruturaDominante: string;
  melhorTipo: string;
  melhorFramework: string;
  emocaoDistribuicao: Record<string, number>;
  tipoDistribuicao: Record<string, number>;
  topGanchos: Array<{
    gancho: string;
    score: number;
    emocao: string;
    tipo: string;
  }>;
}

interface Pesos {
  urgencia: number;
  curiosidade: number;
  prova: number;
  autoridade: number;
  empatia: number;
  provocacao: number;
  totalPosts: number;
  mediaScore: number;
  emocaoDominante: string;
  melhorTipo: string;
  melhorFramework: string;
}

function StatCard({
  icon,
  label,
  value,
  color,
  index,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  color: string;
  index: number;
}) {
  return (
    <Animated.View
      entering={FadeInDown.duration(300).delay(index * 60)}
      style={styles.statCard}
    >
      <View style={[styles.statIconWrap, { backgroundColor: color + "20" }]}>
        <Ionicons name={icon} size={20} color={color} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </Animated.View>
  );
}

function WeightBar({ label, weight, maxWeight }: { label: string; weight: number; maxWeight: number }) {
  const pct = Math.min((weight / Math.max(maxWeight, 1)) * 100, 100);
  return (
    <View style={styles.weightRow}>
      <Text style={styles.weightLabel}>{label}</Text>
      <View style={styles.weightTrack}>
        <View style={[styles.weightFill, { width: `${pct}%` }]} />
      </View>
      <Text style={styles.weightValue}>{weight.toFixed(2)}</Text>
    </View>
  );
}

function FeedbackModal({
  post,
  onSubmit,
  onClose,
  isSubmitting,
}: {
  post: PerformancePost;
  onSubmit: (data: { engajamento: number; salvamentos: number; comentarios: number; conversoes: number }) => void;
  onClose: () => void;
  isSubmitting: boolean;
}) {
  const [engajamento, setEngajamento] = useState(String(post.engajamento));
  const [salvamentos, setSalvamentos] = useState(String(post.salvamentos));
  const [comentarios, setComentarios] = useState(String(post.comentarios));
  const [conversoes, setConversoes] = useState(String(post.conversoes));

  return (
    <View style={styles.feedbackOverlay}>
      <View style={styles.feedbackCard}>
        <View style={styles.feedbackHeader}>
          <Text style={styles.feedbackTitle}>Reportar Performance</Text>
          <Pressable onPress={onClose}>
            <Ionicons name="close" size={24} color={C.muted} />
          </Pressable>
        </View>

        <Text style={styles.feedbackGancho} numberOfLines={2}>
          {post.gancho}
        </Text>
        <Text style={styles.feedbackMeta}>
          {post.tipo} | {post.emocao}
        </Text>

        <View style={styles.feedbackInputs}>
          <View style={styles.inputRow}>
            <Ionicons name="heart" size={18} color={C.coral} />
            <Text style={styles.inputLabel}>Curtidas</Text>
            <TextInput
              style={styles.feedbackInput}
              value={engajamento}
              onChangeText={setEngajamento}
              keyboardType="number-pad"
              placeholderTextColor={C.mutedDark}
              placeholder="0"
            />
          </View>
          <View style={styles.inputRow}>
            <Ionicons name="bookmark" size={18} color={C.gold} />
            <Text style={styles.inputLabel}>Salvamentos</Text>
            <TextInput
              style={styles.feedbackInput}
              value={salvamentos}
              onChangeText={setSalvamentos}
              keyboardType="number-pad"
              placeholderTextColor={C.mutedDark}
              placeholder="0"
            />
          </View>
          <View style={styles.inputRow}>
            <Ionicons name="chatbubble" size={18} color={C.teal} />
            <Text style={styles.inputLabel}>Comentários</Text>
            <TextInput
              style={styles.feedbackInput}
              value={comentarios}
              onChangeText={setComentarios}
              keyboardType="number-pad"
              placeholderTextColor={C.mutedDark}
              placeholder="0"
            />
          </View>
          <View style={styles.inputRow}>
            <Ionicons name="cash" size={18} color={C.success} />
            <Text style={styles.inputLabel}>Conversões</Text>
            <TextInput
              style={styles.feedbackInput}
              value={conversoes}
              onChangeText={setConversoes}
              keyboardType="number-pad"
              placeholderTextColor={C.mutedDark}
              placeholder="0"
            />
          </View>
        </View>

        <Pressable
          style={[styles.submitBtn, isSubmitting && { opacity: 0.6 }]}
          onPress={() =>
            onSubmit({
              engajamento: parseInt(engajamento) || 0,
              salvamentos: parseInt(salvamentos) || 0,
              comentarios: parseInt(comentarios) || 0,
              conversoes: parseInt(conversoes) || 0,
            })
          }
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <ActivityIndicator color={C.midnight} />
          ) : (
            <Text style={styles.submitBtnText}>Salvar Performance</Text>
          )}
        </Pressable>
      </View>
    </View>
  );
}

export default function PerformanceScreen() {
  const insets = useSafeAreaInsets();
  const { profile } = useProfile();
  const [selectedPost, setSelectedPost] = useState<PerformancePost | null>(null);
  const [posts, setPosts] = useState<PerformancePost[]>([]);
  const [padroes, setPadroes] = useState<Padroes | null>(null);
  const [pesos, setPesos] = useState<Pesos | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const isWeb = Platform.OS === "web";

  const nicho = profile?.nicho || "";

  const loadData = async () => {
    if (!nicho) return;
    setLoading(true);
    try {
      const [historyRes, patternsRes] = await Promise.all([
        apiRequest("POST", "/api/performance/history", { nicho }),
        apiRequest("POST", "/api/performance/patterns", { nicho }),
      ]);
      const historyData = await historyRes.json();
      const patternsData = await patternsRes.json();
      setPosts(historyData || []);
      setPadroes(patternsData?.padroes || null);
      setPesos(patternsData?.pesos || null);
    } catch (err) {
      console.error("Error loading performance data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [nicho]);

  const handleFeedback = async (data: {
    postId: string;
    engajamento: number;
    salvamentos: number;
    comentarios: number;
    conversoes: number;
  }) => {
    setSubmitting(true);
    try {
      await apiRequest("POST", "/api/performance/feedback", data);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setSelectedPost(null);
      loadData();
    } catch {
      Alert.alert("Erro", "Não foi possível salvar o feedback.");
    } finally {
      setSubmitting(false);
    }
  };

  const maxWeight = pesos
    ? Math.max(
        pesos.urgencia,
        pesos.curiosidade,
        pesos.prova,
        pesos.autoridade,
        pesos.empatia,
        pesos.provocacao
      )
    : 1;

  if (!nicho) {
    return (
      <View style={[styles.container, { paddingTop: isWeb ? 67 : insets.top }]}>
        <View style={styles.emptyState}>
          <Ionicons name="analytics" size={48} color={C.mutedDark} />
          <Text style={styles.emptyTitle}>Sem dados</Text>
          <Text style={styles.emptyText}>
            Complete o onboarding para começar a rastrear performance.
          </Text>
        </View>
      </View>
    );
  }


  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{
          paddingTop: isWeb ? 67 + 16 : insets.top + 16,
          paddingBottom: isWeb ? 34 + 80 : 100,
        }}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={FadeInDown.duration(400)}>
          <View style={styles.headerRow}>
            <HamburgerButton />
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>Performance</Text>
            </View>
          </View>
          <Text style={styles.subtitle}>
            Aprendizado contínuo para {nicho}
          </Text>
        </Animated.View>

        {loading && (
          <View style={styles.loadingWrap}>
            <ActivityIndicator color={C.gold} size="large" />
            <Text style={styles.loadingText}>Carregando dados...</Text>
          </View>
        )}

        {!loading && pesos && (
          <>
            <Animated.View
              entering={FadeInDown.duration(400).delay(100)}
              style={styles.sectionWrap}
            >
              <Text style={styles.sectionTitle}>Resumo</Text>
              <View style={styles.statsGrid}>
                <StatCard
                  icon="document-text"
                  label="Posts"
                  value={String(pesos.totalPosts || 0)}
                  color={C.teal}
                  index={0}
                />
                <StatCard
                  icon="star"
                  label="Score Médio"
                  value={(pesos.mediaScore || 0).toFixed(1)}
                  color={C.gold}
                  index={1}
                />
                <StatCard
                  icon="heart"
                  label="Emoção Top"
                  value={pesos.emocaoDominante || "-"}
                  color={C.coral}
                  index={2}
                />
                <StatCard
                  icon="layers"
                  label="Formato Top"
                  value={pesos.melhorTipo || "-"}
                  color={C.purple}
                  index={3}
                />
              </View>
            </Animated.View>

            <Animated.View
              entering={FadeInDown.duration(400).delay(200)}
              style={styles.sectionWrap}
            >
              <Text style={styles.sectionTitle}>Pesos de Emoção</Text>
              <Text style={styles.sectionDesc}>
                Ajustados automaticamente com base na performance real
              </Text>
              <View style={styles.weightsCard}>
                <WeightBar label="Urgência"  weight={pesos.urgencia} maxWeight={maxWeight} />
                <WeightBar label="Curiosidade" weight={pesos.curiosidade} maxWeight={maxWeight} />
                <WeightBar label="Prova Social" weight={pesos.prova} maxWeight={maxWeight} />
                <WeightBar label="Autoridade" weight={pesos.autoridade} maxWeight={maxWeight} />
                <WeightBar label="Empatia" weight={pesos.empatia} maxWeight={maxWeight} />
                <WeightBar label="Provocação"  weight={pesos.provocacao} maxWeight={maxWeight} />
              </View>
            </Animated.View>

            {padroes && padroes.topGanchos && padroes.topGanchos.length > 0 && (
              <Animated.View
                entering={FadeInDown.duration(400).delay(300)}
                style={styles.sectionWrap}
              >
                <Text style={styles.sectionTitle}>Top Ganchos</Text>
                {padroes.topGanchos.map((g, i) => (
                  <View key={i} style={styles.ganchoCard}>
                    <View style={styles.ganchoTop}>
                      <View style={[styles.ganchoBadge, { backgroundColor: C.gold + "20" }]}>
                        <Text style={styles.ganchoBadgeText}>#{i + 1}</Text>
                      </View>
                      <Text style={styles.ganchoScore}>Score: {g.score.toFixed(0)}</Text>
                    </View>
                    <Text style={styles.ganchoText}>{g.gancho}</Text>
                    <View style={styles.ganchoMeta}>
                      <Text style={styles.ganchoMetaText}>{g.tipo}</Text>
                      <Text style={styles.ganchoMetaText}>{g.emocao}</Text>
                    </View>
                  </View>
                ))}
              </Animated.View>
            )}
          </>
        )}

        {!loading && posts.length > 0 && (
          <Animated.View
            entering={FadeInDown.duration(400).delay(400)}
            style={styles.sectionWrap}
          >
            <Text style={styles.sectionTitle}>Histórico de Conteúdo</Text>
            <Text style={styles.sectionDesc}>
              Toque para reportar métricas do Instagram
            </Text>
            {posts.map((post, i) => (
              <Pressable
                key={post.id}
                style={styles.postCard}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setSelectedPost(post);
                }}
              >
                <View style={styles.postHeader}>
                  <View style={[styles.tipoBadge, { backgroundColor: getTipoColor(post.tipo) + "20" }]}>
                    <Text style={[styles.tipoBadgeText, { color: getTipoColor(post.tipo) }]}>
                      {post.tipo}
                    </Text>
                  </View>
                  <Text style={styles.postDate}>
                    {new Date(post.createdAt).toLocaleDateString("pt-BR")}
                  </Text>
                </View>
                <Text style={styles.postGancho} numberOfLines={2}>
                  {post.gancho}
                </Text>
                <View style={styles.postMetrics}>
                  <View style={styles.metric}>
                    <Ionicons name="heart" size={14} color={C.coral} />
                    <Text style={styles.metricValue}>{post.engajamento}</Text>
                  </View>
                  <View style={styles.metric}>
                    <Ionicons name="bookmark" size={14} color={C.gold} />
                    <Text style={styles.metricValue}>{post.salvamentos}</Text>
                  </View>
                  <View style={styles.metric}>
                    <Ionicons name="chatbubble" size={14} color={C.teal} />
                    <Text style={styles.metricValue}>{post.comentarios}</Text>
                  </View>
                  <View style={styles.metric}>
                    <Ionicons name="cash" size={14} color={C.success} />
                    <Text style={styles.metricValue}>{post.conversoes}</Text>
                  </View>
                  <View style={styles.metric}>
                    <Ionicons name="star" size={14} color={C.goldDim} />
                    <Text style={styles.metricValue}>{post.score.toFixed(0)}</Text>
                  </View>
                </View>
              </Pressable>
            ))}
          </Animated.View>
        )}

        {!loading && posts.length === 0 && (
          <Animated.View entering={FadeInDown.duration(400).delay(200)} style={styles.emptyState}>
            <Ionicons name="analytics" size={48} color={C.mutedDark} />
            <Text style={styles.emptyTitle}>Nenhum conteúdo gerado ainda</Text>
            <Text style={styles.emptyText}>
              Gere conteúdo na aba Conteúdo para começar a rastrear performance e aprender padrões.
            </Text>
          </Animated.View>
        )}
      </ScrollView>

      {selectedPost && (
        <FeedbackModal
          post={selectedPost}
          isSubmitting={submitting}
          onClose={() => setSelectedPost(null)}
          onSubmit={(data) =>
            handleFeedback({ postId: selectedPost.id, ...data })
          }
        />
      )}
    </View>
  );
}

function getTipoColor(tipo: string): string {
  switch (tipo) {
    case "Reel":
      return C.coral;
    case "Carrossel":
      return C.purple;
    case "Story":
      return C.teal;
    case "Legenda":
      return C.gold;
    default:
      return C.muted;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.midnight,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginBottom: 6,
  },
  scroll: {
    flex: 1,
    paddingHorizontal: 20,
  },
  title: {
    fontFamily: "Poppins_700Bold",
    fontSize: 28,
    color: C.white,
    marginBottom: 4,
  },
  subtitle: {
    fontFamily: "Poppins_400Regular",
    fontSize: 14,
    color: C.muted,
    marginBottom: 20,
  },
  loadingWrap: {
    alignItems: "center" as const,
    justifyContent: "center" as const,
    paddingVertical: 60,
  },
  loadingText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 14,
    color: C.muted,
    marginTop: 12,
  },
  sectionWrap: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 18,
    color: C.white,
    marginBottom: 4,
  },
  sectionDesc: {
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
    color: C.muted,
    marginBottom: 12,
  },
  statsGrid: {
    flexDirection: "row" as const,
    flexWrap: "wrap" as const,
    gap: 10,
    marginTop: 12,
  },
  statCard: {
    flex: 1,
    minWidth: "45%" as any,
    backgroundColor: C.card,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  statIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center" as const,
    justifyContent: "center" as const,
    marginBottom: 8,
  },
  statValue: {
    fontFamily: "Poppins_700Bold",
    fontSize: 18,
    color: C.white,
  },
  statLabel: {
    fontFamily: "Poppins_400Regular",
    fontSize: 11,
    color: C.muted,
    marginTop: 2,
  },
  weightsCard: {
    backgroundColor: C.card,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: C.cardBorder,
    gap: 12,
  },
  weightRow: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    gap: 10,
  },
  weightLabel: {
    fontFamily: "Poppins_500Medium",
    fontSize: 12,
    color: C.muted,
    width: 90,
  },
  weightTrack: {
    flex: 1,
    height: 8,
    backgroundColor: C.mutedDark + "40",
    borderRadius: 4,
    overflow: "hidden" as const,
  },
  weightFill: {
    height: "100%",
    backgroundColor: C.gold,
    borderRadius: 4,
  },
  weightValue: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 12,
    color: C.gold,
    width: 40,
    textAlign: "right" as const,
  },
  ganchoCard: {
    backgroundColor: C.card,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: C.cardBorder,
    marginBottom: 8,
  },
  ganchoTop: {
    flexDirection: "row" as const,
    justifyContent: "space-between" as const,
    alignItems: "center" as const,
    marginBottom: 8,
  },
  ganchoBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  ganchoBadgeText: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 11,
    color: C.gold,
  },
  ganchoScore: {
    fontFamily: "Poppins_500Medium",
    fontSize: 12,
    color: C.muted,
  },
  ganchoText: {
    fontFamily: "Poppins_500Medium",
    fontSize: 14,
    color: C.text,
    lineHeight: 20,
  },
  ganchoMeta: {
    flexDirection: "row" as const,
    gap: 10,
    marginTop: 8,
  },
  ganchoMetaText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 11,
    color: C.mutedDark,
    textTransform: "capitalize" as const,
  },
  postCard: {
    backgroundColor: C.card,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: C.cardBorder,
    marginBottom: 8,
  },
  postHeader: {
    flexDirection: "row" as const,
    justifyContent: "space-between" as const,
    alignItems: "center" as const,
    marginBottom: 8,
  },
  tipoBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  tipoBadgeText: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 11,
  },
  postDate: {
    fontFamily: "Poppins_400Regular",
    fontSize: 11,
    color: C.mutedDark,
  },
  postGancho: {
    fontFamily: "Poppins_500Medium",
    fontSize: 14,
    color: C.text,
    lineHeight: 20,
    marginBottom: 10,
  },
  postMetrics: {
    flexDirection: "row" as const,
    gap: 14,
  },
  metric: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    gap: 4,
  },
  metricValue: {
    fontFamily: "Poppins_500Medium",
    fontSize: 12,
    color: C.muted,
  },
  emptyState: {
    alignItems: "center" as const,
    justifyContent: "center" as const,
    paddingVertical: 60,
  },
  emptyTitle: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 16,
    color: C.muted,
    marginTop: 12,
  },
  emptyText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: C.mutedDark,
    textAlign: "center" as const,
    marginTop: 6,
    paddingHorizontal: 20,
  },
  feedbackOverlay: {
    position: "absolute" as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center" as const,
    alignItems: "center" as const,
    padding: 20,
  },
  feedbackCard: {
    backgroundColor: C.deepBlue,
    borderRadius: 20,
    padding: 24,
    width: "100%",
    maxWidth: 400,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  feedbackHeader: {
    flexDirection: "row" as const,
    justifyContent: "space-between" as const,
    alignItems: "center" as const,
    marginBottom: 16,
  },
  feedbackTitle: {
    fontFamily: "Poppins_700Bold",
    fontSize: 18,
    color: C.white,
  },
  feedbackGancho: {
    fontFamily: "Poppins_500Medium",
    fontSize: 14,
    color: C.text,
    marginBottom: 4,
  },
  feedbackMeta: {
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
    color: C.muted,
    marginBottom: 20,
  },
  feedbackInputs: {
    gap: 12,
  },
  inputRow: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    gap: 10,
  },
  inputLabel: {
    fontFamily: "Poppins_500Medium",
    fontSize: 13,
    color: C.text,
    flex: 1,
  },
  feedbackInput: {
    backgroundColor: C.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: C.cardBorder,
    paddingHorizontal: 14,
    paddingVertical: 10,
    width: 90,
    fontFamily: "Poppins_500Medium",
    fontSize: 14,
    color: C.white,
    textAlign: "center" as const,
  },
  submitBtn: {
    backgroundColor: C.gold,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center" as const,
    marginTop: 20,
  },
  submitBtnText: {
    fontFamily: "Poppins_700Bold",
    fontSize: 15,
    color: C.midnight,
  },
});
