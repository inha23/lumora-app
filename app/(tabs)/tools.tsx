import React, { useState, useRef } from "react";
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

type ToolMode = "viral" | "compliance" | "competitor" | "import" | null;

function ToolCard({
  icon,
  title,
  desc,
  color,
  onPress,
  index,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  desc: string;
  color: string;
  onPress: () => void;
  index: number;
}) {
  return (
    <Animated.View entering={FadeInDown.duration(300).delay(index * 80)}>
      <Pressable
        style={styles.toolCard}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          onPress();
        }}
      >
        <View style={[styles.toolIcon, { backgroundColor: color + "20" }]}>
          <Ionicons name={icon} size={24} color={color} />
        </View>
        <View style={styles.toolInfo}>
          <Text style={styles.toolTitle}>{title}</Text>
          <Text style={styles.toolDesc}>{desc}</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={C.mutedDark} />
      </Pressable>
    </Animated.View>
  );
}

function ScoreBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <View style={styles.scoreRow}>
      <Text style={styles.scoreLabel}>{label}</Text>
      <View style={styles.scoreTrack}>
        <View style={[styles.scoreFill, { width: `${Math.min(value, 100)}%`, backgroundColor: color }]} />
      </View>
      <Text style={[styles.scoreValue, { color }]}>{value}</Text>
    </View>
  );
}

