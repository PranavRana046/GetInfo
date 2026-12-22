import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";

const PIN_KEY = "GETINFO_APP_PIN";
const SESSION_KEY = "GETINFO_SESSION";
const BIOMETRIC_KEY = "GETINFO_BIOMETRIC_ENABLED";

export async function setBiometricEnabled(enabled: boolean) {
  await AsyncStorage.setItem(
    BIOMETRIC_KEY,
    JSON.stringify(enabled)
  );
}

export async function isBiometricEnabled() {
  const value = await AsyncStorage.getItem(BIOMETRIC_KEY);
  return value? JSON.parse(value) : false;
}

export async function hasPin(): Promise<boolean> {
  const pin = await SecureStore.getItemAsync(PIN_KEY);
  return pin !== null;
}

export async function savePin(pin: string) {
  console.log("Saving PIN: ", pin);
  await SecureStore.setItemAsync(PIN_KEY, pin);

  const saved = await SecureStore.getItemAsync(PIN_KEY);

  console.log("Saved PIN: ", saved);
}

export async function verifyPin(pin: string): Promise<boolean> {
  const savedPin = await SecureStore.getItemAsync(PIN_KEY);

  if (savedPin === pin) {
    await setUnlocked(true);
    return true;
  }

  return false;
}

export async function removePin() {
  await SecureStore.deleteItemAsync(PIN_KEY);
}

export async function setUnlocked(value: boolean) {
  await SecureStore.setItemAsync(
    SESSION_KEY,
    value ? "true" : "false"
  );
}

export async function isUnlocked(): Promise<boolean> {
  const value = await SecureStore.getItemAsync(SESSION_KEY);
  return value === "true";
}

export async function lockApp() {
  await setUnlocked(false);
}