import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Platform,
  ActivityIndicator,
  Image,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons, Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import * as Clipboard from "expo-clipboard";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useProfile } from "@/context/ProfileContext";
import {
  generateBio,
  BioResult,
  getInsightsDoNicho,
  InsightsNicho,
  generateHashtagStrategy,
  HashtagStrategy,
} from "@/lib/content-engine";
import HamburgerButton from "@/components/HamburgerHeader";
import Colors from "@/constants/colors";

const C = Colors.LUMORA;

interface QuickActionProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  sublabel: string;
  colors: [string, string];
  onPress: () => void;
}

function QuickAction({ icon, label, sublabel, colors, onPress }: QuickActionProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.actionCard, pressed && { opacity: 0.85, transform: [{ scale: 0.97 }] }]}
      onPress={() => {
        if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress();
      }}
      testID={`action-${label}`}
    >
      <LinearGradient
        colors={colors}
        style={styles.actionIconBg}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Ionicons name={icon} size={22} color={C.white} />
      </LinearGradient>
      <View style={styles.actionTextArea}>
        <Text style={styles.actionLabel}>{label}</Text>
        <Text style={styles.actionSublabel}>{sublabel}</Text>
      </View>
      <Feather name="chevron-right" size={18} color={C.muted} />
    </Pressable>
  );
}

