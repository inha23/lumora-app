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

interface FunnelStage {
  objetivo: string;
  estrategia: string;
  conteudos?: Array<{
    tipo: string;
    tema: string;
    gancho: string;
    objetivo: string;
    cta: string;
  }>;
  sequenciaEmail?: Array<{
    dia: number;
    assunto: string;
    corpo: string;
    objetivo: string;
  }>;
  oferta?: {
    headline: string;
    subheadline: string;
    beneficios: string[];
    objecoes: Array<{ objecao: string; resposta: string }>;
    garantia: string;
    urgencia: string;
    preco: string;
  };
  metricas: string[];
}

interface WhatsAppScript {
  cenario: string;
  titulo: string;
  mensagens: string[];
}

interface FollowUpItem {
  dia: number;
  canal: string;
  mensagem: string;
  objetivo: string;
}

interface FunnelData {
  funil: {
    topo: FunnelStage;
    meio: FunnelStage;
    fundo: FunnelStage;
  };
  scriptsWhatsApp: WhatsAppScript[];
  paginaVendas: {
    headline: string;
    subheadline: string;
    secoes: Array<{ titulo: string; conteudo: string }>;
    ctaPrincipal: string;
  };
  followUp: {
    estrategia: string;
    sequencia: FollowUpItem[];
  };
  upsell: {
    estrategia: string;
    ofertas: Array<{ produto: string; momento: string; argumento: string }>;
  };
}

const STAGE_CONFIG = {
  topo: { label: "Topo do Funil", subtitle: "Atração", color: C.teal, icon: "eye" as const },
  meio: { label: "Meio do Funil", subtitle: "Nutrição", color: C.purple, icon: "school" as const },
  fundo: { label: "Fundo do Funil", subtitle: "Conversão", color: C.gold, icon: "card" as const },
};