function ViralTool({ profile, onBack }: { profile: any; onBack: () => void }) {
  const [conteudo, setConteudo] = useState("");
  const [tipo, setTipo] = useState("Reel");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const tipos = ["Reel", "Carrossel", "Story", "Legenda"];

  const handleAnalyze = async () => {
    if (!conteudo.trim()) return Alert.alert("", "Cole o conteúdo para analisar.");
    setLoading(true);
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      const res = await apiRequest("POST", "/api/ai/viral-score", {
        profile,
        conteudo,
        tipo,
      });
      const data = await res.json();
      setResult(data);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (err) {
      Alert.alert("Erro", "Não foi possível analisar o conteúdo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.toolSection}>
      <Pressable style={styles.backBtn} onPress={onBack}>
        <Ionicons name="arrow-back" size={20} color={C.gold} />
        <Text style={styles.backText}>Voltar</Text>
      </Pressable>

      <Text style={styles.toolSectionTitle}>Preditor de Viral</Text>
      <Text style={styles.toolSectionDesc}>
        Analise seu conteúdo ANTES de postar e descubra o potencial de viralidade
      </Text>

      <View style={styles.tipoRow}>
        {tipos.map((t) => (
          <Pressable
            key={t}
            style={[styles.tipoBtn, tipo === t && styles.tipoBtnActive]}
            onPress={() => setTipo(t)}
          >
            <Text style={[styles.tipoBtnText, tipo === t && styles.tipoBtnTextActive]}>{t}</Text>
          </Pressable>
        ))}
      </View>

      <TextInput
        style={styles.contentInput}
        placeholder="Cole seu conteúdo aqui (gancho, roteiro, legenda...)"
        placeholderTextColor={C.mutedDark}
        multiline
        value={conteudo}
        onChangeText={setConteudo}
        textAlignVertical="top"
      />

      <Pressable
        style={[styles.analyzeBtn, loading && { opacity: 0.6 }]}
        onPress={handleAnalyze}
        disabled={loading}
      >
        {loading ? (
          <>
            <ActivityIndicator color={C.midnight} />
            <Text style={styles.analyzeBtnText}>Lumora analisando...</Text>
          </>
        ) : (
          <>
            <Ionicons name="flash" size={18} color={C.midnight} />
            <Text style={styles.analyzeBtnText}>Analisar Potencial Viral</Text>
          </>
        )}
      </Pressable>

      {result && (
        <Animated.View entering={FadeInDown.duration(400)}>
          <View style={styles.resultCard}>
            <View style={styles.viralScoreWrap}>
              <Text style={styles.viralScoreNum}>{result.scoreViral}</Text>
              <Text style={styles.viralScoreLabel}>Score Viral</Text>
              <View style={[styles.classifBadge, { backgroundColor: getClassifColor(result.classificacao) + "20" }]}>
                <Text style={[styles.classifText, { color: getClassifColor(result.classificacao) }]}>
                  {result.classificacao}
                </Text>
              </View>
            </View>

            {result.scores && (
              <View style={styles.scoresWrap}>
                <ScoreBar label="Gancho" value={result.scores.gancho} color={C.coral} />
                <ScoreBar label="Emoção"  value={result.scores.emocao} color={C.purple} />
                <ScoreBar label="Compartilhar" value={result.scores.compartilhabilidade} color={C.teal} />
                <ScoreBar label="Salvar" value={result.scores.salvabilidade} color={C.gold} />
                <ScoreBar label="Tendência"  value={result.scores.tendencia} color={C.success} />
                <ScoreBar label="Formato" value={result.scores.formato} color="#3B82F6" />
                <ScoreBar label="CTA" value={result.scores.cta} color={C.coralLight} />
                <ScoreBar label="Original" value={result.scores.originalidade} color={C.purpleLight} />
              </View>
            )}

            {result.pontosFortesTexto && (
              <View style={styles.infoBlock}>
                <Text style={styles.infoBlockTitle}>Pontos Fortes</Text>
                <Text style={styles.infoBlockText}>{result.pontosFortesTexto}</Text>
              </View>
            )}

            {result.pontosAMelhorar && (
              <View style={styles.infoBlock}>
                <Text style={styles.infoBlockTitle}>Pontos a Melhorar</Text>
                {result.pontosAMelhorar.map((p: string, i: number) => (
                  <View key={i} style={styles.bulletRow}>
                    <Ionicons name="alert-circle" size={14} color={C.gold} />
                    <Text style={styles.bulletText}>{p}</Text>
                  </View>
                ))}
              </View>
            )}

            {result.previsaoEngajamento && (
              <View style={styles.infoBlock}>
                <Text style={styles.infoBlockTitle}>Previsão de Engajamento</Text>
                <View style={styles.previsaoGrid}>
                  <View style={styles.prevItem}>
                    <Ionicons name="heart" size={16} color={C.coral} />
                    <Text style={styles.prevValue}>{result.previsaoEngajamento.curtidas}</Text>
                  </View>
                  <View style={styles.prevItem}>
                    <Ionicons name="chatbubble" size={16} color={C.teal} />
                    <Text style={styles.prevValue}>{result.previsaoEngajamento.comentarios}</Text>
                  </View>
                  <View style={styles.prevItem}>
                    <Ionicons name="bookmark" size={16} color={C.gold} />
                    <Text style={styles.prevValue}>{result.previsaoEngajamento.salvamentos}</Text>
                  </View>
                  <View style={styles.prevItem}>
                    <Ionicons name="share-social" size={16} color={C.purple} />
                    <Text style={styles.prevValue}>{result.previsaoEngajamento.compartilhamentos}</Text>
                  </View>
                </View>
              </View>
            )}

            {result.melhorHorario && (
              <View style={styles.infoBlock}>
                <Text style={styles.infoBlockTitle}>Melhor Horário</Text>
                <Text style={styles.infoBlockText}>{result.melhorHorario}</Text>
              </View>
            )}

            {result.tendenciasDetectadas && (
              <View style={styles.infoBlock}>
                <Text style={styles.infoBlockTitle}>Tendências Detectadas</Text>
                {result.tendenciasDetectadas.map((t: string, i: number) => (
                  <View key={i} style={styles.bulletRow}>
                    <Ionicons name="trending-up" size={14} color={C.success} />
                    <Text style={styles.bulletText}>{t}</Text>
                  </View>
                ))}
              </View>
            )}

            {result.versaoOtimizada && (
              <View style={styles.infoBlock}>
                <Text style={styles.infoBlockTitle}>Versão Otimizada</Text>
                <Text style={styles.infoBlockText}>{result.versaoOtimizada}</Text>
              </View>
            )}
          </View>
        </Animated.View>
      )}
    </View>
  );
}

function ComplianceTool({ onBack }: { onBack: () => void }) {
  const [conteudo, setConteudo] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleCheck = async () => {
    if (!conteudo.trim()) return Alert.alert("", "Cole o conteúdo para verificar.");
    setLoading(true);
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      const res = await apiRequest("POST", "/api/ai/compliance-check", { conteudo });
      const data = await res.json();
      setResult(data);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch {
      Alert.alert("Erro", "Não foi possível verificar o conteúdo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.toolSection}>
      <Pressable style={styles.backBtn} onPress={onBack}>
        <Ionicons name="arrow-back" size={20} color={C.gold} />
        <Text style={styles.backText}>Voltar</Text>
      </Pressable>

      <Text style={styles.toolSectionTitle}>Verificador de Compliance</Text>
      <Text style={styles.toolSectionDesc}>
        Verifique se seu conteúdo está em conformidade com as diretrizes do Instagram
      </Text>

      <TextInput
        style={styles.contentInput}
        placeholder="Cole seu conteúdo aqui..."
        placeholderTextColor={C.mutedDark}
        multiline
        value={conteudo}
        onChangeText={setConteudo}
        textAlignVertical="top"
      />

      <Pressable
        style={[styles.analyzeBtn, loading && { opacity: 0.6 }]}
        onPress={handleCheck}
        disabled={loading}
      >
        {loading ? (
          <>
            <ActivityIndicator color={C.midnight} />
            <Text style={styles.analyzeBtnText}>Verificando...</Text>
          </>
        ) : (
          <>
            <Ionicons name="shield-checkmark" size={18} color={C.midnight} />
            <Text style={styles.analyzeBtnText}>Verificar Compliance</Text>
          </>
        )}
      </Pressable>

      {result && (
        <Animated.View entering={FadeInDown.duration(400)}>
          <View style={styles.resultCard}>
            <View style={styles.complianceHeader}>
              <Ionicons
                name={result.aprovado ? "checkmark-circle" : "warning"}
                size={32}
                color={result.aprovado ? C.success : C.error}
              />
              <View>
                <Text style={styles.complianceNivel}>{result.nivel}</Text>
                <Text style={styles.complianceScore}>Score: {result.scoreCompliance}/100</Text>
              </View>
            </View>

            {result.problemas && result.problemas.length > 0 && (
              <View style={styles.infoBlock}>
                <Text style={styles.infoBlockTitle}>Problemas Encontrados</Text>
                {result.problemas.map((p: any, i: number) => (
                  <View key={i} style={styles.problemCard}>
                    <View style={styles.problemHeader}>
                      <View style={[styles.severBadge, { backgroundColor: getSeverColor(p.severidade) + "20" }]}>
                        <Text style={[styles.severText, { color: getSeverColor(p.severidade) }]}>
                          {p.severidade}
                        </Text>
                      </View>
                      <Text style={styles.problemTipo}>{p.tipo}</Text>
                    </View>
                    <Text style={styles.problemDesc}>{p.descricao}</Text>
                    <Text style={styles.problemFix}>{p.sugestaoCorrecao}</Text>
                  </View>
                ))}
              </View>
            )}

            {result.boas_praticas && (
              <View style={styles.infoBlock}>
                <Text style={styles.infoBlockTitle}>Boas Práticas</Text>
                {result.boas_praticas.map((p: string, i: number) => (
                  <View key={i} style={styles.bulletRow}>
                    <Ionicons name="checkmark" size={14} color={C.success} />
                    <Text style={styles.bulletText}>{p}</Text>
                  </View>
                ))}
              </View>
            )}

            {result.versaoSegura && (
              <View style={styles.infoBlock}>
                <Text style={styles.infoBlockTitle}>Versão Segura</Text>
                <Text style={styles.infoBlockText}>{result.versaoSegura}</Text>
              </View>
            )}

            {result.dicas && (
              <View style={styles.infoBlock}>
                <Text style={styles.infoBlockTitle}>Dicas</Text>
                {result.dicas.map((d: string, i: number) => (
                  <View key={i} style={styles.bulletRow}>
                    <Ionicons name="bulb" size={14} color={C.gold} />
                    <Text style={styles.bulletText}>{d}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        </Animated.View>
      )}
    </View>
  );
}

function CompetitorTool({ profile, onBack }: { profile: any; onBack: () => void }) {
  const [concorrente, setConcorrente] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      const res = await apiRequest("POST", "/api/ai/competitor-analysis", {
        profile,
        concorrente,
      });
      const data = await res.json();
      setResult(data);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch {
      Alert.alert("Erro", "Não foi possível analisar.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.toolSection}>
      <Pressable style={styles.backBtn} onPress={onBack}>
        <Ionicons name="arrow-back" size={20} color={C.gold} />
        <Text style={styles.backText}>Voltar</Text>
      </Pressable>

      <Text style={styles.toolSectionTitle}>Análise de Concorrente</Text>
      <Text style={styles.toolSectionDesc}>
        Descubra oportunidades, gaps de conteúdo e estratégias para superar a concorrência
      </Text>

      <TextInput
        style={[styles.contentInput, { height: 80 }]}
        placeholder="Descreva o concorrente (opcional) — ex: 'perfil que faz receitas fitness com 50k seguidores'"
        placeholderTextColor={C.mutedDark}
        multiline
        value={concorrente}
        onChangeText={setConcorrente}
        textAlignVertical="top"
      />

      <Pressable
        style={[styles.analyzeBtn, loading && { opacity: 0.6 }]}
        onPress={handleAnalyze}
        disabled={loading}
      >
        {loading ? (
          <>
            <ActivityIndicator color={C.midnight} />
            <Text style={styles.analyzeBtnText}>Lumora analisando...</Text>
          </>
        ) : (
          <>
            <Ionicons name="people" size={18} color={C.midnight} />
            <Text style={styles.analyzeBtnText}>Analisar Concorrência</Text>
          </>
        )}
      </Pressable>

      {result && (
        <Animated.View entering={FadeInDown.duration(400)}>
          {result.panorama && (
            <View style={styles.resultCard}>
              <Text style={styles.infoBlockTitle}>Panorama do Nicho</Text>
              <Text style={styles.infoBlockText}>{result.panorama.nichoAnalise}</Text>
              <View style={[styles.classifBadge, { backgroundColor: C.gold + "20", marginTop: 8 }]}>
                <Text style={[styles.classifText, { color: C.gold }]}>
                  Concorrência: {result.panorama.nivelConcorrencia}
                </Text>
              </View>
              {result.panorama.oportunidadesGerais?.map((o: string, i: number) => (
                <View key={i} style={[styles.bulletRow, { marginTop: 6 }]}>
                  <Ionicons name="star" size={14} color={C.gold} />
                  <Text style={styles.bulletText}>{o}</Text>
                </View>
              ))}
            </View>
          )}

          {result.concorrentes?.map((c: any, i: number) => (
            <View key={i} style={styles.resultCard}>
              <Text style={styles.infoBlockTitle}>{c.perfil}</Text>
              <Text style={[styles.infoBlockText, { marginBottom: 8 }]}>{c.estrategiaUsada}</Text>
              <Text style={styles.subTitle}>Pontos fortes</Text>
              {c.pontosFortes?.map((p: string, j: number) => (
                <View key={j} style={styles.bulletRow}>
                  <Ionicons name="add-circle" size={14} color={C.success} />
                  <Text style={styles.bulletText}>{p}</Text>
                </View>
              ))}
              <Text style={[styles.subTitle, { marginTop: 8 }]}>Vulnerabilidades</Text>
              {c.pontosFracos?.map((p: string, j: number) => (
                <View key={j} style={styles.bulletRow}>
                  <Ionicons name="remove-circle" size={14} color={C.coral} />
                  <Text style={styles.bulletText}>{p}</Text>
                </View>
              ))}
            </View>
          ))}

          {result.diferenciacaoSugerida && (
            <View style={styles.resultCard}>
              <Text style={styles.infoBlockTitle}>Diferenciação</Text>
              <Text style={styles.infoBlockText}>{result.diferenciacaoSugerida.posicionamento}</Text>
              <View style={styles.infoBlock}>
                <Text style={styles.subTitle}>Ângulo Único</Text>
                <Text style={styles.infoBlockText}>{result.diferenciacaoSugerida.anguloUnico}</Text>
              </View>
              {result.diferenciacaoSugerida.contentGap?.map((g: string, i: number) => (
                <View key={i} style={styles.bulletRow}>
                  <Ionicons name="flash" size={14} color={C.purple} />
                  <Text style={styles.bulletText}>{g}</Text>
                </View>
              ))}
            </View>
          )}

          {result.tendenciasDoNicho && (
            <View style={styles.resultCard}>
              <Text style={styles.infoBlockTitle}>Tendências</Text>
              <Text style={styles.subTitle}>Em Alta</Text>
              {result.tendenciasDoNicho.emAlta?.map((t: string, i: number) => (
                <View key={i} style={styles.bulletRow}>
                  <Ionicons name="trending-up" size={14} color={C.success} />
                  <Text style={styles.bulletText}>{t}</Text>
                </View>
              ))}
              <Text style={[styles.subTitle, { marginTop: 8 }]}>Emergentes</Text>
              {result.tendenciasDoNicho.emergentes?.map((t: string, i: number) => (
                <View key={i} style={styles.bulletRow}>
                  <Ionicons name="rocket" size={14} color={C.gold} />
                  <Text style={styles.bulletText}>{t}</Text>
                </View>
              ))}
              <Text style={[styles.subTitle, { marginTop: 8 }]}>Em Declínio (evitar)</Text>
              {result.tendenciasDoNicho.emDeclinio?.map((t: string, i: number) => (
                <View key={i} style={styles.bulletRow}>
                  <Ionicons name="trending-down" size={14} color={C.error} />
                  <Text style={styles.bulletText}>{t}</Text>
                </View>
              ))}
            </View>
          )}

          {result.planoSuperacao && (
            <View style={styles.resultCard}>
              <Text style={styles.infoBlockTitle}>Plano de Superação</Text>
              <Text style={styles.infoBlockText}>{result.planoSuperacao}</Text>
            </View>
          )}
        </Animated.View>
      )}
    </View>
  );
}

function ImportTool({ profile, onBack }: { profile: any; onBack: () => void }) {
  const [gancho, setGancho] = useState("");
  const [tipo, setTipo] = useState("Reel");
  const [emocao, setEmocao] = useState("curiosidade");
  const [curtidas, setCurtidas] = useState("");
  const [salvamentos, setSalvamentos] = useState("");
  const [comentarios, setComentarios] = useState("");
  const [vendas, setVendas] = useState("");
  const [descricao, setDescricao] = useState("");
  const [loading, setLoading] = useState(false);
  const [importCount, setImportCount] = useState(0);

  const tipos = ["Reel", "Carrossel", "Story", "Legenda"];
  const emocoes = ["curiosidade", "urgência", "prova social", "autoridade", "empatia", "provocação"];

  const handleImport = async () => {
    if (!gancho.trim()) return Alert.alert("", "Informe o gancho do post.");
    setLoading(true);
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      await apiRequest("POST", "/api/performance/import-posts", {
        posts: [
          {
            nicho: profile.nicho,
            tipo,
            gancho,
            emocao,
            conteudo: descricao || gancho,
            engajamento: parseInt(curtidas) || 0,
            salvamentos: parseInt(salvamentos) || 0,
            comentarios: parseInt(comentarios) || 0,
            conversoes: parseInt(vendas) || 0,
          },
        ],
      });
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setImportCount((c) => c + 1);
      setGancho("");
      setDescricao("");
      setCurtidas("");
      setSalvamentos("");
      setComentarios("");
      setVendas("");
      Alert.alert("Importado", "Post adicionado ao sistema de aprendizado. Continue importando seus melhores posts.");
    } catch {
      Alert.alert("Erro", "Não foi possível importar.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.toolSection}>
      <Pressable style={styles.backBtn} onPress={onBack}>
        <Ionicons name="arrow-back" size={20} color={C.gold} />
        <Text style={styles.backText}>Voltar</Text>
      </Pressable>

      <Text style={styles.toolSectionTitle}>Importar Posts</Text>
      <Text style={styles.toolSectionDesc}>
        Importe dados dos seus melhores posts do Instagram para que a Lumora aprenda com o SEU perfil
        {importCount > 0 ? ` (${importCount} importados)` : ""}
      </Text>

      <TextInput
        style={[styles.simpleInput, { marginTop: 16 }]}
        placeholder="Gancho/primeira frase do post"
        placeholderTextColor={C.mutedDark}
        value={gancho}
        onChangeText={setGancho}
      />

      <TextInput
        style={[styles.contentInput, { height: 80 }]}
        placeholder="Descrição/legenda do post (opcional)"
        placeholderTextColor={C.mutedDark}
        multiline
        value={descricao}
        onChangeText={setDescricao}
        textAlignVertical="top"
      />

      <Text style={styles.fieldLabel}>Tipo</Text>
      <View style={styles.tipoRow}>
        {tipos.map((t) => (
          <Pressable
            key={t}
            style={[styles.tipoBtn, tipo === t && styles.tipoBtnActive]}
            onPress={() => setTipo(t)}
          >
            <Text style={[styles.tipoBtnText, tipo === t && styles.tipoBtnTextActive]}>{t}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.fieldLabel}>Emoção Dominante</Text>
      <View style={styles.tipoRow}>
        {emocoes.map((e) => (
          <Pressable
            key={e}
            style={[styles.tipoBtn, emocao === e && styles.tipoBtnActive, { paddingHorizontal: 10 }]}
            onPress={() => setEmocao(e)}
          >
            <Text style={[styles.tipoBtnText, emocao === e && styles.tipoBtnTextActive, { fontSize: 11 }]}>{e}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.fieldLabel}>Métricas</Text>
      <View style={styles.metricsRow}>
        <View style={styles.metricInput}>
          <Ionicons name="heart" size={14} color={C.coral} />
          <TextInput style={styles.metricField} placeholder="Curtidas" placeholderTextColor={C.mutedDark} value={curtidas} onChangeText={setCurtidas} keyboardType="number-pad" />
        </View>
        <View style={styles.metricInput}>
          <Ionicons name="bookmark" size={14} color={C.gold} />
          <TextInput style={styles.metricField} placeholder="Salvam." placeholderTextColor={C.mutedDark} value={salvamentos} onChangeText={setSalvamentos} keyboardType="number-pad" />
        </View>
        <View style={styles.metricInput}>
          <Ionicons name="chatbubble" size={14} color={C.teal} />
          <TextInput style={styles.metricField} placeholder="Coment." placeholderTextColor={C.mutedDark} value={comentarios} onChangeText={setComentarios} keyboardType="number-pad" />
        </View>
        <View style={styles.metricInput}>
          <Ionicons name="cash" size={14} color={C.success} />
          <TextInput style={styles.metricField} placeholder="Vendas" placeholderTextColor={C.mutedDark} value={vendas} onChangeText={setVendas} keyboardType="number-pad" />
        </View>
      </View>

      <Pressable
        style={[styles.analyzeBtn, loading && { opacity: 0.6 }]}
        onPress={handleImport}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color={C.midnight} />
        ) : (
          <>
            <Ionicons name="add-circle" size={18} color={C.midnight} />
            <Text style={styles.analyzeBtnText}>Importar Post</Text>
          </>
        )}
      </Pressable>
    </View>
  );
}

function getClassifColor(c: string): string {
  if (c?.includes("Garantido")) return C.success;
  if (c?.includes("Alto")) return C.gold;
  if (c?.includes("Medio")) return "#3B82F6";
  if (c?.includes("Baixo")) return C.coral;
  return C.error;
}

function getSeverColor(s: string): string {
  switch (s) {
    case "critica": return C.error;
    case "alta": return C.coral;
    case "media": return C.gold;
    case "baixa": return C.teal;
    default: return C.muted;
  }
}

export default function ToolsScreen() {
  const insets = useSafeAreaInsets();
  const { profile } = useProfile();
  const [mode, setMode] = useState<ToolMode>(null);
  const isWeb = Platform.OS === "web";

  const profileData = profile
    ? {
        nicho: profile.nicho,
        publico: profile.publico,
        produto: profile.produto,
        ticketMedio: profile.ticketMedio,
        tomDeVoz: profile.tomDeVoz,
        objetivo: profile.objetivo,
      }
    : null;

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
        {!mode && (
          <>
            <Animated.View entering={FadeInDown.duration(400)}>
              <View style={styles.headerRow}>
                <HamburgerButton />
                <View style={{ flex: 1 }}>
                  <Text style={styles.title}>Ferramentas</Text>
                </View>
              </View>
              <Text style={styles.subtitle}>
                Inteligência avançada para maximizar seus resultados
              </Text>
            </Animated.View>

            <ToolCard
              icon="flash"
              title="Preditor de Viral"
              desc="Analise conteúdo antes de postar e preveja o potencial de viralidade"
              color={C.coral}
              onPress={() => setMode("viral")}
              index={0}
            />
            <ToolCard
              icon="shield-checkmark"
              title="Compliance Instagram"
              desc="Verifique se seu conteúdo segue as diretrizes e políticas do Instagram"
              color={C.success}
              onPress={() => setMode("compliance")}
              index={1}
            />
            <ToolCard
              icon="people"
              title="Análise de Concorrente"
              desc="Identifique oportunidades, gaps e estratégias para superar a concorrência"
              color={C.purple}
              onPress={() => setMode("competitor")}
              index={2}
            />
            <ToolCard
              icon="download"
              title="Importar Meus Posts"
              desc="Importe dados dos seus posts reais para que a Lumora aprenda com SEU perfil"
              color={C.teal}
              onPress={() => setMode("import")}
              index={3}
            />
          </>
        )}

        {mode === "viral" && profileData && (
          <ViralTool profile={profileData} onBack={() => setMode(null)} />
        )}
        {mode === "compliance" && (
          <ComplianceTool onBack={() => setMode(null)} />
        )}
        {mode === "competitor" && profileData && (
          <CompetitorTool profile={profileData} onBack={() => setMode(null)} />
        )}
        {mode === "import" && profileData && (
          <ImportTool profile={profileData} onBack={() => setMode(null)} />
        )}

        {mode && !profileData && mode !== "compliance" && (
          <View style={styles.emptyState}>
            <Ionicons name="person" size={48} color={C.mutedDark} />
            <Text style={styles.emptyTitle}>Complete o onboarding</Text>
            <Text style={styles.emptyText}>
              Configure seu perfil para usar esta ferramenta.
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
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
  toolCard: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    backgroundColor: C.card,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: C.cardBorder,
    marginBottom: 10,
    gap: 14,
  },
  toolIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center" as const,
    justifyContent: "center" as const,
  },
  toolInfo: {
    flex: 1,
  },
  toolTitle: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 15,
    color: C.white,
  },
  toolDesc: {
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
    color: C.muted,
    marginTop: 2,
  },
  toolSection: {
    flex: 1,
  },
  toolSectionTitle: {
    fontFamily: "Poppins_700Bold",
    fontSize: 22,
    color: C.white,
    marginBottom: 4,
  },
  toolSectionDesc: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: C.muted,
    marginBottom: 16,
  },
  backBtn: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    gap: 6,
    marginBottom: 16,
  },
  backText: {
    fontFamily: "Poppins_500Medium",
    fontSize: 14,
    color: C.gold,
  },
  contentInput: {
    backgroundColor: C.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: C.cardBorder,
    padding: 14,
    minHeight: 120,
    fontFamily: "Poppins_400Regular",
    fontSize: 14,
    color: C.white,
    marginBottom: 12,
  },
  simpleInput: {
    backgroundColor: C.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: C.cardBorder,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontFamily: "Poppins_400Regular",
    fontSize: 14,
    color: C.white,
    marginBottom: 12,
  },
  tipoRow: {
    flexDirection: "row" as const,
    flexWrap: "wrap" as const,
    gap: 8,
    marginBottom: 12,
  },
  tipoBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  tipoBtnActive: {
    backgroundColor: C.gold + "20",
    borderColor: C.gold,
  },
  tipoBtnText: {
    fontFamily: "Poppins_500Medium",
    fontSize: 13,
    color: C.muted,
  },
  tipoBtnTextActive: {
    color: C.gold,
  },
  analyzeBtn: {
    backgroundColor: C.gold,
    borderRadius: 12,
    paddingVertical: 14,
    flexDirection: "row" as const,
    alignItems: "center" as const,
    justifyContent: "center" as const,
    gap: 8,
    marginBottom: 20,
  },
  analyzeBtnText: {
    fontFamily: "Poppins_700Bold",
    fontSize: 15,
    color: C.midnight,
  },
  resultCard: {
    backgroundColor: C.card,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: C.cardBorder,
    marginBottom: 12,
  },
  viralScoreWrap: {
    alignItems: "center" as const,
    paddingVertical: 12,
  },
  viralScoreNum: {
    fontFamily: "Poppins_700Bold",
    fontSize: 48,
    color: C.gold,
  },
  viralScoreLabel: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: C.muted,
  },
  classifBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    marginTop: 8,
  },
  classifText: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 12,
  },
  scoresWrap: {
    gap: 8,
    marginTop: 16,
  },
  scoreRow: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    gap: 8,
  },
  scoreLabel: {
    fontFamily: "Poppins_500Medium",
    fontSize: 11,
    color: C.muted,
    width: 80,
  },
  scoreTrack: {
    flex: 1,
    height: 6,
    backgroundColor: C.mutedDark + "40",
    borderRadius: 3,
    overflow: "hidden" as const,
  },
  scoreFill: {
    height: "100%",
    borderRadius: 3,
  },
  scoreValue: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 12,
    width: 30,
    textAlign: "right" as const,
  },
  infoBlock: {
    marginTop: 16,
  },
  infoBlockTitle: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 15,
    color: C.white,
    marginBottom: 6,
  },
  infoBlockText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: C.text,
    lineHeight: 20,
  },
  bulletRow: {
    flexDirection: "row" as const,
    alignItems: "flex-start" as const,
    gap: 8,
    marginTop: 4,
  },
  bulletText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: C.text,
    flex: 1,
    lineHeight: 20,
  },
  subTitle: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 13,
    color: C.muted,
    marginBottom: 4,
  },
  complianceHeader: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    gap: 14,
  },
  complianceNivel: {
    fontFamily: "Poppins_700Bold",
    fontSize: 18,
    color: C.white,
  },
  complianceScore: {
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: C.muted,
  },
  problemCard: {
    backgroundColor: C.deepBlue,
    borderRadius: 10,
    padding: 12,
    marginTop: 8,
  },
  problemHeader: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    gap: 8,
    marginBottom: 6,
  },
  severBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  severText: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 10,
    textTransform: "uppercase" as const,
  },
  problemTipo: {
    fontFamily: "Poppins_500Medium",
    fontSize: 12,
    color: C.muted,
  },
  problemDesc: {
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
    color: C.text,
    marginBottom: 4,
  },
  problemFix: {
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
    color: C.gold,
    fontStyle: "italic" as const,
  },
  previsaoGrid: {
    flexDirection: "row" as const,
    flexWrap: "wrap" as const,
    gap: 12,
    marginTop: 8,
  },
  prevItem: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    gap: 6,
    minWidth: "40%" as any,
  },
  prevValue: {
    fontFamily: "Poppins_500Medium",
    fontSize: 13,
    color: C.text,
  },
  fieldLabel: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 13,
    color: C.muted,
    marginBottom: 6,
  },
  metricsRow: {
    flexDirection: "row" as const,
    flexWrap: "wrap" as const,
    gap: 8,
    marginBottom: 16,
  },
  metricInput: {
    flex: 1,
    minWidth: "45%" as any,
    flexDirection: "row" as const,
    alignItems: "center" as const,
    gap: 6,
    backgroundColor: C.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: C.cardBorder,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  metricField: {
    flex: 1,
    fontFamily: "Poppins_400Regular",
    fontSize: 13,
    color: C.white,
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
});
