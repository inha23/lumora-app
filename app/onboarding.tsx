import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  TextInput,
  Platform,
  Dimensions,
} from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons, Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { useProfile } from "@/context/ProfileContext";
import { NICHOS, TONS_DE_VOZ, OBJETIVOS } from "@/lib/content-engine";
import Colors from "@/constants/colors";

const C = Colors.LUMORA;
const { width } = Dimensions.get("window");

const STEPS = [
  { title: "Seu nicho", subtitle: "Em que área você atua?", field: "nicho" as const },
  { title: "Seu público", subtitle: "Quem você quer atingir?", field: "publico" as const },
  { title: "Seu produto", subtitle: "O que você vende ou oferece?", field: "produto" as const },
  { title: "Ticket médio", subtitle: "Qual o valor do seu produto/serviço?", field: "ticketMedio" as const },
  { title: "Tom de voz", subtitle: "Selecione quantos quiser para criar sua combinação", field: "tomDeVoz" as const },
  { title: "Objetivos", subtitle: "Selecione todos que se aplicam ao seu negócio", field: "objetivo" as const },
];

const MULTI_SELECT_FIELDS = ["tomDeVoz", "objetivo"] as const;

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const { saveProfile } = useProfile();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    nicho: "",
    publico: "",
    produto: "",
    ticketMedio: "",
    tomDeVoz: "",
    objetivo: "",
  });

  const scrollRef = useRef<ScrollView>(null);
  const current = STEPS[step];
  const progress = (step + 1) / STEPS.length;
  const isLast = step === STEPS.length - 1;
  const isMultiSelect = (MULTI_SELECT_FIELDS as readonly string[]).includes(current.field);
  const canContinue = current.field === "nicho"
    ? form.nicho.trim().length > 0 && form.nicho.trim() !== "Outro"
    : form[current.field].trim().length > 0;

  const getSelectedItems = (field: string): string[] => {
    const val = form[field as keyof typeof form];
    if (!val) return [];
    return val.split(" + ").filter((s) => s.length > 0);
  };

  const handleNext = async () => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (isLast) {
      await saveProfile(form);
      router.replace("/(tabs)");
    } else {
      setStep((s) => s + 1);
    }
  };

  const handleBack = () => {
    if (step > 0) setStep((s) => s - 1);
  };

  const selectOption = (value: string) => {
    if (Platform.OS !== "web") Haptics.selectionAsync();
    if (isMultiSelect) {
      setForm((f) => {
        const items = getSelectedItems(current.field);
        const idx = items.indexOf(value);
        let newItems: string[];
        if (idx >= 0) {
          newItems = items.filter((_, i) => i !== idx);
        } else {
          newItems = [...items, value];
        }
        return { ...f, [current.field]: newItems.join(" + ") };
      });
    } else {
      setForm((f) => ({ ...f, [current.field]: value }));
    }
  };

  const [customNicho, setCustomNicho] = useState("");
  const isOutro = form.nicho === "Outro" || (form.nicho !== "" && !NICHOS.includes(form.nicho));

  const renderField = () => {
    if (current.field === "nicho") {
      return (
        <ScrollView
          ref={scrollRef}
          style={styles.optionsScroll}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.optionsContainer}
        >
          {NICHOS.map((n) => (
            <Pressable
              key={n}
              style={[
                styles.optionChip,
                (n === "Outro" ? isOutro : form.nicho === n) && styles.optionChipActive,
              ]}
              onPress={() => {
                if (n === "Outro") {
                  selectOption("Outro");
                  setCustomNicho("");
                } else {
                  selectOption(n);
                  setCustomNicho("");
                }
              }}
            >
              <Text
                style={[
                  styles.optionText,
                  (n === "Outro" ? isOutro : form.nicho === n) && styles.optionTextActive,
                ]}
              >
                {n}
              </Text>
            </Pressable>
          ))}
          {isOutro && (
            <View style={styles.customNichoContainer}>
              <Text style={styles.customNichoLabel}>Qual é o seu nicho?</Text>
              <TextInput
                style={styles.input}
                placeholder="Ex: mercado de cestas básicas, barbearia, floricultura..."
                placeholderTextColor={C.mutedDark}
                value={customNicho}
                onChangeText={(text) => {
                  setCustomNicho(text);
                  if (text.trim().length > 0) {
                    setForm((f) => ({ ...f, nicho: text.trim() }));
                  } else {
                    setForm((f) => ({ ...f, nicho: "Outro" }));
                  }
                }}
                autoFocus
              />
            </View>
          )}
        </ScrollView>
      );
    }

    if (current.field === "tomDeVoz") {
      const selected = getSelectedItems("tomDeVoz");
      return (
        <View>
          {selected.length > 0 && (
            <View style={styles.selectionPreview}>
              <Text style={styles.selectionPreviewLabel}>Sua combinação:</Text>
              <Text style={styles.selectionPreviewValue}>{selected.join(" + ")}</Text>
            </View>
          )}
          <View style={styles.optionsContainer}>
            {TONS_DE_VOZ.map((t) => {
              const isSelected = selected.includes(t);
              return (
                <Pressable
                  key={t}
                  style={[styles.optionChip, isSelected && styles.optionChipActive]}
                  onPress={() => selectOption(t)}
                >
                  {isSelected && <Ionicons name="checkmark-circle" size={16} color={C.midnight} style={{ marginRight: 4 }} />}
                  <Text style={[styles.optionText, isSelected && styles.optionTextActive]}>
                    {t}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      );
    }

    if (current.field === "objetivo") {
      const selected = getSelectedItems("objetivo");
      return (
        <View>
          {selected.length > 0 && (
            <View style={styles.selectionPreview}>
              <Text style={styles.selectionPreviewLabel}>Seus objetivos:</Text>
              <Text style={styles.selectionPreviewValue}>{selected.join(" + ")}</Text>
            </View>
          )}
          <View style={styles.optionsContainer}>
            {OBJETIVOS.map((o) => {
              const isSelected = selected.includes(o);
              return (
                <Pressable
                  key={o}
                  style={[styles.optionChip, isSelected && styles.optionChipActive]}
                  onPress={() => selectOption(o)}
                >
                  {isSelected && <Ionicons name="checkmark-circle" size={16} color={C.midnight} style={{ marginRight: 4 }} />}
                  <Text style={[styles.optionText, isSelected && styles.optionTextActive]}>
                    {o}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      );
    }

    const placeholders: Record<string, string> = {
      publico: "Ex: mulheres empreendedoras de 25-40 anos",
      produto: "Ex: curso online, mentoria, produto físico...",
      ticketMedio: "Ex: R$ 297, R$ 1.500, R$ 47...",
    };

    return (
      <TextInput
        style={styles.input}
        placeholder={placeholders[current.field] || "Digite aqui..."}
        placeholderTextColor={C.mutedDark}
        value={form[current.field]}
        onChangeText={(text) => setForm((f) => ({ ...f, [current.field]: text }))}
        autoFocus
        returnKeyType={isLast ? "done" : "next"}
        onSubmitEditing={canContinue ? handleNext : undefined}
      />
    );
  };

  return (
    <LinearGradient colors={C.gradient.dark} style={styles.container}>
      <View style={[styles.header, { paddingTop: (Platform.OS === "web" ? 67 : insets.top) + 16 }]}>
        {step > 0 ? (
          <Pressable onPress={handleBack} style={styles.backBtn} testID="back-button">
            <Ionicons name="arrow-back" size={24} color={C.text} />
          </Pressable>
        ) : (
          <View style={styles.backBtn} />
        )}
        <View style={styles.progressBarOuter}>
          <Animated.View
            style={[styles.progressBarInner, { width: `${progress * 100}%` }]}
          />
        </View>
        <Text style={styles.stepCounter}>{step + 1}/{STEPS.length}</Text>
      </View>

      <View style={styles.content}>
        <Animated.View entering={FadeInUp.duration(400)} key={step} style={styles.titleArea}>
          <Text style={styles.title}>{current.title}</Text>
          <Text style={styles.subtitle}>{current.subtitle}</Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(400).delay(100)} key={`field-${step}`} style={styles.fieldArea}>
          {renderField()}
        </Animated.View>
      </View>

      <View style={[styles.footer, { paddingBottom: (Platform.OS === "web" ? 34 : insets.bottom) + 16 }]}>
        <Pressable
          style={[styles.nextBtn, !canContinue && styles.nextBtnDisabled]}
          onPress={handleNext}
          disabled={!canContinue}
          testID="next-button"
        >
          <LinearGradient
            colors={canContinue ? C.gradient.gold : [C.mutedDark, C.mutedDark]}
            style={styles.nextBtnGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={[styles.nextBtnText, !canContinue && styles.nextBtnTextDisabled]}>
              {isLast ? "Começar" : "Continuar"}
            </Text>
            <Feather
              name={isLast ? "check" : "arrow-right"}
              size={20}
              color={canContinue ? C.midnight : C.muted}
            />
          </LinearGradient>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    gap: 12,
  },
  backBtn: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
  progressBarOuter: {
    flex: 1,
    height: 4,
    backgroundColor: C.card,
    borderRadius: 2,
    overflow: "hidden",
  },
  progressBarInner: {
    height: "100%",
    backgroundColor: C.gold,
    borderRadius: 2,
  },
  stepCounter: {
    fontFamily: "Poppins_500Medium",
    fontSize: 13,
    color: C.muted,
    width: 30,
    textAlign: "right",
  },
  content: { flex: 1, paddingHorizontal: 24, paddingTop: 40 },
  titleArea: { marginBottom: 32 },
  title: {
    fontFamily: "Poppins_700Bold",
    fontSize: 28,
    color: C.text,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: "Poppins_400Regular",
    fontSize: 16,
    color: C.muted,
  },
  fieldArea: { flex: 1 },
  input: {
    fontFamily: "Poppins_400Regular",
    fontSize: 16,
    color: C.text,
    backgroundColor: C.card,
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  optionsScroll: { flex: 1 },
  optionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  optionChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  optionChipActive: {
    backgroundColor: C.gold,
    borderColor: C.gold,
  },
  optionText: {
    fontFamily: "Poppins_500Medium",
    fontSize: 14,
    color: C.text,
  },
  optionTextActive: {
    color: C.midnight,
  },
  selectionPreview: {
    backgroundColor: C.card,
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: C.gold + "33",
  },
  selectionPreviewLabel: {
    fontFamily: "Poppins_500Medium",
    fontSize: 11,
    color: C.gold,
    textTransform: "uppercase" as const,
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  selectionPreviewValue: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 15,
    color: C.text,
    lineHeight: 22,
  },
  customNichoContainer: {
    width: "100%",
    marginTop: 16,
  },
  customNichoLabel: {
    fontFamily: "Poppins_500Medium",
    fontSize: 14,
    color: C.gold,
    marginBottom: 8,
  },
  footer: { paddingHorizontal: 24 },
  nextBtn: { borderRadius: 16, overflow: "hidden" },
  nextBtnDisabled: { opacity: 0.5 },
  nextBtnGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    gap: 8,
  },
  nextBtnText: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 16,
    color: C.midnight,
  },
  nextBtnTextDisabled: { color: C.muted },
});
