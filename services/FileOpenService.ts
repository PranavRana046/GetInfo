import * as FileSystem from "expo-file-system/legacy";
import * as IntentLauncher from "expo-intent-launcher";

export async function openLocalFile(
  uri: string,
  mimeType: string
) {
  try {
    if (!uri) {
      throw new Error("File URI is missing.");
    }

    let contentUri = uri;

    // Android external apps generally need a content:// URI
    // rather than the app's private file:// URI.
    if (uri.startsWith("file://")) {
      contentUri = await FileSystem.getContentUriAsync(uri);
    }

    await IntentLauncher.startActivityAsync(
      "android.intent.action.VIEW",
      {
        data: contentUri,
        type: mimeType,
        flags: 1 | 2,
      }
    );

    return true;
  } catch (error) {
    console.error("Failed to open file:", error);
    return false;
  }
}