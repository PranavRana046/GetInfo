import { savePin } from "@/services/SecurityService";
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

export default function SetupLockScreen() {
  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");

  const handleSave = async () => {
    if (pin.length !== 4) {
      Alert.alert("PIN", "PIN must contain exactly 4 digits.");
      return;
    }

    if (pin !== confirmPin) {
      Alert.alert("PIN", "PINs do not match.");
      return;
    }

    await savePin(pin);

    router.replace("/(tabs)");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create App PIN</Text>

      <Text style={styles.subtitle}>
        Protect your confidential files with a 4-digit PIN.
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Enter PIN"
        placeholderTextColor="#777"
        keyboardType="number-pad"
        secureTextEntry
        maxLength={4}
        value={pin}
        onChangeText={setPin}
      />

      <TextInput
        style={styles.input}
        placeholder="Confirm PIN"
        placeholderTextColor="#777"
        keyboardType="number-pad"
        secureTextEntry
        maxLength={4}
        value={confirmPin}
        onChangeText={setConfirmPin}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleSave}
      >
        <Text style={styles.buttonText}>
          Save PIN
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

  title: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },

  subtitle: {
    color: "#aaa",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 35,
  },

  input: {
    backgroundColor: "#222",
    color: "#fff",
    borderRadius: 12,
    padding: 16,
    fontSize: 18,
    marginBottom: 18,
  },

  button: {
    backgroundColor: "#00C853",
    borderRadius: 12,
    padding: 18,
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 18,
  },
});