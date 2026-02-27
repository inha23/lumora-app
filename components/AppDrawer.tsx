import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Platform,
  Animated as RNAnimated,
  Dimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router, usePathname } from "expo-router";
import * as Haptics from "expo-haptics";
import { useDrawer } from "@/context/DrawerContext";
import { useProfile } from "@/context/ProfileContext";
import Colors from "@/constants/colors";

const C = Colors.LUMORA;
const SCREEN_WIDTH = Dimensions.get("window").width;
const DRAWER_WIDTH = Math.min(SCREEN_WIDTH * 0.82, 320);

interface MenuItem {
  route: string;
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  color: string;
  section: string;
}

const MENU_ITEMS: MenuItem[] = [
  { route: "/(tabs)", icon: "home", label: "Painel Inicial", color: C.gold, section: "principal" },
  { route: "/(tabs)/strategy", icon: "bulb", label: "Motor de Estratégia", color: C.purple, section: "criar" },
  { route: "/(tabs)/content", icon: "document-text", label: "Gerador de Conteúdo", color: C.teal, section: "criar" },
  { route: "/(tabs)/sales", icon: "cart", label: "Scripts de Vendas", color: C.coral, section: "criar" },
  { route: "/(tabs)/funnel", icon: "git-network", label: "Funil de Vendas", color: "#8B5CF6", section: "crescer" },
  { route: "/(tabs)/traffic", icon: "megaphone", label: "Tráfego Pago", color: "#3B82F6", section: "crescer" },
  { route: "/(tabs)/calendar", icon: "calendar", label: "Calendário 30 Dias", color: "#10B981", section: "planejar" },
  { route: "/(tabs)/tools", icon: "construct", label: "Ferramentas", color: C.gold, section: "planejar" },
  { route: "/(tabs)/performance", icon: "analytics", label: "Performance", color: C.coral, section: "planejar" },
];

const SECTIONS: { key: string; label: string }[] = [
  { key: "principal", label: "PRINCIPAL" },
  { key: "criar", label: "CRIAR" },
  { key: "crescer", label: "CRESCER" },
  { key: "planejar", label: "PLANEJAR" },
];

export default function AppDrawer() {
  const { isOpen, close } = useDrawer();
  const insets = useSafeAreaInsets();
  const pathname = usePathname();
  const { profile } = useProfile();
  const slideAnim = useRef(new RNAnimated.Value(-DRAWER_WIDTH)).current;
  const overlayAnim = useRef(new RNAnimated.Value(0)).current;

  useEffect(() => {
    if (isOpen) {
      RNAnimated.parallel([
        RNAnimated.spring(slideAnim, {
          toValue: 0,
          useNativeDriver: true,
          tension: 65,
          friction: 11,
        }),
        RNAnimated.timing(overlayAnim, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      RNAnimated.parallel([
        RNAnimated.spring(slideAnim, {
          toValue: -DRAWER_WIDTH,
          useNativeDriver: true,
          tension: 65,
          friction: 11,
        }),
        RNAnimated.timing(overlayAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isOpen]);

  const handleNavigate = (route: string) => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    close();
    setTimeout(() => {
      router.navigate(route as any);
    }, 150);
  };

  const isActive = (route: string) => {
    if (route === "/(tabs)" && (pathname === "/" || pathname === "/(tabs)")) return true;
    if (route !== "/(tabs)" && pathname.includes(route.replace("/(tabs)/", ""))) return true;
    return false;
  };

  if (!isOpen) return null;

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      <RNAnimated.View
        style={[styles.overlay, { opacity: overlayAnim }]}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={close} />
      </RNAnimated.View>

      <RNAnimated.View
        style={[
          styles.drawer,
          {
            width: DRAWER_WIDTH,
            transform: [{ translateX: slideAnim }],
            paddingTop: Platform.OS === "web" ? 67 : insets.top,
            paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 8,
          },
        ]}
      >
        <View style={styles.header}>
          <LinearGradient
            colors={C.gradient.gold}
            style={styles.logoCircle}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Ionicons name="sparkles" size={22} color={C.midnight} />
          </LinearGradient>
          <View style={styles.headerInfo}>
            <Text style={styles.appName}>Lumora</Text>
            {profile && (
              <Text style={styles.nicheLabel} numberOfLines={1}>
                {profile.nicho}
              </Text>
            )}
          </View>
          <Pressable onPress={close} style={styles.closeBtn} hitSlop={12}>
            <Ionicons name="close" size={22} color={C.muted} />
          </Pressable>
        </View>

        <View style={styles.divider} />

        <View style={styles.menuContainer}>
          {SECTIONS.map((section) => {
            const items = MENU_ITEMS.filter((m) => m.section === section.key);
            if (items.length === 0) return null;
            return (
              <View key={section.key}>
                <Text style={styles.sectionLabel}>{section.label}</Text>
                {items.map((item) => {
                  const active = isActive(item.route);
                  return (
                    <Pressable
                      key={item.route}
                      onPress={() => handleNavigate(item.route)}
                      style={({ pressed }) => [
                        styles.menuItem,
                        active && styles.menuItemActive,
                        pressed && { opacity: 0.7 },
                      ]}
                    >
                      <View
                        style={[
                          styles.menuIcon,
                          { backgroundColor: (active ? item.color : C.muted) + "18" },
                        ]}
                      >
                        <Ionicons
                          name={item.icon}
                          size={18}
                          color={active ? item.color : C.muted}
                        />
                      </View>
                      <Text
                        style={[
                          styles.menuLabel,
                          active && { color: C.text, fontFamily: "Poppins_600SemiBold" },
                        ]}
                      >
                        {item.label}
                      </Text>
                      {active && (
                        <View style={[styles.activeDot, { backgroundColor: item.color }]} />
                      )}
                    </Pressable>
                  );
                })}
              </View>
            );
          })}
        </View>

        <View style={styles.footer}>
          <View style={styles.divider} />
          <Text style={styles.footerText}>Lumora v1.0</Text>
        </View>
      </RNAnimated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    zIndex: 998,
  },
  drawer: {
    position: "absolute",
    top: 0,
    left: 0,
    bottom: 0,
    backgroundColor: C.deepBlue,
    zIndex: 999,
    borderRightWidth: 1,
    borderRightColor: C.cardBorder,
    justifyContent: "flex-start",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
  },
  logoCircle: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  headerInfo: {
    flex: 1,
  },
  appName: {
    fontFamily: "Poppins_700Bold",
    fontSize: 20,
    color: C.text,
  },
  nicheLabel: {
    fontFamily: "Poppins_400Regular",
    fontSize: 12,
    color: C.muted,
    marginTop: -2,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: C.card,
  },
  divider: {
    height: 1,
    backgroundColor: C.cardBorder,
    marginHorizontal: 20,
    marginVertical: 8,
  },
  menuContainer: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 4,
  },
  sectionLabel: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 10,
    color: C.mutedDark,
    letterSpacing: 1.2,
    marginLeft: 12,
    marginTop: 16,
    marginBottom: 6,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 11,
    paddingHorizontal: 12,
    borderRadius: 12,
    gap: 12,
    marginBottom: 2,
  },
  menuItemActive: {
    backgroundColor: C.card,
  },
  menuIcon: {
    width: 34,
    height: 34,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  menuLabel: {
    fontFamily: "Poppins_500Medium",
    fontSize: 14,
    color: C.muted,
    flex: 1,
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  footerText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 11,
    color: C.mutedDark,
    textAlign: "center",
    marginTop: 8,
  },
});
