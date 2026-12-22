
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

const PIN_KEY = "GETINFO_APP_PIN";
const SESSION_KEY = "GETINFO_SESSION";
const BIOMETRIC_KEY = "GETINFO_BIOMETRIC_ENABLED";

// Platform-specific storage helpers
async function getSecret(key: string): Promise<string | null> {
  if (Platform.OS === "web") {
    return await AsyncStorage.getItem(key);
  }

  return await SecureStore.getItemAsync(key);
}

async function setSecret(key: string, value: string) {
  if (Platform.OS === "web") {
    await AsyncStorage.setItem(key, value);
    return;
  }

  await SecureStore.setItemAsync(key, value);
}

async function deleteSecret(key: string) {
  if (Platform.OS === "web") {
    await AsyncStorage.removeItem(key);
    return;
  }

  await SecureStore.deleteItemAsync(key);
}

// Biometric settings
export async function setBiometricEnabled(enabled: boolean) {
  await AsyncStorage.setItem(
    BIOMETRIC_KEY,
    JSON.stringify(enabled)
  );
}

export async function isBiometricEnabled() {
  const value = await AsyncStorage.getItem(BIOMETRIC_KEY);
  return value ? JSON.parse(value) : false;
}

// PIN management
export async function hasPin(): Promise<boolean> {
  const pin = await getSecret(PIN_KEY);
  return pin !== null;
}

export async function savePin(pin: string) {
  await setSecret(PIN_KEY, pin);
}

export async function verifyPin(pin: string): Promise<boolean> {
  const savedPin = await getSecret(PIN_KEY);

  if (savedPin === pin) {
    await setUnlocked(true);
    return true;
  }

  return false;
}

export async function removePin() {
  await deleteSecret(PIN_KEY);
}

// Session management
export async function setUnlocked(value: boolean) {
  await setSecret(
    SESSION_KEY,
    value ? "true" : "false"
  );
}

export async function isUnlocked(): Promise<boolean> {
  const value = await getSecret(SESSION_KEY);
  return value === "true";
}

export async function lockApp() {
  await setUnlocked(false);
}
