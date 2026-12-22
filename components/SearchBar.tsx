import { router } from "expo-router";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function SearchBar() {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.input}
        activeOpacity={0.8}
        onPress={() => router.push("/search")}
      >
        <Text style={styles.placeholder}>
          🔍 Search everything...
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "90%",
    marginVertical: 20,
  },

  input: {
    backgroundColor: "#222",
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },

  placeholder: {
    color: "#888",
    fontSize: 16,
  },
});