import ChangePinModal from "@/components/ChangePinModal";
import { isBiometricEnabled, setBiometricEnabled as saveBiometricEnabled } from "@/services/SecurityService";
import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SettingsScreen() {
  const [showChangePin, setShowChangePin] = useState(false);
  const [biometricEnabled, setBiometricEnabledstate] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const enabled = await isBiometricEnabled();
    setBiometricEnabledstate(enabled);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      <Text style={styles.section}>Security</Text>

      <TouchableOpacity
        style={styles.item}
        onPress={() => setShowChangePin(true)}
      >
        <Text style={styles.itemText}>🔒 Change App PIN</Text>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>

      <View style={styles.item}>
        <Text style={styles.itemText}>👆 Fingerprint Unlock</Text>

        <Switch
          value={biometricEnabled}
          onValueChange={async (value) => {
            console.log("Setting biometric enabled to:", value);
            await saveBiometricEnabled(value);
            setBiometricEnabledstate(value);
          }}
        />
      </View>

      <TouchableOpacity style={styles.item}>
        <Text style={styles.itemText}>🔐 Lock Immediately</Text>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.item}>
        <Text style={styles.itemText}>❌ Disable App Lock</Text>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>

      <ChangePinModal
        visible={showChangePin}
        onClose={() => setShowChangePin(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
    padding: 20,
  },

  title: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 35,
  },

  section: {
    color: "#00C853",
    fontSize: 18,
    marginBottom: 15,
    fontWeight: "bold",
  },

  item: {
    backgroundColor: "#222",
    padding: 18,
    borderRadius: 15,
    marginBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  itemText: {
    color: "#fff",
    fontSize: 17,
  },

  arrow: {
    color: "#888",
    fontSize: 24,
  },
});