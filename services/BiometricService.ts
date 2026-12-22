import * as LocalAuthentication from "expo-local-authentication";

export async function isBiometricAvailable() {
  const compatible = await LocalAuthentication.hasHardwareAsync();

  const enrolled = await LocalAuthentication.isEnrolledAsync();

  return compatible && enrolled;
}

export async function authenticateWithBiometrics() {
  const result = await LocalAuthentication.authenticateAsync({
    promptMessage: "Unlock GetInfo",
    fallbackLabel: "Use PIN",
    cancelLabel: "Cancel",
    disableDeviceFallback: false,
  });
  console.log("Biometric authentication result:", result);
  return result.success;
}