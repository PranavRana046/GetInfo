import { FileItem } from "@/types/FileItem";
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "GETINFO_FILES";

export async function saveFiles(files: FileItem[]) {
  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(files)
  );
}

export async function loadFiles(): Promise<FileItem[]> {
  const data = await AsyncStorage.getItem(STORAGE_KEY);

  if (!data) {
    return [];
  }

  return JSON.parse(data);
}

export async function renameFile(
  fileId: string,
  newName: string
) {
  const files = await loadFiles();

  const updatedFiles = files.map((file) => {
    if (file.id === fileId) {
      return {
        ...file,
        name: newName,
      };
    }

    return file;
  });

  await saveFiles(updatedFiles);
}