function TagRow({ items, color }: { items: string[]; color: string }) {
  return (
    <View style={styles.tagRow}>
      {items.map((t, i) => (
        <View key={i} style={[styles.tag, { borderColor: color }]}>
          <Text style={[styles.tagText, { color }]}>{t}</Text>
        </View>
      ))}
    </View>
  );
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { profile, clearProfile } = useProfile();
  const [bio, setBio] = useState<BioResult | null>(null);
  const [bioLoading, setBioLoading] = useState(false);
  const [bioAltIdx, setBioAltIdx] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [insights, setInsights] = useState<InsightsNicho | null>(null);
  const [insightsLoading, setInsightsLoading] = useState(false);
  const [hashtags, setHashtags] = useState<HashtagStrategy | null>(null);
  const [hashtagsLoading, setHashtagsLoading] = useState(false);

  if (!profile) return null;

  const handleBio = () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setBioLoading(true);
    setBioAltIdx(null);
    setTimeout(() => {
      setBio(generateBio(profile));
      setBioLoading(false);
    }, 500);
  };

  const handleCopy = async (text: string) => {
    await Clipboard.setStringAsync(text);
    setCopied(true);
    if (Platform.OS !== "web") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInsights = () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setInsightsLoading(true);
    setTimeout(() => {
      setInsights(getInsightsDoNicho(profile));
      setInsightsLoading(false);
    }, 600);
  };

  const handleHashtags = () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setHashtagsLoading(true);
    setTimeout(() => {
      setHashtags(generateHashtagStrategy(profile));
      setHashtagsLoading(false);
    }, 400);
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
        <View style={styles.headerArea}>
          <HamburgerButton />
          <View style={{ flex: 1 }}>
            <Text style={styles.greeting}>Olá!</Text>
            <Text style={styles.nichoLabel}>{profile.nicho}</Text>
          </View>
          <Pressable
            onPress={async () => {
              await clearProfile();
              router.replace("/onboarding");
            }}
            style={styles.settingsBtn}
          >
            <Ionicons name="settings-outline" size={22} color={C.muted} />
          </Pressable>
        </View>

        <LinearGradient
          colors={[C.gold, C.goldLight]}
          style={styles.heroBanner}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
            <Image 
              source={require('@/assets/images/icon.png')} 
              style={{ width: 48, height: 48, borderRadius: 12, marginRight: 12 }} 
            />
            <Text style={styles.heroTitle}>Lumora</Text>
          </View>
          <Text style={styles.heroSubtitle}>
            Clareza estratégica + execução rápida\n+ foco em vendas
          </Text>
          <View style={styles.heroStats}>
            <View style={styles.heroStat}>
              <Text style={styles.heroStatValue}>5</Text>
              <Text style={styles.heroStatLabel}>Módulos</Text>
            </View>
            <View style={styles.heroDivider} />
            <View style={styles.heroStat}>
              <Text style={styles.heroStatValue}>30</Text>
              <Text style={styles.heroStatLabel}>Dias</Text>
            </View>
            <View style={styles.heroDivider} />
            <View style={styles.heroStat}>
              <Text style={styles.heroStatValue}>4</Text>
              <Text style={styles.heroStatLabel}>Tipos</Text>
            </View>
          </View>
        </LinearGradient>

        <Text style={styles.sectionTitle}>Ações rápidas</Text>

        <QuickAction
          icon="bulb"
          label={`Gerar Estratégia`}
          sublabel="Posicionamento e linha editorial"
          colors={C.gradient.purple}
          onPress={() => router.push("/(tabs)/strategy")}
        />
        <QuickAction
          icon="document-text"
          label={`Criar Conteúdo`}
          sublabel={`Reels, Carrosséis, Stories, Legendas`}
          colors={C.gradient.blue}
          onPress={() => router.push("/(tabs)/content")}
        />
        <QuickAction
          icon="cart"
          label="Motor de Vendas"
          sublabel="Scripts de DM, campanhas, ofertas"
          colors={C.gradient.coral}
          onPress={() => router.push("/(tabs)/sales")}
        />
        <QuickAction
          icon="calendar"
          label={`Calendário 30 dias`}
          sublabel={`Plano de conteúdo automático`}
          colors={C.gradient.gold}
          onPress={() => router.push("/(tabs)/calendar")}
        />

        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Gerador de Bio</Text>
        <Pressable
          onPress={handleBio}
          disabled={bioLoading}
          style={({ pressed }) => [pressed && { opacity: 0.9 }]}
          testID="generate-bio"
        >
          <LinearGradient
            colors={["#10B981", "#34D399"]}
            style={styles.generateBtn}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            {bioLoading ? (
              <ActivityIndicator color={C.white} />
            ) : (
              <>
                <Ionicons name="person" size={18} color={C.white} />
                <Text style={styles.generateBtnText}>
                  {bio ? "Gerar outra bio" : "Gerar Bio para Instagram"}
                </Text>
              </>
            )}
          </LinearGradient>
        </Pressable>

        {bio && (
          <Animated.View entering={FadeInDown.duration(400)}>
            <View style={styles.bioCard}>
              <View style={styles.bioHeader}>
                <Text style={styles.bioLabel}>Sua bio</Text>
                <Pressable onPress={() => handleCopy(bioAltIdx !== null ? bio.alternativas[bioAltIdx] : bio.bio)} style={styles.copyBtn}>
                  <Ionicons name={copied ? "checkmark" : "copy-outline"} size={16} color={copied ? "#10B981" : C.gold} />
                  <Text style={[styles.copyText, copied && { color: "#10B981" }]}>
                    {copied ? "Copiado" : "Copiar"}
                  </Text>
                </Pressable>
              </View>
              <Text style={styles.bioText}>
                {bioAltIdx !== null ? bio.alternativas[bioAltIdx] : bio.bio}
              </Text>
              <View style={styles.bioCta}>
                <Ionicons name="link" size={14} color={C.gold} />
                <Text style={styles.bioCtaText}>CTA sugerido: {bio.cta}</Text>
              </View>

              {bio.alternativas.length > 0 && (
                <>
                  <Text style={styles.altLabel}>Alternativas</Text>
                  {bio.alternativas.map((alt, i) => (
                    <Pressable
                      key={i}
                      style={[styles.altCard, bioAltIdx === i && styles.altCardActive]}
                      onPress={() => setBioAltIdx(bioAltIdx === i ? null : i)}
                    >
                      <Text style={[styles.altText, bioAltIdx === i && { color: C.gold }]} numberOfLines={3}>
                        {alt}
                      </Text>
                    </Pressable>
                  ))}
                </>
              )}

              <Text style={styles.altLabel}>Palavras-chave do nicho</Text>
              <TagRow items={bio.palavrasChave} color={C.teal} />
            </View>
          </Animated.View>
        )}

        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Insights do Nicho</Text>
        <Pressable
          onPress={handleInsights}
          disabled={insightsLoading}
          style={({ pressed }) => [pressed && { opacity: 0.9 }]}
          testID="generate-insights"
        >
          <LinearGradient
            colors={C.gradient.purple}
            style={styles.generateBtn}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            {insightsLoading ? (
              <ActivityIndicator color={C.white} />
            ) : (
              <>
                <Ionicons name="analytics" size={18} color={C.white} />
                <Text style={styles.generateBtnText}>
                  {insights ? "Atualizar insights" : "Analisar meu nicho"}
                </Text>
              </>
            )}
          </LinearGradient>
        </Pressable>

        {insights && (
          <Animated.View entering={FadeInDown.duration(400)}>
            <View style={styles.insightsCard}>
              <View style={styles.insightsRow}>
                <View style={styles.insightMetric}>
                  <Text style={styles.insightValue}>{insights.analise.taxaEngajamento}%</Text>
                  <Text style={styles.insightLabel}>Engajamento</Text>
                </View>
                <View style={styles.insightMetric}>
                  <Text style={styles.insightValue}>{insights.analise.melhorTipo}</Text>
                  <Text style={styles.insightLabel}>Melhor formato</Text>
                </View>
                <View style={styles.insightMetric}>
                  <Text style={styles.insightValue}>{insights.analise.totalPosts}</Text>
                  <Text style={styles.insightLabel}>Posts analisados</Text>
                </View>
              </View>

              <Text style={styles.insightSectionTitle}>Recomendações</Text>
              {insights.recomendacoes.map((r, i) => (
                <View key={i} style={styles.recRow}>
                  <Ionicons name="checkmark-circle" size={16} color="#10B981" />
                  <Text style={styles.recText}>{r}</Text>
                </View>
              ))}

              <Text style={styles.insightSectionTitle}>Melhores horários</Text>
              {insights.melhoresHorarios.slice(0, 3).map((h, i) => (
                <View key={i} style={styles.recRow}>
                  <Ionicons name="time" size={16} color={C.gold} />
                  <Text style={styles.recText}>{h}</Text>
                </View>
              ))}

              <Text style={styles.insightSectionTitle}>Formatos recomendados</Text>
              {insights.formatosRecomendados.slice(0, 3).map((f, i) => (
                <View key={i} style={styles.recRow}>
                  <Ionicons name="videocam" size={16} color={C.purple} />
                  <Text style={styles.recText}>{f}</Text>
                </View>
              ))}
            </View>
          </Animated.View>
        )}

        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Estratégia de Hashtags</Text>
        <Pressable
          onPress={handleHashtags}
          disabled={hashtagsLoading}
          style={({ pressed }) => [pressed && { opacity: 0.9 }]}
          testID="generate-hashtags"
        >
          <LinearGradient
            colors={C.gradient.coral}
            style={styles.generateBtn}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            {hashtagsLoading ? (
              <ActivityIndicator color={C.white} />
            ) : (
              <>
                <Ionicons name="pricetag" size={18} color={C.white} />
                <Text style={styles.generateBtnText}>
                  {hashtags ? "Gerar novas hashtags" : "Gerar Hashtags"}
                </Text>
              </>
            )}
          </LinearGradient>
        </Pressable>

        {hashtags && (
          <Animated.View entering={FadeInDown.duration(400)}>
            <View style={styles.hashtagCard}>
              <HashtagGroup label="Grupo 1 — Nicho" items={hashtags.grupo1_nicho} color={C.gold} />
              <HashtagGroup label={`Grupo 2 — Médio volume`} items={hashtags.grupo2_medio} color={C.teal} />
              <HashtagGroup label="Grupo 3 — Amplo" items={hashtags.grupo3_amplo} color={C.purple} />
              <HashtagGroup label="Grupo 4 — Engajamento" items={hashtags.grupo4_engajamento} color={C.coral} />
              <View style={styles.hashtagTip}>
                <Ionicons name="information-circle" size={16} color={C.gold} />
                <Text style={styles.hashtagTipText}>{hashtags.sugestaoUso}</Text>
              </View>
              <Pressable
                onPress={() => {
                  const all = [
                    ...hashtags.grupo1_nicho,
                    ...hashtags.grupo2_medio,
                    ...hashtags.grupo3_amplo,
                    ...hashtags.grupo4_engajamento,
                  ].join(" ");
                  handleCopy(all);
                }}
                style={styles.copyAllBtn}
              >
                <Ionicons name={copied ? "checkmark" : "copy-outline"} size={16} color={C.midnight} />
                <Text style={styles.copyAllText}>{copied ? "Copiado" : "Copiar todas"}</Text>
              </Pressable>
            </View>
          </Animated.View>
        )}

        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Seu perfil</Text>
        <View style={styles.profileCard}>
          <ProfileRow label="Nicho" value={profile.nicho} />
          <ProfileRow label={`Público`} value={profile.publico} />
          <ProfileRow label="Produto" value={profile.produto} />
          <ProfileRow label="Ticket" value={profile.ticketMedio} />
          <ProfileRow label="Tom" value={profile.tomDeVoz} />
          <ProfileRow label="Objetivo" value={profile.objetivo} />
        </View>
      </ScrollView>
    </View>
  );
}