function FunnelStageCard({
  stage,
  data,
  index,
}: {
  stage: "topo" | "meio" | "fundo";
  data: FunnelStage;
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const config = STAGE_CONFIG[stage];

  return (
    <Animated.View entering={FadeInDown.duration(300).delay(index * 120)}>
      <Pressable
        style={styles.stageCard}
        onPress={() => {
          if (Platform.OS !== "web") Haptics.selectionAsync();
          setExpanded(!expanded);
        }}
      >
        <View style={styles.stageHeader}>
          <View style={[styles.stageIconBg, { backgroundColor: config.color + "22" }]}>
            <Ionicons name={config.icon} size={22} color={config.color} />
          </View>
          <View style={styles.stageHeaderText}>
            <Text style={[styles.stageLabel, { color: config.color }]}>{config.subtitle}</Text>
            <Text style={styles.stageTitle}>{config.label}</Text>
          </View>
          <Ionicons
            name={expanded ? "chevron-up" : "chevron-down"}
            size={20}
            color={C.muted}
          />
        </View>

        <Text style={styles.stageObjective}>{data.objetivo}</Text>

        {expanded && (
          <View style={styles.stageBody}>
            <View style={[styles.divider, { backgroundColor: config.color + "33" }]} />

            <Text style={styles.sectionLabel}>Estratégia</Text>
            <Text style={styles.bodyText}>{data.estrategia}</Text>

            {data.conteudos && data.conteudos.length > 0 && (
              <>
                <Text style={styles.sectionLabel}>Conteúdos</Text>
                {data.conteudos.map((c, i) => (
                  <View key={i} style={styles.contentItem}>
                    <View style={styles.contentTypeRow}>
                      <View style={[styles.contentTypeBadge, { backgroundColor: config.color + "22" }]}>
                        <Text style={[styles.contentTypeText, { color: config.color }]}>{c.tipo}</Text>
                      </View>
                    </View>
                    <Text style={styles.contentTheme}>{c.tema}</Text>
                    <Text style={styles.contentDetail}>Gancho: {c.gancho}</Text>
                    <Text style={styles.contentDetail}>CTA: {c.cta}</Text>
                  </View>
                ))}
              </>
            )}

            {data.sequenciaEmail && data.sequenciaEmail.length > 0 && (
              <>
                <Text style={styles.sectionLabel}>Sequência de E-mail</Text>
                {data.sequenciaEmail.map((e, i) => (
                  <View key={i} style={styles.emailItem}>
                    <View style={styles.emailDayBadge}>
                      <Text style={styles.emailDayText}>Dia {e.dia}</Text>
                    </View>
                    <Text style={styles.emailSubject}>{e.assunto}</Text>
                    <Text style={styles.bodyText}>{e.corpo}</Text>
                  </View>
                ))}
              </>
            )}

            {data.oferta && (
              <>
                <Text style={styles.sectionLabel}>Oferta</Text>
                <View style={styles.ofertaBox}>
                  <Text style={styles.ofertaHeadline}>{data.oferta.headline}</Text>
                  <Text style={styles.ofertaSub}>{data.oferta.subheadline}</Text>

                  <Text style={styles.miniLabel}>Benefícios</Text>
                  {data.oferta.beneficios?.map((b, i) => (
                    <View key={i} style={styles.bulletRow}>
                      <Ionicons name="checkmark-circle" size={14} color={C.success} />
                      <Text style={styles.bulletText}>{b}</Text>
                    </View>
                  ))}

                  {data.oferta.objecoes && data.oferta.objecoes.length > 0 && (
                    <>
                      <Text style={styles.miniLabel}>Quebra de Objeções</Text>
                      {data.oferta.objecoes.map((o, i) => (
                        <View key={i} style={styles.objectionItem}>
                          <Text style={styles.objectionQ}>{o.objecao}</Text>
                          <Text style={styles.objectionA}>{o.resposta}</Text>
                        </View>
                      ))}
                    </>
                  )}

                  <Text style={styles.miniLabel}>Garantia</Text>
                  <Text style={styles.bodyText}>{data.oferta.garantia}</Text>

                  <Text style={styles.miniLabel}>Urgência</Text>
                  <Text style={styles.bodyText}>{data.oferta.urgencia}</Text>
                </View>
              </>
            )}

            <Text style={styles.sectionLabel}>Métricas</Text>
            {data.metricas?.map((m, i) => (
              <View key={i} style={styles.bulletRow}>
                <Ionicons name="stats-chart" size={13} color={config.color} />
                <Text style={styles.bulletText}>{m}</Text>
              </View>
            ))}
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

function WhatsAppSection({ scripts }: { scripts: WhatsAppScript[] }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Animated.View entering={FadeInDown.duration(300).delay(400)}>
      <Pressable
        style={styles.sectionCard}
        onPress={() => {
          if (Platform.OS !== "web") Haptics.selectionAsync();
          setExpanded(!expanded);
        }}
      >
        <View style={styles.stageHeader}>
          <View style={[styles.stageIconBg, { backgroundColor: "#25D36622" }]}>
            <Ionicons name="logo-whatsapp" size={22} color="#25D366" />
          </View>
          <View style={styles.stageHeaderText}>
            <Text style={[styles.stageLabel, { color: "#25D366" }]}>Automação</Text>
            <Text style={styles.stageTitle}>Scripts de WhatsApp</Text>
          </View>
          <Ionicons
            name={expanded ? "chevron-up" : "chevron-down"}
            size={20}
            color={C.muted}
          />
        </View>

        {expanded && (
          <View style={styles.stageBody}>
            <View style={[styles.divider, { backgroundColor: "#25D36633" }]} />
            {scripts.map((s, i) => (
              <View key={i} style={styles.scriptItem}>
                <View style={styles.scriptHeader}>
                  <View style={[styles.contentTypeBadge, { backgroundColor: "#25D36622" }]}>
                    <Text style={[styles.contentTypeText, { color: "#25D366" }]}>{s.cenario}</Text>
                  </View>
                </View>
                <Text style={styles.scriptTitle}>{s.titulo}</Text>
                {s.mensagens?.map((msg, j) => (
                  <View key={j} style={styles.msgBubble}>
                    <Text style={styles.msgText}>{msg}</Text>
                  </View>
                ))}
              </View>
            ))}
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

function SalesPageSection({ data }: { data: FunnelData["paginaVendas"] }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Animated.View entering={FadeInDown.duration(300).delay(500)}>
      <Pressable
        style={styles.sectionCard}
        onPress={() => {
          if (Platform.OS !== "web") Haptics.selectionAsync();
          setExpanded(!expanded);
        }}
      >
        <View style={styles.stageHeader}>
          <View style={[styles.stageIconBg, { backgroundColor: C.coral + "22" }]}>
            <Ionicons name="document-text" size={22} color={C.coral} />
          </View>
          <View style={styles.stageHeaderText}>
            <Text style={[styles.stageLabel, { color: C.coral }]}>Copy</Text>
            <Text style={styles.stageTitle}>Página de Vendas</Text>
          </View>
          <Ionicons
            name={expanded ? "chevron-up" : "chevron-down"}
            size={20}
            color={C.muted}
          />
        </View>

        {expanded && (
          <View style={styles.stageBody}>
            <View style={[styles.divider, { backgroundColor: C.coral + "33" }]} />
            <Text style={styles.ofertaHeadline}>{data.headline}</Text>
            <Text style={styles.ofertaSub}>{data.subheadline}</Text>
            {data.secoes?.map((s, i) => (
              <View key={i} style={styles.pageSection}>
                <Text style={styles.pageSectionTitle}>{s.titulo}</Text>
                <Text style={styles.bodyText}>{s.conteudo}</Text>
              </View>
            ))}
            <View style={styles.ctaBox}>
              <Text style={styles.ctaText}>{data.ctaPrincipal}</Text>
            </View>
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

function FollowUpSection({ data }: { data: FunnelData["followUp"] }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Animated.View entering={FadeInDown.duration(300).delay(600)}>
      <Pressable
        style={styles.sectionCard}
        onPress={() => {
          if (Platform.OS !== "web") Haptics.selectionAsync();
          setExpanded(!expanded);
        }}
      >
        <View style={styles.stageHeader}>
          <View style={[styles.stageIconBg, { backgroundColor: C.purple + "22" }]}>
            <Ionicons name="timer" size={22} color={C.purple} />
          </View>
          <View style={styles.stageHeaderText}>
            <Text style={[styles.stageLabel, { color: C.purple }]}>Automação</Text>
            <Text style={styles.stageTitle}>Follow-up</Text>
          </View>
          <Ionicons
            name={expanded ? "chevron-up" : "chevron-down"}
            size={20}
            color={C.muted}
          />
        </View>

        {expanded && (
          <View style={styles.stageBody}>
            <View style={[styles.divider, { backgroundColor: C.purple + "33" }]} />
            <Text style={styles.bodyText}>{data.estrategia}</Text>
            {data.sequencia?.map((f, i) => (
              <View key={i} style={styles.followUpItem}>
                <View style={styles.followUpDayRow}>
                  <View style={styles.emailDayBadge}>
                    <Text style={styles.emailDayText}>Dia {f.dia}</Text>
                  </View>
                  <View style={[styles.contentTypeBadge, { backgroundColor: C.purple + "22" }]}>
                    <Text style={[styles.contentTypeText, { color: C.purple }]}>{f.canal}</Text>
                  </View>
                </View>
                <Text style={styles.contentTheme}>{f.mensagem}</Text>
                <Text style={styles.contentDetail}>{f.objetivo}</Text>
              </View>
            ))}
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

function UpsellSection({ data }: { data: FunnelData["upsell"] }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Animated.View entering={FadeInDown.duration(300).delay(700)}>
      <Pressable
        style={styles.sectionCard}
        onPress={() => {
          if (Platform.OS !== "web") Haptics.selectionAsync();
          setExpanded(!expanded);
        }}
      >
        <View style={styles.stageHeader}>
          <View style={[styles.stageIconBg, { backgroundColor: C.gold + "22" }]}>
            <Ionicons name="trending-up" size={22} color={C.gold} />
          </View>
          <View style={styles.stageHeaderText}>
            <Text style={[styles.stageLabel, { color: C.gold }]}>Receita</Text>
            <Text style={styles.stageTitle}>Upsell</Text>
          </View>
          <Ionicons
            name={expanded ? "chevron-up" : "chevron-down"}
            size={20}
            color={C.muted}
          />
        </View>

        {expanded && (
          <View style={styles.stageBody}>
            <View style={[styles.divider, { backgroundColor: C.gold + "33" }]} />
            <Text style={styles.bodyText}>{data.estrategia}</Text>
            {data.ofertas?.map((o, i) => (
              <View key={i} style={styles.upsellItem}>
                <Text style={styles.contentTheme}>{o.produto}</Text>
                <Text style={styles.contentDetail}>Momento: {o.momento}</Text>
                <Text style={styles.bodyText}>{o.argumento}</Text>
              </View>
            ))}
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

export default function FunnelScreen() {
  const insets = useSafeAreaInsets();
  const { profile } = useProfile();
  const [data, setData] = useState<FunnelData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!profile) return null;

  const handleGenerate = async () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setLoading(true);
    setError(null);
    try {
      const res = await apiRequest("POST", "/api/ai/funnel", profile);
      const result = await res.json();
      if (result.error) throw new Error(result.error);
      setData(result);
    } catch (err: any) {
      console.error("AI Funnel error:", err);
      setError(err?.message || "Erro ao gerar funil. Tente novamente.");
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
            <Text style={styles.screenTitle}>Funil de Vendas</Text>
          </View>
        </View>
        <Text style={styles.screenSubtitle}>
          Funil completo: atração, nutrição, conversão, scripts de WhatsApp, página de vendas e follow-up
        </Text>

        {!data && (
          <View style={styles.funnelPreview}>
            <View style={[styles.funnelBar, { width: "100%", backgroundColor: C.teal + "33" }]}>
              <Ionicons name="eye" size={16} color={C.teal} />
              <Text style={[styles.funnelBarText, { color: C.teal }]}>Topo — Atração</Text>
            </View>
            <View style={[styles.funnelBar, { width: "75%", backgroundColor: C.purple + "33" }]}>
              <Ionicons name="school" size={16} color={C.purple} />
              <Text style={[styles.funnelBarText, { color: C.purple }]}>Meio — Nutrição</Text>
            </View>
            <View style={[styles.funnelBar, { width: "50%", backgroundColor: C.gold + "33" }]}>
              <Ionicons name="card" size={16} color={C.gold} />
              <Text style={[styles.funnelBarText, { color: C.gold }]}>Fundo — Conversão</Text>
            </View>
          </View>
        )}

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
          testID="generate-funnel"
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
                <Text style={styles.generateBtnText}>Construindo funil...</Text>
              </>
            ) : (
              <>
                <Ionicons name="git-network" size={20} color={C.white} />
                <Text style={styles.generateBtnText}>
                  {data ? "Gerar novo funil" : "Gerar Funil Completo"}
                </Text>
              </>
            )}
          </LinearGradient>
        </Pressable>

        {data && (
          <View style={styles.resultsArea}>
            <FunnelStageCard stage="topo" data={data.funil.topo} index={0} />
            <FunnelStageCard stage="meio" data={data.funil.meio} index={1} />
            <FunnelStageCard stage="fundo" data={data.funil.fundo} index={2} />
            {data.scriptsWhatsApp && <WhatsAppSection scripts={data.scriptsWhatsApp} />}
            {data.paginaVendas && <SalesPageSection data={data.paginaVendas} />}
            {data.followUp && <FollowUpSection data={data.followUp} />}
            {data.upsell && <UpsellSection data={data.upsell} />}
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
  funnelPreview: {
    alignItems: "center",
    gap: 8,
    marginBottom: 24,
  },
  funnelBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  funnelBarText: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 13,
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
  stageCard: {
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  sectionCard: {
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  stageHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  stageIconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  stageHeaderText: { flex: 1, marginLeft: 14 },
  stageLabel: {
    fontFamily: "Poppins_500Medium",
    fontSize: 11,
    textTransform: "uppercase" as const,
    letterSpacing: 0.5,
  },
  stageTitle: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 15,
    color: C.text,
    marginTop: 2,
  },
  stageObjective: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: C.muted,
    marginTop: 10,
    lineHeight: 20,
  },
  stageBody: { marginTop: 14 },
  divider: { height: 1, marginBottom: 14 },
  sectionLabel: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 14,
    color: C.text,
    marginBottom: 8,
    marginTop: 14,
  },
  bodyText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: C.textSecondary,
    lineHeight: 22,
  },
  contentItem: {
    backgroundColor: C.midnight + "88",
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
  },
  contentTypeRow: { flexDirection: "row", marginBottom: 6 },
  contentTypeBadge: {
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  contentTypeText: {
    fontFamily: "Poppins_500Medium",
    fontSize: 11,
  },
  contentTheme: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 14,
    color: C.text,
    marginBottom: 4,
  },
  contentDetail: {
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
    color: C.muted,
    lineHeight: 18,
  },
  emailItem: {
    backgroundColor: C.midnight + "88",
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
  },
  emailDayBadge: {
    backgroundColor: C.navy,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignSelf: "flex-start",
    marginBottom: 6,
  },
  emailDayText: {
    fontFamily: "Poppins_500Medium",
    fontSize: 11,
    color: C.gold,
  },
  emailSubject: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 14,
    color: C.text,
    marginBottom: 4,
  },
  ofertaBox: {
    backgroundColor: C.midnight + "88",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: C.gold + "33",
  },
  ofertaHeadline: {
    fontFamily: "Poppins_700Bold",
    fontSize: 18,
    color: C.gold,
    marginBottom: 4,
  },
  ofertaSub: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: C.textSecondary,
    marginBottom: 12,
    lineHeight: 20,
  },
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
  objectionItem: {
    backgroundColor: C.deepBlue,
    borderRadius: 10,
    padding: 12,
    marginBottom: 6,
  },
  objectionQ: {
    fontFamily: "Poppins_500Medium",
    fontSize: 13,
    color: C.coral,
    marginBottom: 4,
  },
  objectionA: {
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
    color: C.textSecondary,
    lineHeight: 18,
  },
  scriptItem: {
    backgroundColor: C.midnight + "88",
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  scriptHeader: { flexDirection: "row", marginBottom: 6 },
  scriptTitle: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 14,
    color: C.text,
    marginBottom: 8,
  },
  msgBubble: {
    backgroundColor: "#25D366" + "18",
    borderRadius: 12,
    borderTopLeftRadius: 4,
    padding: 12,
    marginBottom: 6,
  },
  msgText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: C.textSecondary,
    lineHeight: 20,
  },
  pageSection: {
    marginBottom: 12,
  },
  pageSectionTitle: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 14,
    color: C.text,
    marginBottom: 4,
  },
  ctaBox: {
    backgroundColor: C.coral + "22",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginTop: 8,
  },
  ctaText: {
    fontFamily: "Poppins_700Bold",
    fontSize: 16,
    color: C.coral,
  },
  followUpItem: {
    backgroundColor: C.midnight + "88",
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
  },
  followUpDayRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 6,
  },
  upsellItem: {
    backgroundColor: C.midnight + "88",
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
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
});
