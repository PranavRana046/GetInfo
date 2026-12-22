
import { useAuth } from "@/context/AuthContext";
import { hasPin } from "@/services/SecurityService";
import { router } from "expo-router";
import { useEffect } from "react";
import {
    ActivityIndicator,
    StyleSheet,
    View,
} from "react-native";

export default function AuthGate() {
  const { authenticated } = useAuth();

  useEffect(() => {
    const check = async () => {
      const pinExists = await hasPin();

      if (!pinExists) {
        router.replace("/lock/setup");
        return;
      }

      if (!authenticated) {
        router.replace("/lock");
        return;
      }

      router.replace("/(tabs)");
    };

    check();
  }, [authenticated]);

  return (
    <View style={styles.container}>
      <ActivityIndicator
        size="large"
        color="#00C853"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
    justifyContent: "center",
    alignItems: "center",
  },
});