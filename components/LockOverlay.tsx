import { authenticateWithBiometrics, isBiometricAvailable } from "@/services/BiometricService";
import { isBiometricEnabled, verifyPin } from "@/services/SecurityService";
import React, { useEffect, useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type LockOverlayProps = {
  onUnlock: () => void;
};

export default function LockOverlay({
  onUnlock,
}: LockOverlayProps) {
  const [pin, setPin] = useState("");
  const [isBiometricSupported, setIsBiometricSupported] = useState(false);
  
  useEffect(() => {
  loadBiometric();
}, []);
useEffect(() => {
  console.log("overlay mounted");
  return () => {
    console.log("overlay unmounted");
  }
}, []);

const loadBiometric = async () => {
  
  const available = await isBiometricAvailable();
  const enabled = await isBiometricEnabled();
  // This controls whether the button is shown
  setIsBiometricSupported(available && enabled);

  
  console.log("Biometric enabled:", enabled);
  // This controls whether authentication starts automatically
  if (available && enabled) {
    checkBiometric();
  }
};

const checkBiometric = async () => {
  console.log("Checking biometric authentication...");
  const success = await authenticateWithBiometrics();
  
  console.log("Biometric authentication success:", success);
  if (success) {
    onUnlock();
  }
};
  const handleUnlock = async () => {
    if (pin.length !== 4) {
      Alert.alert("PIN", "Please enter your 4-digit PIN.");
      return;
    }

    const success = await verifyPin(pin);

    if (!success) {
      Alert.alert("Wrong PIN", "Incorrect PIN.");
      setPin("");
      return;
    }

    // Hide overlay
    onUnlock();
  };

  return (
    <View style={styles.overlay}>
      <View style={styles.card}>
        <Text style={styles.icon}>🔒</Text>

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
        {isBiometricSupported && (
          <TouchableOpacity
            style={styles.biometricButton}
            onPress={checkBiometric}
          >
            <Text style={styles.biometricText}>
              Use Fingerprint
            </Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={styles.button}
          onPress={handleUnlock}
        >
          <Text style={styles.buttonText}>
            Unlock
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
    fontSize: 22,
    textAlign: "center",
    letterSpacing: 10,
  },

  button: {
    marginTop: 20,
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
  biometricButton: {
    marginTop: 15,
    alignItems: "center",
  },
  biometricText: {
    color: "#00C853",
    fontSize: 16,
    fontWeight: "bold",
  },
});