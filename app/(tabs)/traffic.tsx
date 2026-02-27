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
import { apiRequest } from "@/lib/query-client";
import HamburgerButton from "@/components/HamburgerHeader";
import Colors from "@/constants/colors";

const C = Colors.LUMORA;

interface TrafficCampaign {
  nome: string;
  objetivo: string;
  faseFunil: string;
  publicos: Array<{
    nome: string;
    tipo: string;
    descricao: string;
    tamanhoEstimado: string;
  }>;
  criativos: Array<{
    formato: string;
    headline: string;
    texto: string;
    cta: string;
    gancho: string;
    dicas: string;
  }>;
  metricas: {
    cpcEstimado: string;
    ctrEsperado: string;
    cpaAlvo: string;
  };
}

interface ABTest {
  elemento: string;
  variacaoA: string;
  variacaoB: string;
  metricaDecisao: string;
  duracaoMinima: string;
}

interface TrafficData {
  plataforma: string;
  estrategiaGeral: string;
  orcamento: {
    diarioMinimo: string;
    diarioIdeal: string;
    faseTesteLimite: string;
    faseEscalaLimite: string;
  };
  campanhas: TrafficCampaign[];
  testesAB: ABTest[];
  otimizacao: {
    regras: string[];
    sinaisEscalar: string[];
    sinaisPausar: string[];
    frequenciaRevisao: string;
  };
  funil: {
    estrategia: string;
    retargeting: Array<{
      publico: string;
      mensagem: string;
      tempo: string;
    }>;
  };
  errosEvitar: string[];
}

const PLATFORMS = [
  { id: "Meta Ads", label: "Meta Ads", icon: "logo-facebook" as const, color: "#1877F2" },
  { id: "Google Ads", label: "Google Ads", icon: "search" as const, color: "#4285F4" },
  { id: "TikTok Ads", label: "TikTok Ads", icon: "musical-notes" as const, color: "#EE1D52" },
];

const FUNNEL_COLORS: Record<string, string> = {
  Topo: C.teal,
  Meio: C.purple,
  Fundo: C.gold,
};

