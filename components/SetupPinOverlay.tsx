import { savePin } from "@/services/SecurityService";
import React, { useState } from "react";
import {
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

type SetupPinOverlayProps = {
  onComplete: () => void;
};

export default function SetupPinOverlay({
  onComplete,
}: SetupPinOverlayProps) {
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

    Alert.alert("Success", "PIN created successfully.");

    onComplete();
  };

  return (
    <View style={styles.overlay}>
      <View style={styles.card}>
        <Text style={styles.icon}>🛡️</Text>

        <Text style={styles.title}>
          Protect GetInfo
        </Text>

        <Text style={styles.subtitle}>
          Create a 4-digit PIN to secure your data.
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
            Create PIN
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#111",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
  },

  card: {
    width: "85%",
    backgroundColor: "#222",
    borderRadius: 20,
    padding: 25,
  },

  icon: {
    fontSize: 60,
    textAlign: "center",
    marginBottom: 20,
  },

  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
  },

  subtitle: {
    color: "#999",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 25,
    fontSize: 16,
  },

  input: {
    backgroundColor: "#333",
    color: "#fff",
    borderRadius: 12,
    padding: 16,
    fontSize: 18,
    marginBottom: 15,
  },

  button: {
    marginTop: 10,
    backgroundColor: "#00C853",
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