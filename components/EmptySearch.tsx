import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

export default function EmptySearch() {
  return (
    <View style={styles.container}>
      <MaterialCommunityIcons
        name="database-search"
        size={70}
        color="#666"
      />

      <Text style={styles.title}>
        No Results Found
      </Text>

      <Text style={styles.subtitle}>
        Try searching with another keyword.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginTop: 80,
  },

  title: {
    color: "white",
    fontSize: 20,
    fontWeight: "700",
    marginTop: 18,
  },

  subtitle: {
    color: "#888",
    fontSize: 15,
    marginTop: 8,
    textAlign: "center",
  },
});