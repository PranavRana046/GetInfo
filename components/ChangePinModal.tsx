import React, { useState } from "react";
import {
    Alert,
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import { savePin, verifyPin } from "@/services/SecurityService";

type ChangePinModalProps = {
  visible: boolean;
  onClose: () => void;
};

export default function ChangePinModal({
  visible,
  onClose,
}: ChangePinModalProps) {
  const [currentPin, setCurrentPin] = useState("");
  const [newPin, setNewPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");

  const handleChangePin = async () => {
    if (currentPin.length !== 4) {
      Alert.alert("Error", "Enter your current 4-digit PIN.");
      return;
    }

    const valid = await verifyPin(currentPin);

    if (!valid) {
      Alert.alert("Incorrect PIN", "Current PIN is incorrect.");
      setCurrentPin("");
      return;
    }

    if (newPin.length !== 4) {
      Alert.alert("Error", "New PIN must be 4 digits.");
      return;
    }

    if (newPin !== confirmPin) {
      Alert.alert("Error", "New PINs do not match.");
      return;
    }

    await savePin(newPin);

    Alert.alert("Success", "PIN changed successfully.");

    setCurrentPin("");
    setNewPin("");
    setConfirmPin("");

    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
    >
      <View style={styles.overlay}>
        <View style={styles.container}>

          <Text style={styles.title}>
            Change App PIN
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Current PIN"
            placeholderTextColor="#777"
            secureTextEntry
            keyboardType="number-pad"
            maxLength={4}
            value={currentPin}
            onChangeText={setCurrentPin}
          />

          <TextInput
            style={styles.input}
            placeholder="New PIN"
            placeholderTextColor="#777"
            secureTextEntry
            keyboardType="number-pad"
            maxLength={4}
            value={newPin}
            onChangeText={setNewPin}
          />

          <TextInput
            style={styles.input}
            placeholder="Confirm New PIN"
            placeholderTextColor="#777"
            secureTextEntry
            keyboardType="number-pad"
            maxLength={4}
            value={confirmPin}
            onChangeText={setConfirmPin}
          />

          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleChangePin}
          >
            <Text style={styles.buttonText}>
              Change PIN
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={onClose}
          >
            <Text style={styles.cancelText}>
              Cancel
            </Text>
          </TouchableOpacity>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
  },

  container: {
    width: "90%",
    backgroundColor: "#1E1E1E",
    borderRadius: 20,
    padding: 24,
  },

  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 25,
    textAlign: "center",
  },

  input: {
    backgroundColor: "#2D2D2D",
    color: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    fontSize: 17,
  },

  saveButton: {
    backgroundColor: "#00C853",
    padding: 16,
    borderRadius: 12,
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 17,
  },

  cancelButton: {
    marginTop: 15,
  },

  cancelText: {
    color: "#FF5252",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
  },
});