function CampaignCard({ campaign, index }: { campaign: TrafficCampaign; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const funnelColor = FUNNEL_COLORS[campaign.faseFunil] || C.gold;

  return (
    <Animated.View entering={FadeInDown.duration(300).delay(index * 120)}>
      <Pressable
        style={styles.campaignCard}
        onPress={() => {
          if (Platform.OS !== "web") Haptics.selectionAsync();
          setExpanded(!expanded);
        }}
      >
        <View style={styles.campaignHeader}>
          <View style={[styles.campaignIconBg, { backgroundColor: funnelColor + "22" }]}>
            <Ionicons name="megaphone" size={20} color={funnelColor} />
          </View>
          <View style={styles.campaignHeaderText}>
            <View style={styles.campaignTagRow}>
              <View style={[styles.tag, { backgroundColor: funnelColor + "22" }]}>
                <Text style={[styles.tagText, { color: funnelColor }]}>{campaign.faseFunil}</Text>
              </View>
              <View style={[styles.tag, { backgroundColor: C.navy }]}>
                <Text style={[styles.tagText, { color: C.muted }]}>{campaign.objetivo}</Text>
              </View>
            </View>
            <Text style={styles.campaignName}>{campaign.nome}</Text>
          </View>
          <Ionicons
            name={expanded ? "chevron-up" : "chevron-down"}
            size={20}
            color={C.muted}
          />
        </View>

        {expanded && (
          <View style={styles.campaignBody}>
            <View style={[styles.divider, { backgroundColor: funnelColor + "33" }]} />

            <Text style={styles.sectionLabel}>Públicos-alvo</Text>
            {campaign.publicos?.map((p, i) => (
              <View key={i} style={styles.audienceItem}>
                <View style={styles.audienceHeader}>
                  <Ionicons name="people" size={14} color={funnelColor} />
                  <Text style={styles.audienceName}>{p.nome}</Text>
                  <View style={[styles.tag, { backgroundColor: funnelColor + "22" }]}>
                    <Text style={[styles.tagText, { color: funnelColor }]}>{p.tipo}</Text>
                  </View>
                </View>
                <Text style={styles.bodyText}>{p.descricao}</Text>
                <Text style={styles.audienceSize}>Tamanho: {p.tamanhoEstimado}</Text>
              </View>
            ))}

            <Text style={styles.sectionLabel}>Criativos</Text>
            {campaign.criativos?.map((cr, i) => (
              <View key={i} style={styles.creativeItem}>
                <View style={styles.creativeFormatRow}>
                  <View style={[styles.tag, { backgroundColor: C.coral + "22" }]}>
                    <Text style={[styles.tagText, { color: C.coral }]}>{cr.formato}</Text>
                  </View>
                </View>
                <Text style={styles.creativeHeadline}>{cr.headline}</Text>
                <Text style={styles.bodyText}>{cr.texto}</Text>
                <View style={styles.creativeDetail}>
                  <Text style={styles.detailLabel}>Gancho:</Text>
                  <Text style={styles.detailValue}>{cr.gancho}</Text>
                </View>
                <View style={styles.creativeDetail}>
                  <Text style={styles.detailLabel}>CTA:</Text>
                  <Text style={styles.detailValue}>{cr.cta}</Text>
                </View>
                <View style={styles.creativeDetail}>
                  <Text style={styles.detailLabel}>Dicas:</Text>
                  <Text style={styles.detailValue}>{cr.dicas}</Text>
                </View>
              </View>
            ))}

            <Text style={styles.sectionLabel}>Métricas Estimadas</Text>
            <View style={styles.metricsRow}>
              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>CPC</Text>
                <Text style={styles.metricValue}>{campaign.metricas?.cpcEstimado}</Text>
              </View>
              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>CTR</Text>
                <Text style={styles.metricValue}>{campaign.metricas?.ctrEsperado}</Text>
              </View>
              <View style={styles.metricBox}>
                <Text style={styles.metricLabel}>CPA</Text>
                <Text style={styles.metricValue}>{campaign.metricas?.cpaAlvo}</Text>
              </View>
            </View>
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

export default function TrafficScreen() {
  const insets = useSafeAreaInsets();
  const { profile } = useProfile();
  const [data, setData] = useState<TrafficData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState("Meta Ads");
  const [showOptimization, setShowOptimization] = useState(false);
  const [showTests, setShowTests] = useState(false);
  const [showRetargeting, setShowRetargeting] = useState(false);
  const [showErrors, setShowErrors] = useState(false);

  if (!profile) return null;

  const handleGenerate = async () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setLoading(true);
    setError(null);
    try {
      const res = await apiRequest("POST", "/api/ai/traffic", {
        ...profile,
        plataforma: selectedPlatform,
      });
      const result = await res.json();
      if (result.error) throw new Error(result.error);
      setData(result);
    } catch (err: any) {
      console.error("AI Traffic error:", err);
      setError(err?.message || "Erro ao gerar campanha. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  const platformConfig = PLATFORMS.find((p) => p.id === selectedPlatform) || PLATFORMS[0];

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
            <Text style={styles.screenTitle}>Tráfego Pago</Text>
          </View>
        </View>
        <Text style={styles.screenSubtitle}>
          Campanhas, segmentação, criativos e testes A/B para escalar seus resultados
        </Text>

        <Text style={styles.platformLabel}>Plataforma</Text>
        <View style={styles.platformRow}>
          {PLATFORMS.map((p) => (
            <Pressable
              key={p.id}
              style={[
                styles.platformBtn,
                selectedPlatform === p.id && { borderColor: p.color, backgroundColor: p.color + "15" },
              ]}
              onPress={() => {
                if (Platform.OS !== "web") Haptics.selectionAsync();
                setSelectedPlatform(p.id);
              }}
            >
              <Ionicons
                name={p.icon}
                size={18}
                color={selectedPlatform === p.id ? p.color : C.muted}
              />
              <Text
                style={[
                  styles.platformBtnText,
                  selectedPlatform === p.id && { color: p.color },
                ]}
              >
                {p.label}
              </Text>
            </Pressable>
          ))}
        </View>

        {error && (
          <View style={styles.errorBox}>
            <Ionicons name="alert-circle" size={16} color={C.error} />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        <Pressable
          onPress={handleGenerate}
          disabled={loading}
          style={({ pressed }) => [pressed && { opacity: 0.9 }]}
          testID="generate-traffic"
        >
          <LinearGradient
            colors={[platformConfig.color, platformConfig.color + "CC"]}
            style={styles.generateBtn}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            {loading ? (
              <>
                <ActivityIndicator color={C.white} />
                <Text style={styles.generateBtnText}>Criando campanha...</Text>
              </>
            ) : (
              <>
                <Ionicons name="rocket" size={20} color={C.white} />
                <Text style={styles.generateBtnText}>
                  {data ? "Gerar nova campanha" : "Gerar Campanha"}
                </Text>
              </>
            )}
          </LinearGradient>
        </Pressable>

        {data && (
          <View style={styles.resultsArea}>
            <Animated.View entering={FadeInDown.duration(300)}>
              <View style={styles.strategyCard}>
                <Text style={styles.sectionLabel}>Estratégia Geral</Text>
                <Text style={styles.bodyText}>{data.estrategiaGeral}</Text>

                <Text style={[styles.sectionLabel, { marginTop: 14 }]}>Orçamento</Text>
                <View style={styles.budgetGrid}>
                  <View style={styles.budgetItem}>
                    <Text style={styles.budgetLabel}>Diário mínimo</Text>
                    <Text style={styles.budgetValue}>{data.orcamento?.diarioMinimo}</Text>
                  </View>
                  <View style={styles.budgetItem}>
                    <Text style={styles.budgetLabel}>Diário ideal</Text>
                    <Text style={styles.budgetValue}>{data.orcamento?.diarioIdeal}</Text>
                  </View>
                  <View style={styles.budgetItem}>
                    <Text style={styles.budgetLabel}>Fase de teste</Text>
                    <Text style={styles.budgetValue}>{data.orcamento?.faseTesteLimite}</Text>
                  </View>
                  <View style={styles.budgetItem}>
                    <Text style={styles.budgetLabel}>Fase de escala</Text>
                    <Text style={styles.budgetValue}>{data.orcamento?.faseEscalaLimite}</Text>
                  </View>
                </View>
              </View>
            </Animated.View>

            {data.campanhas?.map((campaign, i) => (
              <CampaignCard key={i} campaign={campaign} index={i + 1} />
            ))}

            <Animated.View entering={FadeInDown.duration(300).delay(500)}>
              <Pressable
                style={styles.sectionCard}
                onPress={() => {
                  if (Platform.OS !== "web") Haptics.selectionAsync();
                  setShowTests(!showTests);
                }}
              >
                <View style={styles.sectionCardHeader}>
                  <View style={[styles.campaignIconBg, { backgroundColor: C.gold + "22" }]}>
                    <Ionicons name="flask" size={20} color={C.gold} />
                  </View>
                  <Text style={styles.sectionCardTitle}>Testes A/B</Text>
                  <Ionicons
                    name={showTests ? "chevron-up" : "chevron-down"}
                    size={20}
                    color={C.muted}
                  />
                </View>
                {showTests && (
                  <View style={styles.sectionCardBody}>
                    <View style={[styles.divider, { backgroundColor: C.gold + "33" }]} />
                    {data.testesAB?.map((test, i) => (
                      <View key={i} style={styles.testItem}>
                        <Text style={styles.testElement}>{test.elemento}</Text>
                        <View style={styles.testVariations}>
                          <View style={[styles.variationBox, { borderColor: C.teal + "55" }]}>
                            <Text style={[styles.variationLabel, { color: C.teal }]}>A</Text>
                            <Text style={styles.variationText}>{test.variacaoA}</Text>
                          </View>
                          <Text style={styles.vsText}>vs</Text>
                          <View style={[styles.variationBox, { borderColor: C.coral + "55" }]}>
                            <Text style={[styles.variationLabel, { color: C.coral }]}>B</Text>
                            <Text style={styles.variationText}>{test.variacaoB}</Text>
                          </View>
                        </View>
                        <Text style={styles.detailValue}>
                          Métrica: {test.metricaDecisao} | Duração: {test.duracaoMinima}
                        </Text>
                      </View>
                    ))}
                  </View>
                )}
              </Pressable>
            </Animated.View>

            <Animated.View entering={FadeInDown.duration(300).delay(600)}>
              <Pressable
                style={styles.sectionCard}
                onPress={() => {
                  if (Platform.OS !== "web") Haptics.selectionAsync();
                  setShowOptimization(!showOptimization);
                }}
              >
                <View style={styles.sectionCardHeader}>
                  <View style={[styles.campaignIconBg, { backgroundColor: C.success + "22" }]}>
                    <Ionicons name="pulse" size={20} color={C.success} />
                  </View>
                  <Text style={styles.sectionCardTitle}>Otimização</Text>
                  <Ionicons
                    name={showOptimization ? "chevron-up" : "chevron-down"}
                    size={20}
                    color={C.muted}
                  />
                </View>
                {showOptimization && (
                  <View style={styles.sectionCardBody}>
                    <View style={[styles.divider, { backgroundColor: C.success + "33" }]} />

                    <Text style={styles.miniLabel}>Regras de Otimização</Text>
                    {data.otimizacao?.regras?.map((r, i) => (
                      <View key={i} style={styles.bulletRow}>
                        <Ionicons name="checkmark-circle" size={14} color={C.success} />
                        <Text style={styles.bulletText}>{r}</Text>
                      </View>
                    ))}

                    <Text style={styles.miniLabel}>Sinais para Escalar</Text>
                    {data.otimizacao?.sinaisEscalar?.map((s, i) => (
                      <View key={i} style={styles.bulletRow}>
                        <Ionicons name="arrow-up-circle" size={14} color={C.teal} />
                        <Text style={styles.bulletText}>{s}</Text>
                      </View>
                    ))}

                    <Text style={styles.miniLabel}>Sinais para Pausar</Text>
                    {data.otimizacao?.sinaisPausar?.map((s, i) => (
                      <View key={i} style={styles.bulletRow}>
                        <Ionicons name="pause-circle" size={14} color={C.coral} />
                        <Text style={styles.bulletText}>{s}</Text>
                      </View>
                    ))}

                    <Text style={styles.reviewNote}>
                      Revisão: {data.otimizacao?.frequenciaRevisao}
                    </Text>
                  </View>
                )}
              </Pressable>
            </Animated.View>

            <Animated.View entering={FadeInDown.duration(300).delay(700)}>
              <Pressable
                style={styles.sectionCard}
                onPress={() => {
                  if (Platform.OS !== "web") Haptics.selectionAsync();
                  setShowRetargeting(!showRetargeting);
                }}
              >
                <View style={styles.sectionCardHeader}>
                  <View style={[styles.campaignIconBg, { backgroundColor: C.purple + "22" }]}>
                    <Ionicons name="repeat" size={20} color={C.purple} />
                  </View>
                  <Text style={styles.sectionCardTitle}>Retargeting</Text>
                  <Ionicons
                    name={showRetargeting ? "chevron-up" : "chevron-down"}
                    size={20}
                    color={C.muted}
                  />
                </View>
                {showRetargeting && (
                  <View style={styles.sectionCardBody}>
                    <View style={[styles.divider, { backgroundColor: C.purple + "33" }]} />
                    <Text style={styles.bodyText}>{data.funil?.estrategia}</Text>
                    {data.funil?.retargeting?.map((r, i) => (
                      <View key={i} style={styles.retargetItem}>
                        <Text style={styles.retargetAudience}>{r.publico}</Text>
                        <Text style={styles.bodyText}>{r.mensagem}</Text>
                        <Text style={styles.detailValue}>Janela: {r.tempo}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </Pressable>
            </Animated.View>

            <Animated.View entering={FadeInDown.duration(300).delay(800)}>
              <Pressable
                style={styles.sectionCard}
                onPress={() => {
                  if (Platform.OS !== "web") Haptics.selectionAsync();
                  setShowErrors(!showErrors);
                }}
              >
                <View style={styles.sectionCardHeader}>
                  <View style={[styles.campaignIconBg, { backgroundColor: C.error + "22" }]}>
                    <Ionicons name="warning" size={20} color={C.error} />
                  </View>
                  <Text style={styles.sectionCardTitle}>Erros para Evitar</Text>
                  <Ionicons
                    name={showErrors ? "chevron-up" : "chevron-down"}
                    size={20}
                    color={C.muted}
                  />
                </View>
                {showErrors && (
                  <View style={styles.sectionCardBody}>
                    <View style={[styles.divider, { backgroundColor: C.error + "33" }]} />
                    {data.errosEvitar?.map((e, i) => (
                      <View key={i} style={styles.bulletRow}>
                        <Ionicons name="close-circle" size={14} color={C.error} />
                        <Text style={styles.bulletText}>{e}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </Pressable>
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
    marginBottom: 20,
    lineHeight: 22,
  },
  platformLabel: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 14,
    color: C.text,
    marginBottom: 10,
  },
  platformRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 20,
  },
  platformBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: C.cardBorder,
    backgroundColor: C.card,
  },
  platformBtnText: {
    fontFamily: "Poppins_500Medium",
    fontSize: 11,
    color: C.muted,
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
  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: C.error + "15",
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: C.error + "33",
  },
  errorText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: C.error,
    flex: 1,
  },
  resultsArea: { gap: 12 },
  strategyCard: {
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  campaignCard: {
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  campaignHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  campaignIconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  campaignHeaderText: { flex: 1, marginLeft: 14 },
  campaignTagRow: {
    flexDirection: "row",
    gap: 6,
    marginBottom: 4,
  },
  tag: {
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  tagText: {
    fontFamily: "Poppins_500Medium",
    fontSize: 10,
    textTransform: "uppercase" as const,
    letterSpacing: 0.3,
  },
  campaignName: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 15,
    color: C.text,
  },
  campaignBody: { marginTop: 14 },
  divider: { height: 1, marginBottom: 14 },
  sectionLabel: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 14,
    color: C.text,
    marginBottom: 8,
  },
  bodyText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: C.textSecondary,
    lineHeight: 22,
  },
  audienceItem: {
    backgroundColor: C.midnight + "88",
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
  },
  audienceHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 6,
  },
  audienceName: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 13,
    color: C.text,
    flex: 1,
  },
  audienceSize: {
    fontFamily: "Poppins_400Regular",
    fontSize: 11,
    color: C.muted,
    marginTop: 4,
  },
  creativeItem: {
    backgroundColor: C.midnight + "88",
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
  },
  creativeFormatRow: { marginBottom: 6 },
  creativeHeadline: {
    fontFamily: "Poppins_700Bold",
    fontSize: 16,
    color: C.text,
    marginBottom: 4,
  },
  creativeDetail: {
    flexDirection: "row",
    gap: 6,
    marginTop: 6,
  },
  detailLabel: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 12,
    color: C.muted,
  },
  detailValue: {
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
    color: C.textSecondary,
    flex: 1,
    lineHeight: 18,
  },
  metricsRow: {
    flexDirection: "row",
    gap: 10,
  },
  metricBox: {
    flex: 1,
    backgroundColor: C.midnight + "88",
    borderRadius: 12,
    padding: 12,
    alignItems: "center",
  },
  metricLabel: {
    fontFamily: "Poppins_500Medium",
    fontSize: 11,
    color: C.muted,
    marginBottom: 4,
  },
  metricValue: {
    fontFamily: "Poppins_700Bold",
    fontSize: 14,
    color: C.gold,
  },
  sectionCard: {
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  sectionCardHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  sectionCardTitle: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 15,
    color: C.text,
    flex: 1,
    marginLeft: 14,
  },
  sectionCardBody: { marginTop: 14 },
  miniLabel: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 12,
    color: C.text,
    marginTop: 12,
    marginBottom: 6,
  },
  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    marginBottom: 4,
  },
  bulletText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: C.textSecondary,
    flex: 1,
    lineHeight: 20,
  },
  reviewNote: {
    fontFamily: "Poppins_500Medium",
    fontSize: 12,
    color: C.gold,
    marginTop: 12,
  },
  testItem: {
    backgroundColor: C.midnight + "88",
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
  },
  testElement: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 14,
    color: C.text,
    marginBottom: 8,
  },
  testVariations: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  variationBox: {
    flex: 1,
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
  },
  variationLabel: {
    fontFamily: "Poppins_700Bold",
    fontSize: 12,
    marginBottom: 2,
  },
  variationText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
    color: C.textSecondary,
    lineHeight: 18,
  },
  vsText: {
    fontFamily: "Poppins_700Bold",
    fontSize: 12,
    color: C.muted,
  },
  retargetItem: {
    backgroundColor: C.midnight + "88",
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    marginTop: 8,
  },
  retargetAudience: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 13,
    color: C.purple,
    marginBottom: 4,
  },
  budgetGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  budgetItem: {
    width: "47%",
    backgroundColor: C.midnight + "88",
    borderRadius: 12,
    padding: 12,
  },
  budgetLabel: {
    fontFamily: "Poppins_400Regular",
    fontSize: 11,
    color: C.muted,
    marginBottom: 4,
  },
  budgetValue: {
    fontFamily: "Poppins_700Bold",
    fontSize: 14,
    color: C.gold,
  },
});
