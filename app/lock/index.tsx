import { useAuth } from "@/context/AuthContext";
import { verifyPin } from "@/services/SecurityService";
import { router } from "expo-router";
import { useState } from "react";
import {
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
export default function LockScreen() {
  const [pin, setPin] = useState("");
  const { unlock } = useAuth();

  const handleUnlock = async () => {
    if (pin.length !== 4) {
      Alert.alert("PIN", "Please enter your 4-digit PIN.");
      return;
    }

    const success = await verifyPin(pin);

    if (!success) {
      Alert.alert("Incorrect PIN", "The PIN you entered is incorrect.");
      setPin("");
      return;
    }
    unlock();
    router.replace("/(tabs)");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.lockIcon}>🔒</Text>

      <Text style={styles.title}>
        GetInfo Locked
      </Text>

      <Text style={styles.subtitle}>
        Enter your PIN to continue
      </Text>

      <TextInput
        style={styles.input}
        value={pin}
        onChangeText={setPin}
        keyboardType="number-pad"
        secureTextEntry
        maxLength={4}
        placeholder="••••"
        placeholderTextColor="#777"
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleUnlock}
      >
        <Text style={styles.buttonText}>
          Unlock
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
    justifyContent: "center",
    padding: 24,
  },

  lockIcon: {
    fontSize: 70,
    textAlign: "center",
    marginBottom: 20,
  },

  title: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
  },

  subtitle: {
    color: "#888",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 40,
    fontSize: 16,
  },

  input: {
    backgroundColor: "#222",
    color: "#fff",
    borderRadius: 12,
    padding: 16,
    fontSize: 22,
    textAlign: "center",
    letterSpacing: 10,
  },

  button: {
    backgroundColor: "#00C853",
    marginTop: 25,
    padding: 16,
    borderRadius: 12,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 18,
  },
});