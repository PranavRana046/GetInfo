import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Header() {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.logo}>📂 GetInfo</Text>

        <Text style={styles.subtitle}>
          Your Personal Document Manager.
        </Text>
      </View>

      <TouchableOpacity
        style={styles.settingsButton}
        onPress={() => router.push("/settings")}
      >
        <MaterialCommunityIcons
          name="cog-outline"
          size={28}
          color="#00ff88"
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "90%",
    marginTop: 60,
    marginBottom: 30,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logo: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#00ff88",
  },

  subtitle: {
    marginTop: 10,
    color: "#ffffff",
    fontSize: 16,
  },

  settingsButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#1F1F1F",
    justifyContent: "center",
    alignItems: "center",
  },
});