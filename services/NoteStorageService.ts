import { NoteItem } from "@/types/NoteItem";
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "GETINFO_NOTES";

export async function loadNotes(): Promise<NoteItem[]> {
  const data = await AsyncStorage.getItem(STORAGE_KEY);

  if (!data) return [];

  return JSON.parse(data);
}

export async function saveNotes(notes: NoteItem[]) {
  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(notes)
  );
}