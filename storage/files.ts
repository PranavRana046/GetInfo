import { FileItem } from "@/types/FileItem";
import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "GETINFO_FILES";

export async function saveFiles(files: FileItem[]) {
  await AsyncStorage.setItem(KEY, JSON.stringify(files));
}

export async function loadFiles(): Promise<FileItem[]> {
  const data = await AsyncStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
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

export async function deleteFile(fileId: string) {
  const files = await loadFiles();

  const updatedFiles = files.filter(
    (file) => file.id !== fileId
  );

  await saveFiles(updatedFiles);
}

export async function updateDescription(
  fileId: string,
  description: string
) {
  const files = await loadFiles();

  const updatedFiles = files.map((file) => {
    if (file.id === fileId) {
      return {
        ...file,
        description,
      };
    }

    return file;
  });

  await saveFiles(updatedFiles);
}