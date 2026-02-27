import { useEffect } from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import { router } from "expo-router";
import { useProfile } from "@/context/ProfileContext";
import Colors from "@/constants/colors";

const C = Colors.LUMORA;

export default function IndexScreen() {
  const { hasProfile, isLoading } = useProfile();

  useEffect(() => {
    if (!isLoading) {
      if (hasProfile) {
        router.replace("/(tabs)");
      } else {
        router.replace("/onboarding");
      }
    }
  }, [isLoading, hasProfile]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={C.gold} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.midnight,
    alignItems: "center",
    justifyContent: "center",
  },
});