function HashtagGroup({ label, items, color }: { label: string; items: string[]; color: string }) {
  return (
    <View style={styles.hashtagGroup}>
      <Text style={[styles.hashtagGroupLabel, { color }]}>{label}</Text>
      <View style={styles.tagRow}>
        {items.map((h, i) => (
          <View key={i} style={[styles.hashtagTag, { borderColor: color }]}>
            <Text style={[styles.hashtagTagText, { color }]}>{h}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function ProfileRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.profileRow}>
      <Text style={styles.profileLabel}>{label}</Text>
      <Text style={styles.profileValue} numberOfLines={1}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.midnight },
  scrollContent: { paddingHorizontal: 20 },
  headerArea: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  greeting: {
    fontFamily: "Poppins_700Bold",
    fontSize: 28,
    color: C.text,
  },
  nichoLabel: {
    fontFamily: "Poppins_400Regular",
    fontSize: 14,
    color: C.gold,
    marginTop: 2,
  },
  settingsBtn: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  heroBanner: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 32,
  },
  heroTitle: {
    fontFamily: "Poppins_700Bold",
    fontSize: 32,
    color: C.midnight,
    marginBottom: 4,
  },
  heroSubtitle: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: C.midnight,
    opacity: 0.7,
    marginBottom: 20,
    lineHeight: 20,
  },
  heroStats: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.12)",
    borderRadius: 12,
    padding: 14,
  },
  heroStat: { flex: 1, alignItems: "center" },
  heroStatValue: {
    fontFamily: "Poppins_700Bold",
    fontSize: 22,
    color: C.midnight,
  },
  heroStatLabel: {
    fontFamily: "Poppins_400Regular",
    fontSize: 11,
    color: C.midnight,
    opacity: 0.7,
  },
  heroDivider: {
    width: 1,
    height: 30,
    backgroundColor: "rgba(0,0,0,0.15)",
  },
  sectionTitle: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 18,
    color: C.text,
    marginBottom: 14,
    marginTop: 8,
  },
  actionCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  actionIconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  actionTextArea: { flex: 1, marginLeft: 14 },
  actionLabel: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 15,
    color: C.text,
  },
  actionSublabel: {
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
    color: C.muted,
    marginTop: 2,
  },
  generateBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    paddingVertical: 14,
    gap: 8,
    marginBottom: 12,
  },
  generateBtnText: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 14,
    color: C.white,
  },
  bioCard: {
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: C.cardBorder,
    marginBottom: 8,
  },
  bioHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  bioLabel: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 15,
    color: C.text,
  },
  copyBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: "rgba(240,165,0,0.1)",
  },
  copyText: {
    fontFamily: "Poppins_500Medium",
    fontSize: 12,
    color: C.gold,
  },
  bioText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 14,
    color: C.text,
    lineHeight: 22,
    backgroundColor: "rgba(255,255,255,0.03)",
    borderRadius: 10,
    padding: 14,
    overflow: "hidden",
  },
  bioCta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 12,
    paddingHorizontal: 4,
  },
  bioCtaText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
    color: C.gold,
  },
  altLabel: {
    fontFamily: "Poppins_500Medium",
    fontSize: 13,
    color: C.muted,
    marginTop: 16,
    marginBottom: 8,
  },
  altCard: {
    backgroundColor: "rgba(255,255,255,0.03)",
    borderRadius: 10,
    padding: 12,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  altCardActive: {
    borderColor: C.gold,
    backgroundColor: "rgba(240,165,0,0.05)",
  },
  altText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: C.textSecondary,
    lineHeight: 20,
  },
  tagRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  tag: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tagText: {
    fontFamily: "Poppins_500Medium",
    fontSize: 11,
  },
  insightsCard: {
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: C.cardBorder,
    marginBottom: 8,
  },
  insightsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 16,
    paddingVertical: 8,
    backgroundColor: "rgba(255,255,255,0.03)",
    borderRadius: 12,
  },
  insightMetric: {
    alignItems: "center",
  },
  insightValue: {
    fontFamily: "Poppins_700Bold",
    fontSize: 18,
    color: C.gold,
  },
  insightLabel: {
    fontFamily: "Poppins_400Regular",
    fontSize: 11,
    color: C.muted,
    marginTop: 2,
  },
  insightSectionTitle: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 14,
    color: C.text,
    marginTop: 14,
    marginBottom: 8,
  },
  recRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    marginBottom: 8,
    paddingRight: 4,
  },
  recText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: C.textSecondary,
    lineHeight: 20,
    flex: 1,
  },
  hashtagCard: {
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: C.cardBorder,
    marginBottom: 8,
  },
  hashtagGroup: {
    marginBottom: 14,
  },
  hashtagGroupLabel: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 13,
    marginBottom: 6,
  },
  hashtagTag: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  hashtagTagText: {
    fontFamily: "Poppins_500Medium",
    fontSize: 12,
  },
  hashtagTip: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    backgroundColor: "rgba(240,165,0,0.08)",
    borderRadius: 10,
    padding: 12,
    marginTop: 4,
    marginBottom: 12,
  },
  hashtagTipText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
    color: C.textSecondary,
    lineHeight: 18,
    flex: 1,
  },
  copyAllBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: C.gold,
    borderRadius: 10,
    paddingVertical: 10,
  },
  copyAllText: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 13,
    color: C.midnight,
  },
  profileCard: {
    backgroundColor: C.card,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  profileRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: C.cardBorder,
  },
  profileLabel: {
    fontFamily: "Poppins_500Medium",
    fontSize: 13,
    color: C.muted,
  },
  profileValue: {
    fontFamily: "Poppins_500Medium",
    fontSize: 13,
    color: C.text,
    flex: 1,
    textAlign: "right" as const,
    marginLeft: 16,
  },
});
